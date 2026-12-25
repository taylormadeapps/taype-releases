# The Mixer

The mixer is the desk view: many channel strips side by side, with faders, meters, inserts, routing, buses, and selected-track focus visible at once.

![Mixer overview](../../assets/img/docs/mixer-overview.png)

## Width Modes

The mixer has two width modes:

* **Narrow desk mode** shows compact strips so more tracks fit on screen.
* **Full strip mode** gives each track the wider channel-strip layout.

Press **W** while the mixer is focused, or use the mixer width button on the transport bar. The timeline's docked strip has its own width mode, so changing mixer width does not clobber the arranger strip width.

If the pointer is over a track or bus strip when you change width, TayPE centres that strip under the pointer, as closely as the scroll limits allow. Otherwise it keeps the first selected strip in view. The master strip is pinned, so changing width with the pointer over master does not scroll the rack.

## Track Selection

Click a strip title or unused background in its PAN/FADER panel to select it. **Cmd-click** toggles tracks into the visible selection. **Shift-click** extends a visible range. The fader, knobs, meters, readouts, utility buttons, and panel resize or preset controls keep their own actions and do not change track selection.

When **Grouped Track Controls** is on, fader, pan, width, section power, and insert power edits apply to the visible selected strips while preserving relative offsets where that matters. It is off by default. Turn it on from the **Tracks** menu, with **Cmd+G**, or from the **GRP** transport indicator. See [Track Headers](timeline/track-headers.md).

The first selected track stays the primary track for the docked strip and focused operations.

## Channel Order

Mixer strips follow the reel's track order. Ordinary tracks sit together. Bus and master strips open a stronger separator so they stand out, including between two buses side by side. Comp buses are spaced like ordinary tracks, including beside their takes and other comp buses, unless the neighbour is a routing bus. A blue frame marks each comp group.

Drag a strip title horizontally to change its position. Comp groups follow the
same rules as the timeline: dragging the comp bus moves its complete child-take
block, and a child strip can move only within its own group. The insertion line
is hidden where a drop would split a comp group.

## Buses, Mute and MON

Muting a bus, or turning its MON off, silences the tracks routed into it, and their sends with them: a track's sends are heard only while its own output is heard, all the way down to the master. A snare routed into a muted drum bus doesn't reach the reverb it sends to either. A bus with MON off still plays its own clips through its own output and sends, and a comping bus passes its takes whatever its MON. Playback and every print follow the same rule.

## LaForgé

LaForgé is the loudness meter and limiter for the master. Press **Option+M**, choose **View > Mixer > LaForgé**, or click the LaForgé button on the master strip. It opens in the upper part of the mixer.

* **LaForgé Limiter** makes the whole mix louder while holding its peaks below a ceiling.
* **Loudness Stats** shows peak, loudness (LUFS) and dynamic range (DR) readings.
* **Loudness Graph** draws loudness and dynamics over time. Choose what it draws with **Show Loudness** and **Show Dynamics**.
* **Stereo** shows the **Width** or **Phase** of the mix from low to high frequencies.

The limiter is off until you turn it on. Click **Off** in the **LaForgé Limiter** panel, and it changes to **On**. **Drive** adds up to 24 dB of level going into it. **Lift** raises quieter detail. **Release** sets how quickly the limiter lets go. **Auto** adapts the release to the music and is on by default.

Click **LOW LATENCY** to switch to **HIGH QUALITY**, which adds more delay. Click **SAFE PEAK**, which has a -1.0 dB ceiling, to switch to **HOT PEAK**, which has a -0.5 dB ceiling.

The limiter settings are saved in the reel. The limiter keeps working when LaForgé is closed. A print of the master includes it. Stems include it only when you print them with **JD's Law** or **Seldon's Law**.

The meters measure only while LaForgé is open. Pausing or stopping holds the readings. Resuming from pause carries on from them. Starting playback after a stop resets the integrated loudness and the maximum peaks.

**Target Loudness** in **Preferences > General** starts at -14 LUFS. The limiter's in and out meters turn yellow above it, and red 6 LUFS above that.

## Scrolling

Use the horizontal scroll gesture, arrow keys when the mixer is focused, or the visible rack controls to move through large sessions.

Use a vertical trackpad or mouse-wheel gesture over the upper part of a strip
to move through its processing sections. The fader dock stays fixed.

## Detached Mixer

Use **Cmd+Shift+M** to pop the mixer into a separate window. The detached mixer has its own focus for keyboard shortcuts. When it is focused, **W** changes its width and leaves the arranger's docked strip as it was.
