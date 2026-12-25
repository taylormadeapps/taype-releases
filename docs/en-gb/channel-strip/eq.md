# EQ

TayPE's channel EQ is a three-band musical EQ with high-pass and low-pass filtering in the same visualiser workflow.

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

The EQ Visualiser can show input and output spectrum traces plus the EQ response. Traces disappear when they fall below the visible graph range; they do not draw a false flat line along the bottom.

Use the graph's **+** and **−** buttons to change its vertical scale. TayPE remembers this scale globally across tracks, reels and app restarts.

The floating EQ Visualiser also carries the dynamic EQ controls. The power
button in the **DYNAMICS** title bar turns all three dynamic bands off or on
together, like the FILTER and EQ power buttons; switching off keeps their
settings, and hides the dynamic curves and the green threshold lines until you
switch back on. Taype EQ has the same button. `THR` sets the
base detector threshold at 600 Hz. `TILT` angles that threshold around the same
pivot: positive tilt makes higher bands react sooner and lower bands react
later. The green line on the graph shows the tilted threshold shape, while the
meter threshold line stays at the base `THR` level. If the tilted threshold
goes above or below the visible graph range, the green guide is clipped at the
graph edge instead of drawing a false horizontal floor or ceiling.

## Output Trim

The small knob below the EQ Visualiser's **IN** and **OUT** meters trims the level after the EQ, from -24 to +12 dB. Right-click the readout beside it to type an exact level, then press Return. Escape leaves the trim as it was.

## Workflow

Use filters first, broad EQ moves second, and narrow mid moves only when you know what problem you are chasing. Keep the output level honest when judging boosts.
