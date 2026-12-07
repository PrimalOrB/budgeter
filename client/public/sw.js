// Service worker: makes Budgeter installable and opens it without a
// connection. Only the app itself is cached; budget data (/graphql) and
// anything from other sites (Auth0 sign-in, fonts) always go to the network.
//
// The server is a Heroku dyno that sleeps when idle and takes a while to wake.
// If a page doesn't arrive within SLOW_MS, the worker shows waking.html, a
// "starting up" screen that waits for the server and then reloads the page.
const CACHE = "budgeter-v1";
const SPLASH = "/waking.html";
const SHELL = ["/", SPLASH, "/manifest.json", "/icons/icon.svg", "/icons/icon-192.png", "/icons/icon-512.png"];
const SLOW_MS = 1500;
// after the server has answered, a slow page is just slow: don't show the
// start-up screen again (it would reload into another slow page) for a while
const WARM_MS = 5 * 60 * 1000;
let warmUntil = 0;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

// drop caches from older versions of this worker
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/graphql")) {
    return;
  }

  // pages: always the newest from the network; the start-up screen while the
  // server wakes; the cached shell when offline
  if (request.mode === "navigate") {
    event.respondWith(navigate(request));
    return;
  }

  // the start-up screen's check that the server is up
  if (url.pathname === "/healthz") {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) {
          warmUntil = Date.now() + WARM_MS;
        }
        return response;
      })
    );
    return;
  }

  // built files have content hashes in their names, so a cached copy never
  // goes stale; other files are refreshed in the background
  const hashed = url.pathname.startsWith("/assets/");
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached && hashed) {
        return cached;
      }
      const network = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
      if (cached) {
        network.catch(() => {}); // offline: the cached copy is fine
        return cached;
      }
      return network;
    })
  );
});

async function navigate(request) {
  const network = fetch(request).then((response) => {
    // every page is the same app, so one copy serves any address
    if (response.ok) {
      warmUntil = Date.now() + WARM_MS;
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put("/", copy));
    }
    return response;
  });
  const offline = () => caches.match("/").then((cached) => cached || Response.error());

  const splash = Date.now() < warmUntil ? null : await caches.match(SPLASH);
  if (!splash) {
    return network.catch(offline);
  }

  const slow = new Promise((resolve) => setTimeout(resolve, SLOW_MS, "slow"));
  const first = await Promise.race([network.catch(() => "offline"), slow]);
  if (first === "slow") {
    network.catch(() => {}); // keep waking the server; the splash reloads when it's up
    return splash;
  }
  return first === "offline" ? offline() : first;
}
