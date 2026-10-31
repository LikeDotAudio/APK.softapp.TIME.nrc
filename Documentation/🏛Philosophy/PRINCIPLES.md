# TIME.nrc principles

"Official Time": one self-contained `index.html` that shows NRC official time as reached through
this host, in Canada's zones, with the drift of the viewer's clock and every source of error named.
Ecosystem rules are in the monorepo's `Documentation/🏛Philosophy/` (*Doctrine*, "Refusal over
fabrication"); this page names what this page keeps.

## The rules it keeps

1. **Measure only the link you can see.** A browser cannot speak NTP, so the chain NRC → host →
   page is stated and only the last link is measured, over `GET /api/time` — through the one shared
   client, TIME.SynchNTP-NRCtimeSignal `dist/referenceSync.js` (the repo `display.json` `feeds`
   names), not a copy of it.
2. **Straight NTP arithmetic.** offset `((T2−T1)+(T3−T4))/2`, delay `(T4−T1)−(T3−T2)`
   (`sampleFrom`, shared `src/timeApi.ts`).
3. **The quickest round trip wins, not the mean.** A spaced burst (90 ms apart) and the
   lowest-delay sample kept (shared `bestOf()`).
4. **A lost sample is not an error.** The shared `exchange()` returns a reason instead of throwing;
   only a burst with no answers sets `ref.failed`, which names the reason (unreachable, HTTP status,
   not JSON, unknown reply version). A reply version this page does not know is refused, never
   half-read.
5. **A clock that will not tell you its error is a decoration.** The panel shows drift, host
   discipline, offset applied, round-trip delay, an uncertainty of ±max(delay/2, 2 ms)
   (`index.html:592`) and last sync (`render()`, `index.html:564`).
6. **Refusal over fabrication.** Never measured → the readout is marked unverified
   (`index.html:607`–`:608`) and the source line says "this browser's own clock"; an unknown host
   discipline is reported as unknown (`syncSentence()`, `index.html:546`).
7. **Zones by name, not offset.** IANA ids (`ZONES`, `index.html:375`), because an offset is wrong
   twice a year.

## Where it breaks them

- **A later failed burst keeps the old offset.** When a re-sync gets no answers, `ref.failed` is
  set but `ref.offsetMs` from the last success stays applied; the readout is not marked unverified
  because it was measured once.
- **Output and display latency are not measured.** The readout is painted each animation frame
  (`index.html:658`); the time from paint to glass is outside the stated error.
