# Performance Monitor

The Performance Monitor shows where processing time is being spent. To open it, choose **Tools > DSP Monitor** or press the backtick key. The menu calls it **DSP Monitor**, but the window's title is **Performance Monitor**.

## Routing Tree

The tree shows track, bus, insert, and sandbox processing, so you can tell a heavy plugin from a routing or monitoring problem.

A track whose output is **Off**, or goes into an archived bus, feeds nothing, so it is not shown under Master: it and the tracks routed into it are listed after Master's tree.

When the Listen Bus is active, it comes after Master and has its own `L0` row,
with its plug-in count, processing use, drop counters, and chain latency. Master
moves to `L1`, and everything that feeds it moves down one level. The Listen
Bus latency is also included in every track's output latency and in the session
total. If the Listen Bus uses a separate hardware output, the Master row shows
the output delay that keeps the two outputs sample-aligned. These figures
describe what reaches the hardware; they do not add any more playback
compensation to individual tracks.

## Keep Disabled Plug-ins Hot

**Keep disabled plug-ins hot** decides what happens to a plug-in you disable. It is off by default and applies to every reel on this machine.

Off, disabling a plug-in releases it and returns its memory to the system. Enabling it again reloads the plug-in with the settings it had. This keeps a large session's memory use down, which matters most when the plug-ins you are running are sample libraries or convolution reverbs.

On, a disabled plug-in stays loaded and re-enabling is instant, at the cost of holding its memory for as long as the reel is open. If the machine runs short of memory, macOS starts compressing and swapping, and audio can drop out even though processing load looks fine.

Turning the setting off also releases any disabled plug-ins that are still loaded. Turning it on loads any disabled plug-ins that were released, so they stay hot without being in the mix. If several need loading or unloading, TayPE shows a progress window.

## ALAP Bus Ordering

**ALAP bus ordering** (as late as possible) is off by default. Leave it off
unless a large mix, with many buses feeding other buses, drops out.

If that happens, turn it on and play the same section again. TayPE then processes
some buses later than it would otherwise, which may help. If the dropouts do not
improve, turn it off again.

It does not change your routing, your plug-ins or the sound. The change applies
at once and is kept for every reel. You can change it during playback, but not
while recording or printing.

## What the Readings Mean

At the top of the window:

- **DSP** shows how much of the available time TayPE needs to process the audio. The nearer it gets to 100%, the more likely a dropout. The light beside it turns red when audio was not ready in time, and the **deadline misses** count shows how often that has happened.
- **CPU** shows how much of your Mac's total processing power TayPE is using. Green is TayPE itself. Blue is the sandbox that runs your plug-ins.

In the track table:

- **Lvl** is how many steps the track is from the final output. `L0` is Master, or the Listen Bus when that is active.
- **Track** is the track's name, indented under the bus it feeds.
- **Preamp/Summing** is the processing used by the track's preamp, or by a bus's summing.
- **Plugin** is the processing used by the track's inserts.
- **P/I Drops** and **MIDI Drops** count work that arrived too late. See [Drop Counters](#drop-counters).
- **Plugs** is the number of active plug-ins on the track.
- **Chain** is the total delay from the track to your audio interface.
- **Live** is the delay on a track whose input you are monitoring.
- **PDC** is the delay TayPE adds to keep the track in time with the others.
- **Mon** shows how monitored tracks are lined up. **Ref** marks the track the others are matched to.

Tracks are processed at the same time, so their figures do not add up to the DSP figure. Hover over a heading in the window for more detail.

## Colour Coding

Green is healthy, yellow is busy and red is risky. Use the colours as a guide when troubleshooting.

## Drop Counters

Two columns count work that did not arrive in time. Both reset when playback starts and when the audio device is prepared, and both show green at zero and red above it.

`P/I Drops` counts preamp and plugin results that missed their block deadline, shown as `preamp/plugin`.

`MIDI Drops` counts live MIDI notes that arrived too late to be played in the right place. TayPE gives a late note one extra block to make it, then drops it rather than playing it noticeably behind the beat. Note releases are never dropped, so a late note cannot leave a voice hanging. A non-zero count here means the machine could not get live playing to the instrument in time, not that the notes were wrong.

## Session Summary

The summary helps you decide whether a reel is light enough for live work, or needs printing, archiving or simplifying before a serious take.

## Preamp / SUM Grouping

**Preamp / SUM Grouping** opens a table that shows how TayPE shares out the work of track preamps, bus preamps, and master summing. It is a read-only tool for support. You do not need it for everyday work, and nothing in it changes the sound.
