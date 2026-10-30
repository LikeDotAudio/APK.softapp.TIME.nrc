# TIME.nrc architecture

## Using it

Open the OS tile "Official Time" (it needs the host's `/api/time`). Pick a zone (the browser's own
if not in the list, Newfoundland, Atlantic, Eastern, Central, Regina, Mountain, Pacific, UTC) and
12/24-hour. **Re-synchronise** takes a new 5-sample burst.

## Files

| File | Role |
|---|---|
| `index.html` | Everything: design notes (head comment), styles, markup, one inline `<script>` |
| `display.json` | OS catalogue entry (`entry: index.html`, `requires: ["/api/time"]`) |

## Inside `index.html`

| Function | Line | Role |
|---|---:|---|
| `ZONES` | 375 | Zone list (IANA ids) |
| `exchange()` | 407 | One `GET /api/time`; returns offset, delay, `sync`, `resolution_ns`, or `null` |
| `synchronise(n)` | 435 | Burst of `n`, keep the lowest delay, write `ref` |
| `officialNow()` | 470 | `Date.now() + ref.offsetMs` |
| `paintClock()` | 486 | The large readout in the chosen zone |
| `driftSentence()` / `syncSentence()` | 511 / 546 | The panel's prose |
| `render()` | 564 | The facts panel and the unverified state |
| `tick()` | 658 | `requestAnimationFrame` loop |

Re-sync: 5 samples on load and on Re-synchronise, 5 when the tab becomes visible, 3 every 60 s
(`index.html:667`).

## The server side

`GET /api/time` is `server_time()` in `PODS/POD.THIN/WEB.OsApi/SRC/server.py`: `received_ms`,
`received_ns`, `replied_ms`, `resolution_ns`, `sync` (`synchronised`, `source`, …) and `server`.
`TIME.SynchNTP-NRCtimeSignal` makes the same exchange to place its time signal.
