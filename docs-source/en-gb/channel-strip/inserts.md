# Insert Slots

Insert slots host VST3 effects, instruments, hardware inserts, MIDI Out, and TayPE stock processors.

## Plugin Picker

Use the insert picker to choose scanned VST3 plugins, bundled TayPE stock plugins, hardware insert, or MIDI Out. The picker has its own close button, search/filter behaviour, and clear slot actions.

The insert picker is a searchable chooser with `Stock`, `Effects`, and
`Instruments` type buttons. Empty search browses the plug-in folder hierarchy
inside the custom picker with a fixed Back/path strip. Typing in Search turns
off the active type button and searches every plug-in type allowed in that
slot. Click a type button to narrow the current results; editing the query
returns to the all-types search. The last type button you explicitly selected
is remembered while TayPE is running.

In search results, Shift-click selects a visible range and Command-click toggles separate audio-effect or hardware-insert rows. The picker then shows a footer with selected/addable status text and **Add** so you can load the selected rows in result order from the opened slot onward. Existing inserts in those destination slots are replaced, and TayPE stops when the rack runs out of slots. Instruments and MIDI Out stay single-select: only audio effects and hardware inserts can be added together, and they go after the last instrument.

Right-click any insert slot to open the slot menu. Loaded slots include per-slot actions, and every slot also shows **Delete All** for clearing every plug-in in the insert block. On an empty insert block, **Delete All** is shown but disabled.

Click any populated insert row to open its plug-in window. Whether a disabled
plug-in can open one depends on **Keep disabled plug-ins hot** in the
Performance Monitor: with it on a disabled plug-in stays loaded and its window
still opens, and with it off there is no loaded plug-in to show, so disabling
closes the window and clicking the row does nothing until you enable it again.
Archived-track plug-ins are always unloaded.
Opening the editor does not re-enable processing.
If the window is already open behind another plug-in, the click brings it to
the front; only a window that is already the frontmost plug-in window is closed.
Command+Option-click deletes that insert. Command-click still toggles its bypass
state, while Option-click disables or re-enables it.

Cmd-dragging an insert to another slot, or duplicating a track that contains
plug-ins, creates separate live plug-in instances with the copied state. Later
changes to either instance do not alter the other.

Deleting an insert from the strip keeps playback running, although the change
may cause a brief audio discontinuity. Its window closes and stays closed when
you restore the other plug-in windows. You can then load another insert. When
switching reels, TayPE waits for the previous reel’s plug-ins to finish closing.
If that transition fails, restoration stops and TayPE displays a warning.
The destination reel remains visible, but the failed transition is not reported
as a completed open. Check **Tools → Session Log** for the failure details.

Press **Option+P** to hide every open plug-in window, then press it again to
restore the same windows in the same bottom-to-top order, including the editor
that was previously on top. It works while a TayPE dialog, plug-in picker,
text field, or hosted plug-in editor has focus. This does not close or reload
the plug-ins.
Clicking an insert while the windows are hidden restores the window set and
brings the clicked plug-in to the front.

When TayPE is active, opening or restoring a plug-in window brings that window
in front of both the main window and every other open plug-in window. TayPE
keeps the last window you opened or used at the top when application focus
changes. If the plug-in sandbox has crashed or been fully restarted, its old
windows are discarded and one click reopens the selected editor.

TayPE dialogs, pickers, and other auxiliary windows temporarily sit above the
plug-in stack while you use them. Print Mix, Print Loop, and Print Marker Ranges
hide every visible plug-in window before opening their export window. Closing
the export window restores the same plug-ins in their previous order without
reloading or pulling focus away; plug-ins already hidden with Option+P stay
hidden.

The plug-in toolbar's **One** control keeps a single plug-in window open at a
time. Opening another editor replaces the current one while retaining its
position where possible. Click the previous insert once to bring its editor
back.

A plug-in the Plugin Manager lists as **Needs Attention** (its scan was skipped) is still in the picker. Inserting it loads it in the plug-in sandbox, which reads its real name and details first, so TayPE never runs the plug-in itself; the slot then shows that name and the Plugin Manager lists it as **Validated**. If the plug-in stops while it is being read (for example, waiting on a licence), only the plug-in sandbox waits: the slot shows it loading, and you can click the slot to cancel. If TayPE cannot keep a plug-in loaded after you insert or enable it, one message says so and the Session Log has the reason; the slot keeps the plug-in and shows it as unavailable.

In **Tools -> Plugin Manager**, **Show plugins before folders** is on by default. When it is on, each picker folder level lists direct plug-ins before child folders.

In the Plugin Manager's **Menu Path** column, `*` puts a plug-in at the picker root even when the menu order is Vendor, Category, or Flat. You can combine it with comma-separated paths, for example `*, Dynamics/Compressors`.

ARA-only plug-ins such as **SpectraLayers** and **WaveLab** take a Menu Path too. They never appear in insert slots, so their path organises them in the top-level **ARA2** menu instead of the insert picker. Leave the column blank to keep TayPE's generated vendor and category folders.

TayPE stock entries include **Taype Rooms**, **Ache-Delay**, **T-Clipper**, **Taype Drive**, **Taype EQ**, **Taype Comp** and **Vintage Vocoder FX**. The macOS PKG's **Plug-ins for other DAWs** option installs VST3, Audio Unit and AAX Native copies. It is selected by default; untick it to install only TayPE. A later installer with the option selected replaces all three formats with that installer's versions. The drag-and-drop DMG updates only TayPE.

Each format goes into its standard macOS plug-in location. TayPE uses its bundled stock effects and hides duplicate scanned VST3 copies.

In a host that lets you resize the stock plug-in window, drag its edge to
scale the controls and displays together. Each editor has its own zoom,
independent of TayPE's **View > UI Scale**.

Keep TayPE installed and its home folder configured so the companion plug-ins can share its presets, NAM profiles, IRs, licence and 30-day evaluation. After the evaluation ends, opening an editor in another DAW shows a dismissible **Buy TayPE** reminder. Controls, audio, automation and session recall remain available. A valid TayPE licence hides the reminder. If the pricing page fails to open, the banner shows an error and **Buy TayPE** stays available to retry. Vintage Vocoder is free.

In another DAW, choose **Init** at the top of the preset menu in Taype Rooms, Ache-Delay, T-Clipper, Taype Drive, Taype EQ or Taype Comp to restore that effect's stock settings. This also restores Drive's profile selections and mode settings, and Rooms' initial impulse response. Init works independently of your saved **Default** preset. The preset field shows **Init**, with a `*` after you change the sound. Vintage Vocoder has its own Init item.

The seven stock effects were checked in Pro Tools Intro 2026.4.1 on Apple Silicon with stereo audio at 48 kHz, including loading, processing and saved-session recall. Mono, sidechain, automation playback and expired-licence cases have not been checked in Pro Tools. Logic Pro is the tested AU host; GarageBand and MainStage are untested.

Reels remember TayPE stock plug-ins by their bundled name, so those inserts
still load if the TayPE app has been renamed or moved. When TayPE opens an older
reel that contains a full path into a previous app copy or its retired
`Taype/VSTs` folder, it loads the matching stock plug-in from the current app,
even if the reel came from a different macOS account. TayPE replaces the old
path with the portable name the next time the reel is saved. Third-party
plug-in locations are unchanged.

In Taype Rooms, the Previous and Next controls step through IRs in natural
filename order within the current browser folder, wrapping at either end. Use
the IR selector when you want to move to a different folder or library.
The **SEND** key beside Mix plays only the reverb, for an effects return; while
it is lit, Mix has no effect. With it off, Rooms works as an insert and Mix
blends the reverb with the dry signal.
**NOT SUBTLE** raises only the reverb's wet output by 18 dB after IR
normalisation. It is off by default, including when older reels and presets are
loaded, so existing sessions keep their previous balance until you enable it.

In Ache-Delay, **NOT SUBTLE** maps Tape Drive across the full native ToTape input
range and engages the same pinned Dubly contour as Taype Drive and the
channel-strip ToTaype preamp. It is off by default, including when older reels
and presets are loaded, so existing sessions keep the original, subtler Drive
response until you enable it. Tape Drive's displayed range and existing
automation remain unchanged. The **ON** key in the **TAPE** section turns the
ToTape input stage on and off; off bypasses only that stage and leaves the
delay and its feedback path playing. The speed key next to it steps through
7.5, 15 and 30 ips. Existing sessions keep ToTape on at their saved speed.

Ache-Delay, Taype Rooms and T-Clipper have a brushed faceplate in nine
colours. Ache-Delay starts yellow, Taype Rooms green and T-Clipper red. To
change it, click the RAW badge at the bottom right of the plug-in window, or
the RAW stamp beside the plug-in's name at the top, and pick a colour under
**Faceplate**. The colour belongs to that copy of the
plug-in and is saved with your reel or project. **Make default** makes the
shown colour the starting colour for every copy of that plug-in that has no
colour of its own, including copies you add later. With **High Contrast** on
in TayPE, the faceplate is drawn flat.

TayPE's presets never change the colour. Plug-in, channel-strip and section
presets leave it out. When a channel-strip or section preset puts the same
plug-in back in the same slot, it keeps the colour it had; a plug-in the preset
adds to an empty or different slot shows its default colour. A preset saved
with another DAW's own preset menu keeps the colour. If TayPE cannot preserve
an existing faceplate colour on recall, it keeps the current inserts and
shows a warning.

Each dial in these three plug-ins shows its value below it. Click the value to
type a new one, with or without its unit, and double-click a dial to reset it.
In Ache-Delay, **AUTO-GAIN** turns Tape Trim down as Tape Drive goes up, so
the level stays the same; while it is on, Tape Trim shows the trim in use.

In Ache-Delay, light **SYNC** beside Time to follow the tempo. The Time dial
then picks the note division, and the Division box shows the same one. Turn
SYNC off and Time is in milliseconds again. Light **SEND** beside Mix to play
only the repeats, for an effects return; while it is lit, Mix has no effect.

The bar along the bottom of these three plug-ins has **A** and **B** to switch
between two settings. The copy button shows **A→B** when A is selected and
**B→A** when B is selected. It overwrites the other slot and keeps the
source selected. Switching and copying preserve the faceplate colour. Reopening the reel or project starts again from A. In TayPE, loading a
preset from TayPE's own preset bar also starts again from A, so use A and B to
compare your own changes. In another DAW the bar also has the preset field,
and a preset loaded there goes into the slot you have selected.

T-Clipper's waveform shows what goes into the clipper in grey, what comes out
over it, and the part the clipper shaves off in red, with the threshold as red
lines. **METERS**, at the right, shows the level coming in before Drive (IN)
and the level going out (OUT), each with its average and peak, in dBFS like
Threshold, whatever scale TayPE's own meters use. The scale runs evenly from 0
to -60 dBFS, with a mark every 6 dB. The light at the top of a
meter comes on when that level reaches 0 dBFS and stays on until you close the
plug-in window.

Taype Drive accepts mono and stereo insert buses. Its channel selector offers
**Mono**, **Stereo**, and **T-bone**. T-bone uses separate Drive settings for
the left and right channels and is available when the host supplies stereo.
Use **L/R** for independent left and right processing, or **M/S** to process the
centre and sides independently. XTALK is unavailable in M/S because the signal
has already been separated into Mid and Side.

Each T-bone lane has its own **MIX** control. Right-click MIX to open **MIX
SPLIT**. **ABOVE** applies Drive and MIX only above the selected split while
leaving the lows fully dry; **BELOW** applies them only below the split while
leaving the highs fully dry. The unselected band always bypasses Drive, even
with MIX fully up, so the split point defines which part is saturated. This is
useful for keeping bass solid beneath heavy saturation or preserving clean
transients and air above it. **OFF** returns MIX to normal broadband blending.
MIX uses a linear dry/wet law, avoiding a level lift around the midpoint when
the dry and saturated signals remain strongly correlated.
Taype Drive follows the NAM preamp quality selected in Preferences when it next
loads a model.

The Taype Drive window is uniformly resizable. Its NAM profile browser opens in
front of the Drive window and follows it when TayPE moves between the foreground
and background.

If a matching plug-in preset is named `Default`, TayPE loads it automatically when you add that plug-in. The plug-in window preset menu includes **Save as Default** to update that default from the current plug-in state.

When an insert has a non-default TayPE plug-in preset associated with it, the insert row shows only that preset name, for example `Vocal Tame`, while popup help keeps the full plug-in and preset, such as `Pro-Q 3 · Vocal Tame`. The reserved `Default` preset keeps the plug-in name in the insert row. A `*` after a displayed preset name means the plug-in state differs from that preset on disk. The same marker appears in the open plug-in window's preset field and remains correct if you close and reopen that window; loading or saving the preset clears it. Changing presets updates the plug-in in its existing window without closing and reopening that window. Clicking anywhere outside the open preset menu closes the menu, including inside that plug-in's own controls or in another plug-in window. Older reels that do not store a TayPE preset name keep the original plug-in-only label.

## Vintage Vocoder

Vintage Vocoder's tone generator has eight oscillator columns. Drag across the
**VOLUME** row to draw a level curve through them.

Hold **Shift** while dragging **VOLUME**, **PITCH**, **TUNING**, or **WAVE** to
adjust that oscillator and every oscillator to its right relatively. Starting
at oscillator 1 adjusts all eight; starting at oscillator 3 adjusts 3–8 and
leaves 1–2 alone; starting at oscillator 8 adjusts only itself. Volume keeps the
dB differences, pitch keeps the musical intervals, tuning adds equal percentage
points, and waveforms move by equal steps. The group stops together when one of
its oscillators reaches a limit. Oscillators to the left do not restrict it.
Silent levels and zero-Hz pitches stay at zero during relative adjustment.

Hold **Option** for smooth fine adjustment at one tenth of normal sensitivity.
Combine **Shift+Option** for fine adjustment of the rightward group. Modified
volume drags start from the current levels without jumping to the pointer.

In **MIDI** mode, ordinary volume, tuning, and waveform edits set all eight
columns together. Shift-drag preserves their differences within the rightward
group. MIDI **PITCH** remains a shared semitone transpose. Double-click a volume
fader for **0 dB**, or a tuning knob for **zero detune**; in MIDI mode these
resets apply to all eight columns.

## Bypass vs Disable

Bypass keeps the insert in the chain and returns latency-aligned dry audio. Disable removes the insert from the processing graph while keeping the assignment and saved state in the reel.

The Bypass button at the top of a plug-in window switches that plug-in's own Bypass on its track, like the insert slot's power button. While the Inserts section is bypassed it stays lit; clicking it then turns the plug-in's own Bypass off if it was on, and otherwise changes nothing. While Automation View is on and you are recording, it records the insert's Bypass lane instead of changing its stored setting. A disabled plug-in cannot be bypassed; enable it first.

By default, disabling also releases the plug-in from memory, and enabling loads it again with its settings. On a machine with plenty of RAM you can trade that memory back for instant re-enabling by turning on **Keep disabled plug-ins hot** in the Performance Monitor. Disabling works during playback either way; releasing a plug-in mid-playback cuts its reverb or delay tail short. A released plug-in has no window, so you cannot open its editor until it is enabled again.
Opening a reel follows the same setting. With it off, plug-ins that were disabled when you saved are not loaded at all, so a large session opens using less memory and enabling one loads it then.

TayPE uses each insert's reported latency to align clips, instruments, buses,
the master, loop repeats, automation, and plug-in playheads at the point where
that processing actually runs. Large, legitimate latency is supported; it is
not treated as misbehaviour. On Play or a discontinuous relocation, TayPE
prepares the downstream effect history before transport rolls so delay,
lookahead, and reverb buffers cannot leak from the previous pass.

The Inserts section power button bypasses or re-enables the rack without changing each slot's own bypass state. Option-click the same button to toggle a red rack override that forces all insert plug-ins offline without changing each slot's stored enable or bypass state.

In Archive View, active or bypassed insert rows show as offline red and plugin edits stay locked until you unarchive the track.

## Instruments and MIDI Out

Instruments go at the front of the insert rack. An instrument can go in any
slot with only instruments or empty slots before it, and effects and hardware
inserts go after the last instrument. MIDI Out goes only in the first slot, on a
track with no instrument. The insert picker offers only what fits the slot you
open; a type button with nothing to offer there is greyed out, and the picker
says why. While a plug-in is still loading into a slot, TayPE asks you to wait
for it before you change that slot: choosing another plug-in for it, removing,
enabling or disabling it, dragging it or onto it, or applying a preset that
would change it. Instruments do not appear in search or browse results for ordinary
buses or the Listen Bus. MIDI Out can send to a Core MIDI destination, keep or force a MIDI
channel, compensate timing with an early-send amount, and receive an optional
mono or stereo hardware **Audio Return**.

The instruments at the front of the rack form the track's instrument block.
MIDI passes through them in rack order. A plug-in with a MIDI output of its
own, such as a pattern generator or arpeggiator, replaces the MIDI for the
plug-ins after it; one without passes on the MIDI it received. When a
generator sends no notes, the instruments that take their MIDI from it stay
quiet: TayPE never fills the gap with the notes you play. A generator keeps
running in time with playback even when no notes come in. The instruments'
sounds are layered before the rest of the channel strip, and one
instrument's sound never feeds another. Each plug-in keeps its own settings
in the reel.

A bypassed instrument fades out over a few samples and passes the MIDI it
receives on unchanged, so the rest of the block plays as if it were not
there; turning Bypass off fades it straight back in. A disabled instrument
is left out the same way. A bypassed instrument still counts toward the
track's latency, so bypassing it never moves the timing; a disabled one
does not count.

When instruments in the block have auxiliary outputs, the first one that has
them offers them to other tracks, as described under **Multi-output
instruments** in Track Headers; the others add only their main output to
the track.

Importing a MIDI file onto an instrument track renders it through the
track's instruments, so TayPE asks you to wait if another clip render is still running.

Every enabled instrument row has a small trim knob where an effect row has its
wet/dry knob, including a track with just one instrument. A bypassed instrument
shows it dimmed; a disabled instrument, or any instrument on an archived track,
shows none. It sets that instrument's
level in the mix of the track's instruments, before the rest of the channel
strip: 0 dB at 12 o'clock, down to -144 dB and up to +12 dB. Drag or use the
mouse wheel to change it, and double-click to return it to 0 dB. You can undo a
change, and while you record automation with the instrument's **Trim** lane on,
moving the knob writes points into that lane. A MIDI clip plays the audio it
was rendered with, so it takes a new trim when you next rerender it. While a
MIDI clip is rendering through the instrument, TayPE asks you to wait before
you change its trim.

Right-click an instrument row and choose **MIDI from** to pick where that
instrument takes its MIDI: **Previous plug-in** (the default) gets the MIDI as
the plug-in before it in the rack passes it on, and **Track input** gets the
MIDI as it came into the track, before any plug-in changed it. Use **Track
input** when, for example, a MIDI effect should play only the synth after it
and another synth should play your notes as you played them. The menu ticks
the current choice; the row itself does not show it. You can change it while
playing, and undo it. A MIDI clip plays the audio it was rendered with, so it
takes a new **MIDI from** when you next rerender it.

With grouped track controls on, a trim, wet/dry or **MIDI from** change applies
to every selected track or to none: if one of them has no enabled instrument
(for trim), no instrument (for **MIDI from**) or no enabled effect or Hardware
Insert (for wet/dry) in that slot, nothing changes, TayPE tells you so, and
**Tools → Session Log** names the track.

Reels saved by TayPE 1.6.0b2 or earlier ask once to upgrade when you open
them, and once upgraded they no longer open in those versions. The upgrade
turns each instrument's wet/dry into the same level on its trim (50% becomes
about -6 dB, and 0% becomes -144 dB), turns its Wet/Dry automation lane into
a Trim lane, and sets its wet/dry back to 100%, so it sounds as it did.
Applying a preset saved before the upgrade converts an instrument's wet/dry
the same way. The upgrade also tidies racks that an older TayPE could leave
out of order after a drag: instruments move to the front in their order,
where older TayPE already played them, so the sound is unchanged, and any
extra instrument it never played is disabled. A rack with MIDI Out beside an
instrument, or two MIDI Outs, is left as saved and both keep playing, but
the MIDI Out's Audio Return is not heard on that track until you remove the
instrument. TayPE refuses other insert changes on such a track until the
rack is in order again; removing an insert always works. **Tools → Session
Log** lists every change the upgrade makes.

Adding MIDI Out selects **All MIDI** and turns **MON** on. Choose an enabled
MIDI device or **Virtual Keyboard** from the track's input selector, or choose
**None**. If the track already has a MIDI input or None selected, TayPE keeps it.
MON controls live MIDI forwarding and lets you hear the selected Audio Return.
With Audio Return set to None, MIDI clips keep playing through the output during
normal playback. Once a return is selected, the clip's recorded audio is normal
playback truth and TayPE does not also send that clip MIDI back to the synth.
To preview it through the hardware, keep MON on and open either the MIDI editor
or the MIDI Out popup. The MIDI editor previews its clip; the popup previews the
whole track, or every child clip when the MIDI Out belongs to a Comp bus. The
MON lamp turns orange while hardware preview is active. Opening either window
never turns MON on by itself.

To record a MIDI performance, select your MIDI input, keep MON on, arm the MIDI
Out track and press Record. ARM records the Audio Return even if MON is off;
incoming MIDI is still recorded only when MON is on and permitted by Feedback
Protection. The take is one clip containing the raw return audio and editable
MIDI notes. With Audio
Return set to None, the take keeps the established silent audio backing.
You can also double-click an empty part of the track to create a blank MIDI
clip, or Cmd-drag an empty range to choose its length.

When Audio Return is selected, importing or re-rendering MIDI sends the
performance to hardware in real time and records the return into the clip for
exactly its duration. The return is captured before the strip, inserts and
fader. Re-rendering a split or trimmed clip keeps its editable MIDI limited and
aligned to that exact captured section, including clips on Comp take tracks.
When Audio Return is None, a new import starts with silent clip audio;
later re-renders, including **Render Now** and **Restore OG MIDI**, copy the
clip's existing audio offline and do not send MIDI to hardware.

A MIDI file you import onto a track with an Audio Return shows out of date
until your synth is recorded into it. If recording it fails, one message names
the clip and the reason, and the clip stays out of date.

If the audio engine cannot take the file at all, TayPE keeps the clip with
silent audio and records your synth by itself after your next edit, or when
loading finishes. If you dropped several files at once, one message counts
them. A clip on an archived track waits until you unarchive it. If you split
the clip first, TayPE records each part; a copy or a join of it waits for you.
If you reopen the reel or restore a checkpoint first, TayPE does not record it
by itself. Either way, the clip's note symbol sits on a red plate: click it to
record the synth.

Opening an existing reel keeps its saved track input selection. An older reel
has Audio Return set to None until you choose one; its old audio input is not
silently reused as the return.

Click the MIDI Out slot to open its anchored settings popup. It keeps **MIDI
Output**, **Channel**, **Audio Return**, **Feedback Protection**, and **Advance
(ms)** together on the left and shows a stereo **Audio Return Level** meter on
the right. The raw return meter stays live while the popup is open even when
MON is off and the track is unarmed or muted. If a return is selected and MON
is already on, keeping this popup open previews clip MIDI through the synth and
temporarily replaces the corresponding recorded audio. Closing it restores the
recorded audio and releases preview notes.

Audio Return offers **None**, **Default Mono**, **Default Stereo**, and mapped
physical mono/stereo inputs. An unplugged saved route
remains shown as unavailable instead of changing to another input. With MON on,
the missing return stays silent and TayPE raises a warning instead of silently
substituting another input.

Feedback Protection defaults to **Off** for existing reels. **Playing Synth**
records MIDI from the synth paired with the selected output but does not send
that live MIDI back to it. **Playing Controller** ignores MIDI returned by the
paired synth while other selected inputs—including a separate keyboard through
**All MIDI**—still pass and record normally. The popup names the protected MIDI
input; **Not found** means TayPE could not safely pair the devices and will not
guess. Protection applies only to live input. Clip playback and rerender MIDI
are never filtered by Feedback Protection; return-equipped clips reach the synth
during editor/popup preview and real-time rerender.

The **0–10 ms** manual Advance slider readout shows milliseconds and equivalent
samples at the current device rate. New inserts default to **0 ms**.
Positive values send emitted clip MIDI early during playback, preview, and
real-time rerender; **0** adds no manual advance.
Tick **Auto** to use the current audio interface round-trip estimate and disable
the slider. Untick it to adjust the advance manually. The full Auto value is
shown even when it exceeds 10 ms. When you reopen the popup, Auto is ticked if
the saved advance matches the current interface estimate.
Device, Channel, Audio Return, Feedback Protection and Timing changes are refused with a warning
while a MIDI clip render is pending.
Double-click the enabled slider to reset it to zero. Changes are saved
immediately as separate undoable edits. Manual advance is clamped to **0–10
ms**, including older saved values above that range. Auto can use the full
interface estimate.

### MIDI Out to an effect plug-in

MIDI Out can also play an audio-effect plug-in that takes MIDI on another track
or bus, such as **Vintage Vocoder** in **MIDI** mode or a vocoder that follows
notes. In **MIDI Output**, after the hardware outputs, each one is listed as
**Track › Plug-in**. Instruments and plug-ins without a MIDI input are not
listed, and nor is anything on the MIDI Out's own track. Choose one and the
popup shows only **MIDI Output** and **Channel**: Audio Return, Feedback
Protection and Advance are for hardware and are cleared. **Not set** or a
hardware output takes the plug-in off again.

The plug-in gets the MIDI Out track's clips, on their samples, lined up with
the audio reaching it after any plug-ins before it, and live MIDI while that
track's **MON** is on. It also gets the clips when the MIDI Out track is muted,
soloed out or left out of stems; a muted clip, or a take the comp is not
using, sends nothing. Offline and Live prints, stems and bounces send the
clips too, never live MIDI. **Stop** and **Pause** release the notes it holds,
and **Kill MIDI** silences it.

Delete the plug-in's track or remove the plug-in and MIDI Out goes back to
**Not set**; Undo brings both back. Drag the plug-in to another track and MIDI
Out follows it. A plug-in on an archived track stays chosen, shown
**(archived)**, and gets nothing. One that cannot load or no longer takes MIDI
stays chosen, shown **(unavailable)**, gets nothing, and TayPE warns once. If
its MIDI cannot be sent during a print, the print plays on and its report
names the plug-in; a bounce is refused and the reel is left as it was.

## Hardware Inserts

Hardware Insert sends audio out to external gear and returns it to the strip. Choose output and input routes, add trim, optional filtering, recall images, and latency offset. TayPE rejects routes that would overlap the master output. The window still opens if the live I/O mapping is missing, including while Audio Preferences is waiting on an unplugged device, and tells you to open Audio Preferences. Ping, enable, and route changes need a live mapping; they do not ask you to set send and return routes for that case.

You can put more than one Hardware Insert on the same track. Each has its own window; the title includes the slot number so you can tell them apart. Clicking a slot behaves like a plug-in editor: if that window is in front, it closes; if another window is covering it, it comes forward. Hardware Insert windows sit with the rest of the plug-in editors: opening one does not hide the others. Option+P hides and shows Hardware Insert windows with the rest of the plug-in editors; they come back in their previous order and do not jump in front of a plug-in editor unless you click that slot. If a send or return is already used by another Hardware Insert, TayPE keeps the previous routing instead of leaving the menu showing a route it refused.

Leave the return route empty and the send still goes out, but nothing comes back: the strip goes quiet at full wet. That is deliberate — passing the dry signal through instead would hide the missing patch, and a take could sound as though it went through gear that was never wired back in. Pull the wet/dry knob back if you want to hear the dry side while you patch.

If you *have* chosen a return route and the interface it points at is missing — unplugged, or the I/O mapping moved — TayPE does the opposite: the strip keeps playing the dry signal so the take stays usable, and records the problem in the session log (**Tools → Session Log**). Check there if a Hardware Insert stops sounding like it is in circuit.

Hardware Insert presets live in `[TAPE_HOME]/Presets/Hardware Inserts`.

## Sidechains

Plugins with sidechain inputs can receive an eligible source tap. Sidechain assignments are part of the insert state and follow the reel.

Archived tracks are never offered as a sidechain source. If a source you chose is archived later, the **Sidechain** selector keeps it and reads, for example, **Kick (archived)**; the plugin hears silence on its sidechain until you unarchive the source. A track routed into an archived bus is still live and still keys.

If a plugin refuses the sidechain you choose, TayPE keeps your choice and the plugin window's **Sidechain** selector says so, for example **Kick — Unavailable: The plug-in refused its sidechain input**. The selector is narrow, so hover over it to read the whole message; that works whether **Popup Help** is on or off. The plugin keeps playing without its sidechain, and the refusal is recorded in the session log (**Tools → Session Log**). TayPE does not ask the plugin again on its own: choose **None** and then the source again, or reload the plugin, to try again.

On bus strips, the input row keeps a **Sender** label for orientation only; bus routing lives in sends and outputs rather than an input picker.

## Listen Bus

The master strip has an ear button for the global Listen Bus. It is a monitor-only insert rack after the master fader and LaForgé processing, with the same insert mini meters, wet/dry controls, output trim, and gain compensation controls as a channel insert section.

By default the Listen Bus processes the main master monitor path. If you choose a spare stereo hardware output, TayPE taps the master output into the Listen Bus and sends the processed monitor chain to that output while keeping the normal master output time-aligned.

Listen Bus settings are saved globally in TayPE, not in the reel, and are not included in normal exports or prints.

The Bypass, Disable, and preset controls in an open Listen Bus plug-in window update that same global rack state, just like the controls in the Listen Bus panel.

## Sandboxing

Third-party plugins run in a sandbox helper so a plugin crash is less likely to take the whole app down. Audio keeps going. If a plugin takes the helper down, choose **Tools > Restart Plugin Sandbox**, or the large **Restart Plugin Sandbox** button on the crash report.

Restart always starts a fresh helper and reloads every assigned plugin, including ones you had disabled. TayPE does not keep a live helper that skipped reload, and it does not start a half-empty helper around leftover slots. After a crash, add and enable wait until you restart; remove and disable still work.

If you dismiss the crash report while the helper is still down, every enabled plugin row on the mixer — including bypassed — lights red. The plugin that crashed the helper keeps a hot red fill and yellow border. The other lit rows use a quieter red without that border and say the sandbox is down. Disabled plugins stay dim. Restart brings the recoverable ones back.

A plugin TayPE positively identified as the crash culprit stays in its slot as Failed. The assignment, on/off, bypass, and last saved sound are unchanged. Failed is not Disable, and it is not written into the reel. The row paints as failed, and a plain click explains why instead of opening the vendor window. Other recoverable plugins come back.

A plugin can also be stopped until reload, when a buffer size or sample rate change cannot be applied to it or a sidechain change to it cannot be undone, or when an instrument cannot return to live playing after a MIDI clip render. TayPE shows a warning, and the session log (**Tools → Session Log**) names it. While it is enabled, its row on the track strip, the mixer and the Listen Bus shows the same hot red fill and yellow border as a crash culprit, and a plain click explains which change stopped it instead of opening the vendor window. Like Failed, the stop is not written into the reel. TayPE sends the plugin no audio or MIDI, so a stopped instrument is silent and MIDI clip renders through it are refused. On a track with several instruments, a stopped one goes silent and the others keep playing in time; instruments that take their MIDI from a stopped generator go quiet too and never fall back to the notes you play. Two cases silence every instrument on the track until you reload the stopped one. When a buffer size increase stops the track's first instrument, **Tools → Session Log** reports it once and any instrument outputs routed from the track read **Unavailable**. When an instrument cannot return to live playing after a MIDI clip render, the banner names it; TayPE still ends the render, so every other track keeps playing. A stopped effect passes its input through, latency-aligned, and the other plugins on the track keep playing. If TayPE cannot rebuild the chain around it at once, for example while you are recording or printing, the other plugins in its chain pass their input through too until it can; a rebuild during playback may cause a brief audio discontinuity. The plugin stays stopped until you reload it, for example with **Tools > Restart Plugin Sandbox**, or remove it.

A plugin that never finishes shutting down cannot hold TayPE up for long. If a plugin is still shutting down after 60 seconds, for example when you open another reel, TayPE stops the sandbox helper the way quitting does, and one warning names the plugin. When you are opening a reel, TayPE starts a new helper and finishes opening it. Otherwise the plugin rows show that the sandbox is down until you choose **Tools > Restart Plugin Sandbox**. The session log (**Tools → Session Log**) names the plugin and what TayPE was doing.

A restart can still leave named plugins unavailable. **Plugin Restore Warnings** lists them. That is a complete restart with exclusions, not a silent success. If a plugin had unsaved live changes that died with the sandbox, the list also warns that its recent changes may not have been restored. Choose **OK** to return to the original report, which remains available to send or save. Restarting does not send it.
You can restart during playback; stop recording before restarting.

When the sandbox crashes on a handled fatal signal, the crash feedback report
includes the sandbox process's best-effort stack trace. Nothing is submitted
until you choose Send, Copy, or Save in the report window. You can close a
report while Send is still working; TayPE safely discards the late status
update when that report window no longer exists.

Plug-in editor windows come to the front without changing the sandbox helper's application role. Switching to another app therefore does not trigger an editor-driven sandbox priority change that can disrupt plug-in DSP. TayPE only performs that focus handoff while TayPE itself is active, so automation does not pull you out of another application.
