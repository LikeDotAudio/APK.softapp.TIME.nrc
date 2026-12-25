# TIME.nrc contracts

## HTTP

`GET /api/time` (required; `display.json` `requires`). The request, the reply contract and the offset arithmetic are those of the imported client `../TIME.SynchNTP-NRCtimeSignal/dist/referenceSync.js` (`index.html:394`, `:401`). See that repository's CONTRACTS.

## Import contract

`ref` and `synchronise(samples)` from the client module. If the import fails, `ref.failed` says so (`index.html:397`).

## Browser-side values

| Item | Rule | Kept at |
| --- | --- | --- |
| Official now | `Date.now() + ref.offsetMs` | `index.html:486` |
| Readout | tenths | `index.html:509` |
| Uncertainty | ±max(delay / 2, 2) ms | `index.html:542`, `:608` |
| Drift over 1000 ms | shown as bad | `index.html:553` |
| Zones | IANA names: `America/St_Johns`, `America/Halifax`, `America/Toronto`, `America/Winnipeg`, `America/Regina`, `America/Edmonton`, `America/Vancouver`, `UTC`; the browser zone is put first when it is not in the list | `index.html:452`-`461`, `:636`-`637` |
| Re-sync | 60 s with 3 samples; 5 on visibility | `index.html:684`-`690` |

## Table

THE ONE TABLE (`vendor/apk-table`), id `time-nrc-chain` (`index.html:323`).

## App describe() (`index.html:409`-`426`)

Name "Official time". Inputs: host clock, time client, browser clock and zone. Outputs: corrected readout, drift sentence and chain table. Controls: time zone, 12/24 hr, Re-synchronise. Problems: `fetch_failed`, `timeout`, `http_not_found`, `bad_json`, `sdk_missing`.

## Manifest

id `TIME-NRC-Official-Time`, topic `APK.audio/Gui/Softapps/TIME/OfficialTime`, stage 01, feeds the signal app.

## Client state read by the page

`ref` = `{ offsetMs, delayMs, at, sync, source, resolutionNs, failed }` (`index.html:395`). The page reads `sync.synchronised` (`true`, `false` or other) and `sync.ntp_service` (`index.html:562`-`577`). `offsetMs` is what the page adds to the browser clock; a positive value means the browser is slow (`index.html:552`).

The page calls `synchronise(5)` at load, on Re-synchronise and when the tab shows again, and `synchronise(3)` each 60 s (`index.html:475`, `:683`-`691`).

## Drift states

| State | Rule | Kept at |
| --- | --- | --- |
| good | difference is within the floor, ±max(delay / 2, 2) ms | `index.html:542`-`549` |
| warn | above the floor, up to 1000 ms | `index.html:553` |
| bad | above 1000 ms, or the burst failed | `index.html:528`, `:553` |
| unverified readout | no offset was ever measured and `ref.failed` is set | `index.html:622`-`624` |

## Page ids and vendored files

The page writes to `readout`, `time`, `date`, `zoneLine`, `unverified`, `drift`, `driftLine`, `driftWhy`, `problem`, `zone`, `fmt12`, `fmt24`, `resync` and the cells `factSource`, `factSync`, `factDelay`, `factUncertainty`, `factOffset`, `factLast` (`index.html:290`-`347`). `tests/table.test.js:45` holds the six cell ids. It loads `vendor/apk-contracts/apk-contracts.global.js`, `vendor/apk-softapp/apk-softapp.js` (global `APKSoftapp`: `describe`, `showProblem`) and `vendor/apk-table/apk-table.js`; the colours are `--apk-state-good`, `--apk-state-kinda`, `--apk-state-dead` and `--apk-accent` from `apk-tokens.css` (`index.html:61`-`82`, `:380`-`382`). The page stores nothing.

## Test contract

`npm test` runs `tests/*.test.js`, then `../TIME.SynchNTP-NRCtimeSignal/api-time.test.js` (`package.json:7`). `tests/feed.test.js` requires the line `const TIME_CLIENT = '../TIME.SynchNTP-NRCtimeSignal/dist/referenceSync.js';` (`index.html:394`), `requires` `/api/time`, and no private copy of the exchange.

## Audit coverage

Line-by-line audit. Read: `README.md`, `display.json`, `package.json`, `index.html`, `tests/feed.test.js`, `tests/table.test.js`, `tests/apk-table-shim.cjs`. Not read: `vendor/` (copies). Partly read: the client in the sibling repository (its contracts are on its own page).
