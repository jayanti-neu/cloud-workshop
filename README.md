# Cloud Workshop
A vendor-neutral, visual cloud-engineering learning platform. This review branch contains the first narrative pilot, designed for short, interrupted learning sessions. **[Current curriculum and delivery plan](docs/curriculum-architecture.md)** is the only authoritative scope, sequence and validation plan. Earlier planning documents are historical.

## Run locally
Use Node.js 24:
```sh
npm ci
npm run dev
npm test
npm run test:starter
npm run build
```
The static build is in `dist/`. Open `dist/cloud-workshop-chapter-1.html` for an offline copy. Browser tests: install Python Playwright and its Chromium browser, then run `python tests/browser-test.py` after building. Set CHROMIUM_PATH only if using an independently installed compatible browser.

## Hosting
Cloudflare Pages static site:
- Git repository: this private repository.
- Framework preset: Vite (or None).
- Build command: `npm run build`.
- Build output directory: `dist`.
- Node.js: 24, via `.node-version` or dashboard environment variable `NODE_VERSION=24`.
- Production branch: `main` after review. Preview branch: `micro-lessons-v1`.
- No Functions, database, credentials, or paid cloud resources required.

Keep the source repository private; a published Pages website may be public. Do not promote a public pilot until the lesson has been reviewed. Netlify's static configuration remains available as a fallback. A hosting connection must be authorized separately by the account owner; this repository contains no Cloudflare credentials.

## First chapter
Nineteen short sequential pages follow TinyShop from a local process through local reachability to an explicit conceptual deployment bridge. Each introduces one concept, a clear illustration and optional guided demonstrations. No required quiz. Progress is saved only on the current browser/device if local storage is available; there is no account or cross-device sync. A separate optional 10–15 minute exercise downloads a real Node HTTP starter.

The browser illustrations are teaching models, not network emulators. The illustrative LAN uses example private IPv4 addresses. The TCP/HTTP example assumes simple listeners and a controlled network. Firewall and binding changes are simulated; public access is not tested or promised. The actual Node starter binds to IPv4 loopback to avoid accepting external connections. Cloud deployment is a conceptual guided sequence, not a real remote lab.

- `src/curriculum.ts`: chapter data and progress transitions.
- `src/diagram.tsx`: composable lesson diagrams.
- `src/main.tsx`: lesson shell, navigation, practice.
- `src/model.ts` and `src/playback.ts`: retained original prototype's model and tests, for future simulations.
- `docs/curriculum-architecture.md`: current plan, exact pilot sequence, validation gate and frozen future backlog.
- `docs/roadmap.md`, `docs/micro-lessons.md`, `docs/mvp-spec.md`, `docs/history/`: historical references, not build plans.
