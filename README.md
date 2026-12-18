# Budgeter

A shared household budget app. It tracks expenses, income and transfers between people. It also produces monthly statements as PDFs, logs vehicle fuel, maintenance and tires, and can be installed as an app (PWA).

- **Server:** Node 26 (`>=26.15.1 <27`), Express, Apollo GraphQL, Mongoose 9 / MongoDB, pdfmake
- **Client:** React 18, Vite 8, Apollo Client, Chart.js, Auth0
- **Hosting:** Heroku (`ao-budget`)

```powershell
npm install        # installs server and client
npm run develop    # server (nodemon) + client (vite) together
npm test           # server and client test suites
```

## Versioning

Budgeter uses [semantic versioning](https://semver.org/): `MAJOR.MINOR.PATCH`. Each release is tagged `vX.Y.Z` in git. The `version` in the root `package.json` is the source of truth.

| Part | Bump it when… | Examples |
|---|---|---|
| **MAJOR** | A change breaks existing data or how the app is used, so data must be migrated or users must do something differently | Database schema change that needs a migration; removing a feature; a new Node major |
| **MINOR** | Adding a feature or a visible improvement that keeps existing data working | New report, new entry type, new screen |
| **PATCH** | Bug fixes, security updates and dependency bumps that add no features | CVE patch, fixing a calculation, layout fix |

Docs-only or test-only changes don't need a release. They wait under **Unreleased** for the next one.

### Making a release

1. Move the **Unreleased** notes into a new section for the version, with today's date, and commit.
2. Bump the version. This commits `package.json` and tags `vX.Y.Z`:
   ```powershell
   npm version patch -m "v%s: short summary"   # or minor / major
   ```
3. Push the commit, the tag and the Heroku app:
   ```powershell
   git push origin main --follow-tags
   ```
   ```powershell
   git push heroku main
   ```

## Changelog

Notes are grouped under **Added**, **Changed**, **Fixed**, **Security** and **Removed**.

### Unreleased

- Added this README with the versioning scheme and changelog.

### v1.0.0 — 2026-12-18

First tagged release. It covers all the work up to this point.

**Security**
- Requires Node 26.15.1 or later. That includes the December 2026 Node security fixes (HTTP/2 remote crash, TLS, crypto and fs CVEs).
- Mongoose 8 → 9.13.6 (MongoDB driver 7.9.1) for critical driver advisories: SRV redirect, replies leaking between users on timeout, OIDC token leak.
- Client: vite 8.4.4 (dev server remote code execution), react-router-dom 7.18.8 (prototype pollution, denial of service), cross-spawn 7.1.2 (Windows command injection).
- Dev tools: nodemon 3. Overrides `semver ^7.8.6` and `minimatch ^11.0.8` fix ReDoS advisories.
- The Auth0 ID token is verified before a session is issued. Earlier server hardening shipped in the October 2026 rework.

**Added**
- Expenses and income paid or received on behalf of another user.
- Auto-pay categories.
- Installable as an app (PWA). A start-up screen shows while the Heroku dyno wakes.
- Vehicles: fuel log, mileage (L/100 km and odometer views), maintenance records, vehicle reports, and tire tracking with change history.
- Per-person PDF statements generated with pdfmake, with aligned detail tables.
- Overview line chart with the shared/individual split, category averages, and month-based report ranges.
- Deleting transactions and transfers. Effective dates and split settings that apply from their month onward.
- Test suites for the server and client. The client bundle is split by route.

**Changed**
- PDF generation moved from Puppeteer to pdfmake. The Heroku build no longer needs the Puppeteer buildpack.
- Modernized UI with a compact mobile layout. Transaction dates now show on phones.
- Categories are sorted by use when adding or editing a transaction.

**Fixed**
- Direction of expense transfers.

**Removed**
- One-off data seeders.
