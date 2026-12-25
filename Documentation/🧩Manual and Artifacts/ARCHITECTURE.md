# TIME.nrc architecture

## Files

| File | Role |
| --- | --- |
| `index.html` | Design notes, styles, markup, one inline script |
| `display.json` | Catalogue entry |
| `vendor/apk-table/` | The shared table |
| `tests/feed.test.js`, `tests/table.test.js` | Tests |

## Inside `index.html`

| Function | Line | Role |
| --- | ---: | --- |
| `TIME_CLIENT` import | 394 | Dynamic import of the sibling `referenceSync.js` |
| `SDK.describe` | 409 | App description |
| `synchronise(n)` | 475 | Burst of `n`, keep the lowest delay, then `render()` |
| `officialNow()` | 486 | `Date.now() + ref.offsetMs` |
| `paintClock()` | 502 | Large readout in the chosen zone |
| `driftSentence()` / `syncSentence()` | 527 / 562 | Panel prose |
| `render()` | 580 | Facts panel and unverified state |
| `tick()` | 675 | `requestAnimationFrame` loop |

## Server side

`GET /api/time` is `server_time()` in `PODS/POD.THIN/WEB.OsApi/SRC/osapi/clock.py`: `received_ms`, `replied_ms`, `resolution_ns`, `sync` and `server`.
