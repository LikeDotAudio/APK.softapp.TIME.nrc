# Official Time manual

This manual uses ASD-STE100 Simplified Technical English.

## Purpose

The Official Time app shows the time of the host. The host follows the official time of the National Research Council. The app also tells you how far your computer clock is wrong.

## Before you start

- Open the app from a host that answers `GET /api/time`.
- Keep the TIME.SynchNTP-NRCtimeSignal folder beside this app. It holds the time client.

## The screen

![The Official Time page with the readout and the chain table](../%F0%9F%93%B8Shots/official-time.png)

The picture was made with a test reply for `/api/time`. The values are not from a real host.

| Area | Content |
| --- | --- |
| Readout | Time to tenths of a second, date and zone |
| Zone list | Canadian zones, UTC or the zone of your browser |
| Clock buttons | 12 hour or 24 hour |
| Re-synchronise | Asks the host again |
| Drift line | Your local clock is fast or slow |
| The chain | Source, discipline, delay, uncertainty, offset, last exchange |

## Operate the app

1. Open the **Official Time** tile.
2. Select a zone.
3. Select **12 hr** or **24 hr**.
4. Read the drift line.
5. Press **Re-synchronise** to measure again.

The app measures again each 60 seconds. It also measures when you return to the tab.

## Troubleshooting

| Problem | Cause | Action |
| --- | --- | --- |
| "Not official time" line shows | No reply from the host | Open the app through the operating system shell |
| "Unknown" host discipline | The host does not report its clock state | Check the time service of the host |
| The time client could not be loaded | The signal app is not served beside this app | Serve both folders |
| Large uncertainty | The network delay is high | Press **Re-synchronise** |

## Limits

- The app does not speak to Ottawa. It shows what the host believes.
- The uncertainty is half of the delay, with a minimum of 2 ms.
- The time to paint the screen is not measured.
- After a later failed measurement, the app keeps the last offset.
