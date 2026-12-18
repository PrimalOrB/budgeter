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

Docs-only or test-only changes don't need a release. They stay as **Unreleased** rows until the next release.

### Making a release

1. In the changelog table, change **Unreleased** to the new version (`vX.Y.Z`) and commit.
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

Newest first. Every change is a row. **Type** is Added, Changed, Fixed, Security or Removed. Rows not yet released say **Unreleased** in the Version column.

| Version | Date | Type | Change |
|---|---|---|---|
| Unreleased | 2026-12-18 | Added | This README, with the versioning scheme and the changelog table |
| v1.0.0 | 2026-12-18 | Security | Requires Node 26.15.1 or later, for the December 2026 Node security fixes (HTTP/2 remote crash, TLS, crypto and fs CVEs) |
| v1.0.0 | 2026-12-18 | Security | Mongoose 8 → 9.13.6 (MongoDB driver 7.9.1) for critical driver advisories: SRV redirect, replies leaking between users on timeout, OIDC token leak |
| v1.0.0 | 2026-12-18 | Security | Client: vite 8.4.4 (dev server remote code execution), react-router-dom 7.18.8 (prototype pollution, denial of service), cross-spawn 7.1.2 (Windows command injection) |
| v1.0.0 | 2026-12-18 | Security | Dev tools: nodemon 3. Overrides `semver ^7.8.6` and `minimatch ^11.0.8` fix ReDoS advisories |
| v1.0.0 | 2026-12-07 | Added | Start-up screen while the Heroku dyno wakes |
| v1.0.0 | 2026-11-15 | Added | Income received on behalf of another user |
| v1.0.0 | 2026-11-15 | Fixed | Direction of expense transfers |
| v1.0.0 | 2026-11-08 | Changed | Heroku builds without the Puppeteer buildpack |
| v1.0.0 | 2026-11-08 | Fixed | Row alignment in the statement's detail tables |
| v1.0.0 | 2026-11-08 | Added | Test suites for the server and client. The client bundle is split by route |
| v1.0.0 | 2026-11-07 | Added | Expenses paid on behalf of another user |
| v1.0.0 | 2026-11-04 | Added | Installable as an app (PWA) |
| v1.0.0 | 2026-11-03 | Changed | Each transaction's date shows on phones |
| v1.0.0 | 2026-11-01 | Added | Auto-pay categories |
| v1.0.0 | 2026-10-31 | Changed | Categories are sorted by use when editing a transaction, as when adding |
| v1.0.0 | 2026-10-31 | Added | Tire tracking: change history, log editing, and a change dialog that picks the set. Vehicles are stored as their own documents |
| v1.0.0 | 2026-10-29 | Added | Vehicle maintenance records and vehicle reports |
| v1.0.0 | 2026-10-28 | Added | Mileage tracking: vehicles, fuel details on entries, fuel log, and L/100 km and odometer charts. Fill-ups are coloured against the average |
| v1.0.0 | 2026-10-28 | Removed | One-off data seeders |
| v1.0.0 | 2026-10-28 | Security | Only `REACT_APP_` variables are passed to the client build |
| v1.0.0 | 2026-10-27 | Security | Dependency security updates |
| v1.0.0 | 2026-10-27 | Changed | PDF statements are generated with pdfmake instead of Puppeteer |
| v1.0.0 | 2026-10-27 | Changed | Split settings replace everything from their month onward |
| v1.0.0 | 2026-10-27 | Added | Overview line chart with the shared/individual split, category averages, month-based report ranges and currency formatting |
| v1.0.0 | 2026-10-27 | Changed | PDF reports are redesigned as per-person statements. Compact mobile layout |
| v1.0.0 | 2026-10-27 | Added | Deleting transactions and transfers |
| v1.0.0 | 2026-10-27 | Security | The Auth0 ID token is verified before a session is issued |
| v1.0.0 | 2026-10-27 | Changed | Modernized UI, effective dates, split settings and server hardening |
