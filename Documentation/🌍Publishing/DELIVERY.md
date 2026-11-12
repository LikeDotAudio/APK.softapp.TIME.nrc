# TIME.nrc delivery

One static HTML file, no build. It imports its `/api/time` client from the sibling
TIME.SynchNTP-NRCtimeSignal (`dist/referenceSync.js`), which must be served beside it.
`npm test` (node ≥ 22; nothing to install) runs `tests/feed.test.js` and that client's contract test.

- **Repository:** https://github.com/LikeDotAudio/APK.softapp.TIME.nrc, a submodule of APK.audio at
  `PODS/POD.THIN/Softapps/TIME/TIME.nrc`.
- **Image:** `PODS/POD.THIN/WEB.Frontend-Assets/Docker/Dockerfile` copies `PODS/POD.THIN/Softapps`
  to `/srv/www/Softapps` (linked as `/srv/www/APK:Softapps`); the Storage-Portal (:8080) proxies
  `/APK:Softapps/` there. The page lands at `/APK:Softapps/TIME/TIME.nrc/index.html`.
- **Runtime need:** `GET /api/time` on the same origin, answered by the OS API
  (`PODS/POD.THIN/WEB.OsApi/SRC/server.py`). Anywhere else the page runs in its unverified mode.
- **After an edit:** `up-stack.sh WEB.Frontend-Assets`
  (`PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh`), commit here, bump the pointer in APK.audio.
- **Not automated:** CI (none — `npm test` is the one local command), any public site.
- **Smoke:** [SMOKE.md](../🧩Manual%20and%20Artifacts/SMOKE.md), written by `.apk.scripts/smoke.py`.

## Delivered from the 2026-10-30 audit

Part of the APK:OS shell (the "Official Time" tile, Utilities · 01 Source).

- **One `/api/time` client** — the inline `exchange()` / `synchronise()` copy is gone; `index.html` (now a module script) imports TIME.SynchNTP-NRCtimeSignal's `dist/referenceSync.js`, the repo its `display.json` `feeds` already names. Imported dynamically, so a page served without its sibling still ticks and says "the /api/time client … could not be loaded". Verified: `tests/feed.test.js` (import = feeds entry, exports present, no private copy left); headless Chrome load with and without the sibling.
- **Contract test for `GET /api/time`** — `npm test` here runs the shared client's `api-time.test.js`, which parses the real WEB.OsApi `server_time()` answer (`received_ms`, `replied_ms`, `resolution_ns` numeric; `sync.synchronised` true/false/null) with the page's own parser, so an OsApi change fails a test instead of degrading the page silently. `API_TIME_URL=<node>/api/time` also checks a live node; wiring that into smoke.py is a root handoff.
- **Versioned reply** — the shared `parseTimeReply` reads `v` (absent = 1) and refuses any other version with a named reason into `ref.failed`, shown on the readout. WEB.OsApi now sends `v: 1`, which the contract test parses.

### From the SDK/contracts audit (LOOSE-sdk-time-nrc)

- **WS-07 State tones from the token** — `vendor/apk-contracts/apk-tokens.css` vendored and linked; the page's `--good/--warn/--bad` are now `var(--apk-state-good/-kinda/-dead)` (state.json) and `--accent` is `var(--apk-accent)`, so the sync lamp and drift border draw the contract's tones. No print-on-white variants invented. Verified: `vendor_contract_web.py --check` ok; `npm test` passes.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`508ed93`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`efaa02e`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`8bbf877`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`5e1d1ea`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`add1ad2`)
- docs(smoke): pass — results in the wiki (`51678ff`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`68140d4`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`ee69410`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`2635a18`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
