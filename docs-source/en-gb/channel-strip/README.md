# Channel Strip

Every track has a built-in channel strip. Signal flows through the strip in this order:

**Input -> Trim -> Preamp -> Filters -> EQ -> Compressor -> Inserts -> Fader -> Pan -> Output**

Trim works only while the Preamp section is on and set to **Clean**. The other preamp modes use their own Drive and Output controls instead.

![Channel strip overview](../../../assets/img/docs/timeline-with-strip.png)

## Strip Controls

Drag knobs vertically, or hover and use the mouse wheel. Knobs with a neutral centre hold at zero as you cross it. Faders move through unity without holding, so rides stay smooth.

If wheel edits get in the way of scrolling channel strips, enable **Preferences > General > Disable scroll on mixer knobs**. It is off by default and affects knobs in both the arranger channel strip and mixer; fader wheel trim remains available.

Double-click gain and balance knobs to reset them to zero. Double-click the fader to return it to unity. Double-click editable readouts such as fader dB or pan where shown to type an exact value.

Section headers collapse or reopen on double-click across the title band. The chevron is a single-click toggle. Section power and section visibility are separate: a bypassed section can remain open and visibly dimmed.

## Insert Picker

Click an empty insert slot to open the insert picker. [Insert Slots](inserts.md)
explains it in full. Empty search browses your plug-in
folders while the Back/path strip stays fixed.
Typing in Search clears the Stock/Effects/Instruments type filter and searches
all plug-in types allowed in that slot; click a type button to narrow the
current results again. Instrument results never appear in a slot after an effect,
on ordinary buses, or on the Listen Bus, and effect results never appear in a
slot before the last instrument.
In search results, Shift-click or Command-click enters multi-select mode for
audio-effect and hardware-insert rows; the footer shows what will fit and
**Add** loads as many selected rows as fit from the opened slot onward.

## EQ Visualiser

The EQ header has a spectrum button. It opens one shared floating **EQ Visualiser** for the current track. The window follows track selection, shows input/output spectrum toggles, the live EQ response, filter controls, EQ controls, and an input/output meter lane.

On the strip EQ row, low and high bands sit dark in shelf mode and light up as bell glyphs when you switch them on. The `HI-Q` label now uses the same strip text size as the rest of the panel.

If the RTA analyser falls below the visible range, its line drops out instead of flatlining along the bottom edge.

## Sends

The Sends section sits with Inserts. Send
level runs from off to +6 dB in both the mixer and Automation View. The
track-level **POST / PRE** button moves sends between post-fader and pre-fader
taps. Send prep can add low cut, high cut, and predelay before a send reaches
its target bus. Comping buses are not send or output destinations; they only
collect their own take tracks.

With **Grouped Track Controls** on, a send knob changes the send in the same position on every selected track. If one of them has no send there, nothing changes and TayPE tells you so; the Session Log names the tracks.

Archived buses are not offered as send or output destinations either. A send or output you set before the bus was archived stays shown, marked as archived (for example **Reverb (archived)**), and is silent until you unarchive the bus. A track whose output goes into an archived bus sends nothing at all, not even through its other sends.

The output selector's last choice is **Off**. A track whose output is Off isn't heard anywhere and its sends are silent, but it still keys any sidechain that listens to it, and an instrument still feeds the tracks that take its other outputs. A track that goes into a bus whose output is Off isn't heard either. Such tracks aren't offered as stems, and the bounces refuse them.

A track's sends are heard only while its own output is heard. If the bus it goes into is muted or has MON off, or any bus further down that chain is, its sends are silent too, pre-fader sends included, and its send meters read nothing. A comping bus passes its takes whatever its MON, so their sends keep sounding until you mute it. A bus with MON off still plays its own clips through its own output and sends.

## Strip Header

The coloured title bar selects, renames, and identifies the track. Mixer title clicks select strips; Cmd-click and Shift-click build visible track selections. Grouped edits apply to visible selected strips while preserving relative offsets where possible.

A comp bus has a MON button like an ordinary track. Its MON lamp follows the same colour rules as an ordinary track. While live MIDI preview is sounding, the MON lamp turns orange: constantly with a VSTi window open, or only while the playhead is inside the edited clip if just the MIDI editor is open.

## Presets

You can save a whole channel strip, or one section of it, and load it on another track.

To save a channel strip preset:

1. Right-click the strip's name or colour.
2. Choose **Save Strip As...**.
3. Type a name and click **Save**.

To load one, right-click the same place and choose it from the list below **Save Strip As...**.

To save one section, right-click its header, such as **EQ** or **COMP**, and choose **Save Section As...**. That section's saved presets are in the same menu. Every section on the strip has its own presets.

The preset menus also open from the FILTER and EQ title bars in the EQ Visualiser, and from the title bar above the controls in the compressor visualiser.

To group presets in a submenu, put a `/` in the name. For example, `Drums/Kick` puts **Kick** in a **Drums** submenu.

A few limits apply:

- You cannot load a channel strip or section preset while recording.
- A preset saved on the master loads only on the master. A preset saved on a track or bus does not load on the master.
- On an archived track, unarchive it before you load an Inserts or channel strip preset.
- A Fader preset recalls level, pan, mono/stereo mode and polarity. It does not change the track's output.

## Popup Help

With **Help > Popup Help** enabled, controls show hover explanations. Routing selectors always reveal the full selected route on hover.

Loaded insert slots list their complete gesture set in Popup Help. Click toggles the plug-in window; Cmd-click toggles bypass; Option-click enables or disables it; Cmd-Option-click deletes it; drag moves it; and Cmd-drag copies it. If plug-in windows are hidden, clicking an insert restores them and brings that plug-in forward. Option-P hides or restores all open plug-in windows.
