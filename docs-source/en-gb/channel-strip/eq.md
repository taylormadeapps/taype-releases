# EQ

TayPE's channel EQ has three bands, with high-pass and low-pass filters in the same visualiser.

On a mono strip, a +6 dB mid boost gives +6 dB at the centre frequency,
just as it does on each side of a stereo strip. The [filters](filters.md)
each have their own 24 dB switch. If you recorded a mix in an older version,
see [Reel Upgrades](../reels/reel-upgrades.md) before adjusting the EQ.

## Bands

- **LOW** controls the low band and can switch shelf/bell shape.
- **MID** controls the mid band and can switch into a tighter `HI-Q` mode.
- **HIGH** controls the high band and can switch shelf/bell shape.

Each band has gain and frequency controls. The strip uses compact controls; the floating EQ Visualiser gives more space and shows the live response curve.

Drag the edge of the visualiser to scale the whole panel proportionally.
The window zoom combines with **View > UI Scale**.

## RTA and Response

The EQ Visualiser can show input and output spectrum traces plus the EQ response. Traces disappear when they fall below the visible graph range.

Use the graph's **+** and **−** buttons to change its vertical scale. TayPE remembers this scale across tracks, reels and app restarts.

The floating EQ Visualiser also has the dynamic EQ controls. The power
button in the **DYNAMICS** title bar turns all three dynamic bands off or on
together, like the FILTER and EQ power buttons; switching off keeps their
settings, and hides the dynamic curves and the green threshold lines until you
switch back on. Taype EQ has the same button.

Start with the range knob for each band. It goes from -18 to +18 dB and starts
at 0 dB, which means that dynamic band is off. A negative range turns the band
down as the signal gets louder. A positive range turns it up.

Each band also has a detector button. Click it to cycle through **FET**, **VCA**
and **OPTO** timing. **FET** is the default.

`THR` and `TILT` are shared by all three bands. They change nothing until at
least one band has a range other than 0 dB. `THR` sets the
base detector threshold at 600 Hz, from -60 to 0 dB, and starts at -20 dB.
`TILT` angles that threshold around the same
pivot: positive tilt makes higher bands react sooner and lower bands react
later. The green line on the graph shows the tilted threshold shape, while the
meter threshold line stays at the base `THR` level. If the tilted threshold
goes above or below the visible graph range, the green line stops at the edge of
the graph.

## Output Trim

The **OUT** knob under the meters in the EQ Visualiser sets the level after the
EQ, from -24 to +12 dB. Use it to undo the level change your EQ moves make. The
value shows while the pointer is over the knob. Double-click the knob to return
to 0 dB.

**AG** beside it sets the knob for you. Click it while audio is playing. TayPE
measures for a few seconds, then matches the EQ's output level to its input.
**PK/RMS** chooses whether AG compares peak or RMS level.

## Workflow

Use filters first, broad EQ moves second, and narrow mid moves only when you know what problem you are chasing. Keep the output level honest when judging boosts.
