# Cloud Workshop — L02: Where does a request go?
First working prototype of the proposed cloud engineering curriculum. The name is provisional. This implementation is deliberately local and vendor-neutral. No backend, cloud account, authentication, payment or external runtime services.

## Try the lesson
Open `dist/cloud-workshop-l02.html` in a modern browser. This self-contained HTML file includes the built React app and styles and works offline. You can also serve `dist/index.html` and its assets from a static web server.

The lesson demonstrates three scenarios: a working request, a wrong port, and a stopped app. Press "Show a request" or step independently. Explore is optional and uses the same listener model. The separate Apply exercise uses real HTTP servers.

## Edit or develop
Use Node.js 24 (recommended; the test harness uses Node's built-in TypeScript stripping). From this folder:

```sh
npm ci
npm run dev
npm test
npm run test:starter
npm run build
```

Vite prints a local development URL. The build produces a static web app and a standalone HTML preview. Nothing is published by these commands. Netlify can build and publish the repository using the included `netlify.toml` configuration. The repository remains private. No hosting account or paid plan is required for local development.

## Real local exercise
No npm install is required for the starter itself, only Node.js 20+.

The lesson provides a download of the starter file itself. Alternatively, in separate terminals from the project folder:
```sh
node starter/server.mjs A 3000
node starter/server.mjs B 4000
```
Then in a third terminal:
```sh
curl http://127.0.0.1:3000/
curl http://127.0.0.1:4000/
curl http://127.0.0.1:3001/
```
On Windows PowerShell, use curl.exe. On Linux/WSL inspect listeners with `ss -lnt`; macOS: `lsof -nP -iTCP -sTCP:LISTEN`; Windows PowerShell: `Get-NetTCPConnection -State Listen`. The apps bind to loopback only. Choose alternate unused ports if needed. Stop App A with Ctrl+C in its terminal, retry its port, and verify App B still works. Restart App A to restore access, and stop both when finished.

## Engineering structure
- `src/model.ts`: immutable local destination and process state, endpoint matching, authored scenarios. Deterministic; no networking performed.
- `src/playback.ts`: pure playback reducer; epoch guards stale timers and reset/switch operations.
- `src/main.tsx`: reusable diagram, result, trace and guided playback UI; optional discovery and real exercise.
- `src/style.css`: original responsive visual design, focus states, reduced-motion rules.
- `starter/server.mjs`: real, independent HTTP server process.
- `tests/model.test.ts`: model and playback unit checks.
- `tests/starter.test.mjs`: launches and stops real HTTP servers on ephemeral selected local ports.
- `tests/browser-test.py`: optional Chromium smoke test; install Python Playwright and a compatible Chromium, set CHROMIUM_PATH if needed, then run after build.

## Current limits
The model assumes one TCP listener per destination port and that all processes and the browser share one running local host. It does not emulate TCP handshakes, DNS, physical network hops, routing, firewalls, TLS, latency or cloud providers. Simulated results are distinguished from real local HTTP results. The example response is fixed HTTP 200 for the running listener. The optional challenge is self-guided, not a graded assessment.

Check the model for technical accuracy with an experienced reviewer and conduct the existing five-person formative pilot before expanding. No learner pilot or willingness-to-pay research has occurred. This is not a complete course or production-ready platform.
