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
| Zones | IANA names (Canada, UTC, local) | `index.html:453` onward |
| Re-sync | 60 s with 3 samples; 5 on visibility | `index.html:684`-`690` |

## Table

THE ONE TABLE (`vendor/apk-table`), id `time-nrc-chain` (`index.html:323`).

## App describe() (`index.html:409`-`426`)

Name "Official time". Inputs: host clock, time client, browser clock and zone. Outputs: corrected readout, drift sentence and chain table. Controls: time zone, 12/24 hr, Re-synchronise. Problems: `fetch_failed`, `timeout`, `http_not_found`, `bad_json`, `sdk_missing`.

## Manifest

id `TIME-NRC-Official-Time`, topic `APK.audio/Gui/Softapps/TIME/OfficialTime`, stage 01, feeds the signal app.
