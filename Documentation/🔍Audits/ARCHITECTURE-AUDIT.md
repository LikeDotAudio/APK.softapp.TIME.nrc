# 🔍 Architecture audit — TIME.nrc (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
"Official Time": the bench's clock of record in Canada's zones, with the viewer's clock drift measured against this host by an NTP-style exchange over `GET /api/time`. One self-contained `index.html` (678 lines, inline script) + `display.json`; no build, no dependencies. Sampled: every tracked file.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| WEB.OsApi | `GET /api/time` → `received_ms`, `replied_ms`, `resolution_ns`, `sync{}` (`index.html:411`); declared in `display.json` `requires` | Customer–Supplier (OsApi supplies) |
| TIME.SynchNTP-NRCtimeSignal | `display.json` `feeds`; same `/api/time` exchange re-implemented in its `dist/referenceSync.js` | Shared concept, no shared code |
| APK:OS Launch Pad | `display.json` (`entry`, `topic: APK.audio/Gui/Softapps/TIME/OfficialTime`) | Conformist |
| nrc.canada.ca | footer hyperlink only | none |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | Talks through `/api/time` (declared in `requires`) via the client of the repo it declares in `feeds`; degrades cleanly when that is absent. |
| Boundary Integrity | 3 | The shared client is the single adapter; every failure becomes a named `ref.failed`. |
| Duplication Control | 3 | One `/api/time` client for both clock pages. |
| Testing & Contracts | 3 | `npm test`: feed test + the `/api/time` contract against the real `server_time()`. |
| Change management | 3 | Reply versioned (`v`, absent = 1); an unknown version is refused by name. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

Delivered items are recorded in [🌍Publishing/DELIVERY.md](../%F0%9F%8C%8DPublishing/DELIVERY.md) ("Delivered from the 2026-10-30 audit").

## Findings
1. **Good — refusal over fabrication.** `offsetMs` stays `null` until measured; the readout is flagged unverified instead of showing a guessed number, and now names why.
2. **Good — dependency declared.** [`display.json`](../../display.json) lists `requires: ["/api/time"]` and `feeds` the client's repo.
3. **Zone list is a display tunable, fine in code.** `ZONES` is a presentation list of IANA ids, not a discovery list; it does not breach the no-hard-coded-discovery rule.
