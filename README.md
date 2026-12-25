# TIME.nrc

> 🇨🇦 **Official Time** — the clock of record for this bench: NRC official time as reached through this host, shown in Canada's zones, with the drift of your own screen's clock measured against it and every source of error named.

---

## 🧩 Architectural Role
* **Family**: TIME (time, scheduling and sync)
* **Category**: Utilities / 01 · Source (`display.json` `group` / `subGroup`)
* **Pipeline Stage**: 01 · Source — a reference readout; the `/api/time` client is `TIME.SynchNTP-NRCtimeSignal`'s (`dist/referenceSync.js`, imported — not copied)

---

## ⚙️ Repository Overview
A standalone Git repository, mounted as a submodule at `PODS/POD.THIN/Softapps/TIME/TIME.nrc` in the APK.audio monorepo. One self-contained file, `index.html` (markup, styles, and an inline script), plus `display.json`. No dependencies, no build.

### How it works
* **The chain**: NRC → this host (NTP or a PTP-locked clock) → this page. A browser cannot speak NTP, so the page measures only the middle link.
* **The exchange**: `GET /api/time` returns `received_ms`, `replied_ms`, `resolution_ns` and a `sync` block (`synchronised`, `source`, `ntp_service`) — served by WEB.OsApi (`osapi/clock.py`, `server_time()`). The shared client (TIME.SynchNTP-NRCtimeSignal `src/timeApi.ts`) checks the reply (`received_ms`/`replied_ms` numeric, `sync.synchronised` true/false/null, version `v` absent = 1 — any other version is refused by name), computes NTP offset `((T2−T1)+(T3−T4))/2` and delay `(T4−T1)−(T3−T2)`, takes a burst of 5 samples on load, on the Resync button and when the tab becomes visible again, keeps the one with the **smallest delay**, and re-syncs with 3 samples every 60 s.
* **The readout**: official time = browser clock + offset, painted each animation frame, in a chosen zone — the browser's own zone (if not in the list), Newfoundland, Atlantic, Eastern, Central, Regina, Mountain, Pacific, UTC (IANA zone names) — 12- or 24-hour.
* **The panel**: your local clock's drift (fast/slow, or "within resolution"), host discipline (synchronised / not / unknown), offset applied, round-trip delay, uncertainty (±max(delay/2, 2 ms)), last sync.
* **Without `/api/time`** (opened from disk, or published to apk.audio): the readout keeps ticking on the browser clock but is marked **unverified**, and every fact says "unmeasured — the host never answered".

---

## 🚀 Usage & Integration
* **Web Portal Entry**: `index.html` — the OS shell tile "Official Time" (`display.json`, topic `APK.audio/Gui/Softapps/TIME/OfficialTime`); `requires: ["/api/time"]`
* **Remote Repository**: https://github.com/LikeDotAudio/APK.softapp.TIME.nrc.git

Open it through the OS shell, which serves `/api/time`. Any other static server shows the page in its unverified mode; served without its sibling TIME.SynchNTP-NRCtimeSignal, it says the time client could not be loaded and stays unverified.

```bash
npm test   # tests/feed.test.js (the client is the feeds repo's) + the client's /api/time contract test against the real server_time()
```

---

## 🏛 Philosophy

* **A clock that will not tell you its error is a decoration.** Every link's uncertainty is shown — delay, uncertainty bound, host discipline, host clock resolution (`index.html`, `render()`).
* **Refusal over fabrication.** `offsetMs` is null until measured, and the readout does not pretend: with no answer it is flagged unverified, the source says "this browser's own clock", and an unknown host discipline is reported as unknown, never as synchronised (`index.html`, `render()`, `syncSentence()`; `server.py` returns `synchronised: None` when it cannot tell).
* **The quickest round trip wins, not the mean.** The sample with the least delay has the least room to have gone astray (shared `bestOf()`, TIME.SynchNTP-NRCtimeSignal `src/timeApi.ts`).
* **A lost sample is not an error.** The shared `exchange()` returns a reason instead of throwing; only a burst that loses every sample is news, and `ref.failed` says why.
* **Zones by name, not offset.** IANA zone ids, because an offset is wrong twice a year (`index.html`, `ZONES`).
* **Honest about what it is.** Modelled on NRC's web clock but labelled as this bench's time, not a reading from Ottawa (header comment in `index.html`).

---

## 📚 Wiki
The depth lives in the wiki: [Documentation/README.md](Documentation/README.md) — principles, architecture, delivery.

## 🛣 Plans
Plans live only in the monorepo roadmap: `Documentation/🛣Roadmap/roadmap.htm`.

**Documentation:** [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
