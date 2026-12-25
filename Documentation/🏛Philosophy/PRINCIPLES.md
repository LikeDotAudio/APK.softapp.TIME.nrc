# TIME.nrc principles

"Official Time": one self-contained `index.html` that shows NRC official time as reached through this host, with the drift of your clock and every source of error named.

1. **Measure only the link you can see.** A browser cannot speak NTP, so only the last link is measured, over `/api/time`, through the one shared client (`index.html:394`).
2. **Straight NTP arithmetic** (`sampleFrom`, shared `src/timeApi.ts`).
3. **The quickest round trip wins, not the mean** (shared `bestOf()`).
4. **A lost sample is not an error.** Only a burst with no answer sets `ref.failed`.
5. **A clock that will not tell you its error is a decoration.** Drift, host discipline, offset, delay, uncertainty and last exchange are shown (`render()`, `index.html:580`).
6. **Refusal over fabrication.** Never measured means the readout is marked unverified (`index.html:294`); unknown discipline is reported as unknown (`syncSentence()`, `index.html:562`).
7. **Zones by name, not offset** (`index.html:453`).

## Where it breaks them

- **A later failed burst keeps the old offset.** The readout is not marked unverified, because it was measured once.
- **Display latency is not measured.** The time from paint to glass is outside the stated error.
