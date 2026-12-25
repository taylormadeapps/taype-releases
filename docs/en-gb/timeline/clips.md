# Working with Clips

Clips are the audio or MIDI regions on the timeline.

## Selecting

Click a clip to select it. To select several clips:

- Cmd-click a clip to add it to the selection or take it out. TayPE does this when you release the mouse.
- Shift-click a clip to select a range. On each track that already has a selected clip, TayPE selects from the first selected clip to the point you clicked.
- Drag a box from empty space to select every clip the box touches.

Selecting a clip is not the same as selecting a track. A selected clip can sit on a selected track, but track commands act on the selected tracks.

A selected clip is drawn above the clips it overlaps, and a clip you are dragging is drawn above them all. The drawing order does not decide which clip a click takes, so a click on an overlap can select a clip underneath. To be sure of the clip you want, click a part of it that no other clip overlaps. Near the edge of an enabled clip, a click on a disabled clip takes the enabled clip, so muted material never stops you resizing the take you hear. On comp take tracks, a click in a disabled take's bottom strip stays with that take. A click inside a crossfade selects the clip on its left.

Escape clears the clip selection and keeps your track selection; press Escape again to deselect the tracks. Cmd-drag starts a timeline range split instead: drag across one or more tracks, release, and TayPE cuts clips that cross the range boundaries. It then selects the clips and pieces inside the dragged range and deselects everything else. On ordinary tracks, if no clip crosses a boundary, nothing is cut and no clips are left selected. When Cmd-drag starts in empty space, stays within one track, and the whole range is empty, it creates a silent clip for that exact snapped range and selects it. VSTi tracks create a MIDI-backed silent clip; other tracks create a plain silent-audio clip. If there is already a clip in the range, or you drag across several tracks, you get the range split instead. With snap on, the range edges snap to nearby clip edges and markers first, then to the current grid. The preview shows the snapped edges, or your raw drag while both edges are on the same snap point.

Cmd+Option-drag on a clip body slips the waveform inside the fixed clip. Drag right to move the waveform right; drag left to move it left. If you slip beyond the source edges, TayPE pads the clip with silence instead of moving or resizing the clip.

On comp take tracks, Cmd-drag splits every take lane in the comp bus at the edges of the range. The lanes you drag across are promoted for that time range, and sibling take lanes are muted. Clips captured with Dub Record Mode are the exception: automatic comp edits leave them layered, unsplit, and in their current mute state. The lighter strip along the bottom of a comp take clip is the same range gesture without holding Cmd; clicking the strip mutes or promotes the clicked take range. Muting leaves sibling states untouched; promoting a muted take mutes siblings in that range. Option-click does the same from the clip body; Shift+Option-click keeps the plain disable toggle for that take, including a Dub take you want to mute explicitly.

An ordinary comp take has a filled bottom strip with a highlighted upper edge.
A **Don't Comp** take shows a dark, diagonally hatched strip. Its clip and
waveform stay at normal weight because the take is layered and audible, not
disabled. You can still click and drag the strip.
On comp take tracks, the clip name sits above the strip. The comp bus shows its
own clip names as usual.

The comp bus lane shows faint, square-ended waveform bands for the enabled child takes you will hear. They are not clips and you cannot edit them there; edit the clips on the child take tracks. If the group has no child clips, the lane shows no bands.

## Moving

Drag clips along the timeline or between compatible tracks. Clips follow the current snap and grid settings unless you bypass them. On comp take tracks, muted takes can still be moved and resized. They can also be selected and promoted from the bottom strip or with Option-click.

**Edit > Automation Follows Clips** is on by default. A same-track move carries
all automation points inside the moved clips; Option-drag and `D` copy those
points with the clips. They overwrite any automation already in the destination
range, and one Undo puts back both the clips and the automation. Cross-track
moves and clipboard paste do not carry automation. Comp-bus automation stays
fixed to the timeline. Turn the menu item off to move and copy clips without
their automation.

With playback stopped, the timeline stays where it is when you move a clip, trim an edge, or adjust a fade, even if the playhead is elsewhere. Follow Playhead only pages the view during playback.

## Creating Blank Clips

Cmd-drag across empty space on one track to create a silent clip for the dragged duration. On a VSTi track it is an empty MIDI clip, ready for the MIDI editor. On other tracks it is a plain silent-audio clip. Double-clicking empty space on a VSTi track creates a one-bar MIDI clip, or fills the empty gap around the click when the loop is enabled. If a new MIDI clip's edge overlaps a neighbouring clip by less than 1 ms, it is moved onto that clip's edge, so the neighbour and its fades stay as they were.

On a track whose instruments include a generator, such as a pattern player
or arpeggiator, a new blank MIDI clip is silent like any other until you
rerender it (**H**). The rerender runs every instrument on the track over the
clip's length, so the generator's pattern fills the clip even with no notes
in it.

## Re-rendering MIDI Clips

A MIDI clip's audio is rendered from its MIDI by the track's instruments. When
the MIDI or the instruments change afterwards, the clip keeps its old audio
until you render it again.

Render the clip again after you:

- choose **Keep Unrendered** when you close the MIDI editor
- swap, add, remove, move, bypass, enable, or disable an instrument on the
  track, or change its trim, automation, or **MIDI from**
- load a different preset or change the settings on the instrument

To render again, select the clips and press **H**, or select the tracks and
press **Cmd+Shift+H** to render every MIDI clip on them. With no clip selected,
**H** renders the MIDI clip under the pointer. If any of the clips has ARA2
edits, TayPE asks **Replace ARA2 Edits?** first. Choose **Re-render from MIDI**
to render, or **Cancel** to leave the clips as they are.

For a single clip, you can also use **Re-render from MIDI** in Clip Properties.

## Splitting

Split selected clips at the playhead with `\`. If no clips are selected, `\` splits every clip on the selected tracks at the playhead; with no track selected either, it splits every track that is not archived. Those pieces stay unselected. After any other split command, TayPE selects the pieces after the first cut in each clip and deselects everything else. The split-all commands also leave archived tracks alone. Use `Shift+\` to split the selection at every major and minor grid tick shown at the current zoom. It uses the same grid across the whole of each selected clip, including any part off screen. The split commands are also in the Edit menu, along with split at loop braces and split all.

## Duplicating, Joining, and Muting

These commands are in the Edit menu. The keys shown are from the Default profile.

- **Duplicate Clip** (`D`) places a copy of the selected clips straight after the selection, on the same tracks, and selects the copies.
- **Join Clips** (`J`) turns two or more selected clips on a track into one clip. With clips selected on several tracks, it joins each track separately. It does not join clips on a track where an unselected clip falls inside the selected span.
- **Toggle Clip Disable** (Forward Delete, or `Fn+⌫` on a Mac laptop) mutes the selected clips. Disabled clips stay visible but do not play. If every selected clip is already disabled, it enables them all.

If a join mixes MIDI clips with plain audio clips, TayPE asks first, because rendering the joined clip again later rebuilds only the MIDI part.

## Channel Conversion

Use **Edit > Conversion** to convert selected clips between mono and stereo. Use **Tracks > Conversion** to apply the same conversion to every clip on the selected tracks.

Conversion gives the clip a new audio file, stored in the reel. If you have already stretched, pitched, reversed, or edited the clip with ARA2, TayPE converts the audio you hear now rather than going back to the original. Converting a clip that is already in the requested channel format changes nothing.

## Trimming

Drag clip edges to trim. The original file is untouched; the clip just plays a different part of it. On MIDI-backed clips, dragging the lower-right edge can also lengthen the clip past the current rendered audio without stretching the notes; the extra time plays as silence, as it does when you extend a clip in the MIDI editor. Ordinary audio clips stop at the end of their source file, but you can re-extend a recorded or cut clip to reveal any remaining audio in that file. On comp take tracks, edge-resizing starts above the bottom comp strip, and muted takes can still be resized. Muted sibling takes do not block an active take's resize; right-trimming an enabled split take can extend that segment up to the real end of its source file. Resizing an enabled clip into a sibling take cuts the sibling at the new boundary and mutes only the covered section.

When you zoom far out and a clip becomes very narrow, its edge grab areas shrink so the middle remains available for moving the clip. At the most extreme zoom, grab just outside the clip edge when you need to trim or stretch it.

## Stretch and Pitch

Stretch and pitch work on the clip as it sounds now, including any reverse or
other edits already rendered into it. If you change them again, TayPE applies
only the difference needed to reach the new setting. Setting stretch back to
`1.0` and pitch to `0` keeps the rendered audio and its audible window. Undo
restores the earlier sound and settings. Your original audio files are not
changed.

## Slipping

Hold Cmd+Option and drag the clip body to move the audio inside the clip without changing the clip's timeline position or length. If you grab a fade, gain, trim, or stretch handle, you move the handle instead. You cannot slip a clip while recording, or while it is open in an ARA2 editor.

If you slip past either end of the source audio, that part of the clip is blank and plays silence.

## Clip Properties

Double-click a MIDI-backed clip to open its MIDI editor. Double-click any other
clip, or Cmd+double-click any clip, to open Clip Properties. From top to bottom
it has Identity; Appearance above Behaviour on the left, with Timing/Pitch on
the right; the MIDI, Audio or Selection actions that apply; Media Paths; then
**Done**. Media Paths starts collapsed, and the window is taller while it is
open. **Done** applies the name you have typed, if it is valid. Escape or
closing the window discards it.

On an archived track, or a take of an archived comping bus, the MIDI editor
opens to look at the clip only: its editing tools and **Commit** are switched
off, and it says "Please unarchive to edit MIDI." Re-rendering the clip and
**Restore OG MIDI** are refused the same way until you unarchive the track.
Edits you hadn't committed before archiving are kept, and you can still discard
them.

After you apply a pitch change, the pitch controls are unavailable until
rendering finishes. They then show the new pitch for a single clip, or go back
to zero if you have several clips selected. If you edit the clip's name while it
is rendering, the name stays there for you to apply with **Done**.

**Reverse** makes a reversed copy of the clip's audio and stores it in the
reel. You can undo and redo it like any other clip edit. With several clips
selected, the actions are **Reverse Selection**, **Split Selected Stems**, and
**Join**.

After you change a clip's MIDI, **Restore OG MIDI** returns the clip to its
original performance, as you first recorded, imported, joined, or wrote it.
TayPE renders that performance through the track's current instruments; it does
not restore an old plug-in preset. The clip keeps its timeline position, audible
window, duration, fades, stretch and pitch. You can undo it, and TayPE asks
first if restoring would remove ARA2 edits.

TayPE keeps exact MIDI timing while you edit and quantise. When you commit, it
saves the MIDI with enough detail to keep every built-in straight and triplet
grid through 1/64T when you close and reopen the reel. MIDI saved with less
detail stays untouched while you load, preview, rerender, or save the reel.
TayPE replaces it only after you commit a change to the MIDI.

The Behaviour panel contains **Disabled**. For clips on comp take tracks it also
shows **Don't Comp**. Turn it on to keep that take layered and untouched
when another take is promoted or an overlapping comp edit is made. The clip can
still be muted explicitly. With several clips selected, **Don't Comp** applies
to all of them, but only appears if every one is on a comp take track.

The MIDI editor's green window button enters and exits full-screen mode. The
editor stays full screen if you select another MIDI clip while it is open. When
you close and reopen it, it comes back at its last normal window size and
position, whether or not it was full screen. The piano-roll rows and time grid
fill the width of the window, including the area beyond a short clip.

There are four buttons in the top-left corner, by the keyboard. **Flip** reverses
the visible pitch order. **Zoom Link** shares horizontal zoom with the arranger
and is on by default; turn it off to give the MIDI editor its own zoom, which
TayPE remembers. **Follow Link** uses the arranger's Follow setting and is on by
default; turn it off and the MIDI editor stays still while the arranger carries
on following. **Quantise Grid** is on by default and shows a muted cell-grid
icon, which means note editing uses the editor's own Quantise grid. Click it to
follow the arranger's grid instead; the icon becomes a ruler and turns yellow,
like the Zoom and Follow links. These are view preferences; changing them does not count as an
edit to the MIDI.

Press a piano key to audition its pitch. The key lights up while held.
Right-click a key to select only the notes at that pitch. Cmd-right-click adds
all notes at that pitch to the selection, or removes them if they're all
selected. Notes at other pitches keep their selection state. To select only
notes in a pitch range, right-click the first key, then Shift-right-click the
other end. Both end pitches are included.

While the MIDI editor is open, you hear the notes as they are in the piano roll.
If you start or seek into the middle of a held note, it sounds immediately for
the rest of its length. At a loop or clip boundary, TayPE ends only the notes and
sustain that cross it, then starts the next lap's notes. Closing the MIDI editor
stops any notes still sounding and goes back to the clip's rendered audio.

Click an unselected note to select that note alone. Clicking a selected note
keeps the selection. Cmd-click adds or removes the clicked note. Drag from empty
space to select the notes the box touches.

Click empty piano-roll space to clear the selection and add an unselected note on
the grid line at or just before the pointer. By default that is the straight,
triplet, or hardware grid chosen for Quantise; with Quantise Grid off, it is the
arranger grid. Double-clicking empty space adds just the one note and does not
move the playhead. Double-clicking an existing note deletes it. Right-clicking
empty space moves the playhead without changing note selection.

Drag a selected note to move the selection, drag its edge to
resize the selected notes that can be resized, or right-drag up or down to
change velocity for the selection. Starting on an unselected note selects
and edits that note alone. Cmd-scroll zooms time, and Option-scroll zooms pitch.

In the Default profile, Forward Delete mutes or unmutes selected notes. If the
selection contains any audible note, it mutes the whole selection; if every
selected note is already muted, it unmutes them all. Muted notes are dimmed. You
can still select and edit them, but they do not audition, play, or render. They
stay muted when you commit, reopen the editor, copy, paste, or duplicate.

Backspace deletes selected notes. In Default, `\` splits at the playhead: the
selected notes that cross it, or any notes there when nothing is selected. It
never splits the arranger clip behind the editor. The piano-roll help shows your
profile's keys for Delete, Mute and Split, which are the ones set for Delete
Clip, Toggle Clip Disable, and Split at Head. It also shows `L` for Legato,
which applies to the selection, or to all notes when none are selected. With no
notes selected, Delete and Backspace do nothing in the piano roll and never
reach your arranger clips.

Escape clears the note selection first and keeps the editor open. Press it again,
with no notes selected, to close the editor. Return commits your edits instead of
triggering the arranger's record shortcut. You can quantise and edit notes during
playback, but Commit stops playback before it renders the edited MIDI through the
instrument. Stop recording and Print Mix before you commit. Cancel, Escape, and
the window's close button all warn you before discarding uncommitted changes.

Use the **CTRL** button at the lower left to show the MIDI control editor.
The selector on the left lists Pitch Bend, Mod Wheel, CC11 Expression, and CC64
Sustain first, then the remaining CC numbers. Controllers that already have
events are yellow. Tick **With data** beside it to hide the ones with no events
in the open clip. If there is no controller data at all, the selector is disabled
until you turn **With data** off. This only changes what the editor shows and is
not saved with the reel.

Click a controller point to select it, or click empty lane space to add one. Drag
across empty lane space to select points by time, and drag any selected point to
move them all. Cmd+A selects all points in the current controller, Delete or
Backspace (or your profile's keys for Delete Clip and Toggle Clip Disable)
removes the selection, and Escape clears it. Double-click a point to delete it.

Cmd-drag draws controller values freehand. With arranger Snap on, the points land
on the editing grid; with Snap off they follow the pointer and are fitted to the
shape you draw. Continuous controllers and pitch bend move smoothly between
points on playback, rerender, and MIDI out; stepped controllers such as sustain
stay stepped. The points themselves appear when you hover over or select them.
The pointer is a pencil while you hold Cmd over the lane, and stays one as you
draw.

In the note grid, Cmd-drag draws a note at each line of the editing grid, at the
pitch under the pointer. Add Shift to keep the whole stroke at its starting
pitch. With Quantise Grid on, each drawn note runs from one Quantise grid line to
the next, whatever the remembered note length. With Quantise Grid off, notes
start on the arranger's grid lines and use the remembered length. If you start on
an existing note, drawing begins on the first grid line at or after that note
ends, then carries on line by line even when the pitch changes. With a hardware
groove selected, it follows the groove's own lines. A newly drawn note deletes
any whole existing note it overlaps on the same pitch and MIDI channel; notes on
different pitches and channels are left alone. The pointer is a pencil here too.

Option-drag from a note copies the selected notes and moves the copies.
Option-click without a drag changes no notes. Cmd+Option-click or drag erases
every note you cross, whether you start on a note or in empty space. Add Shift to
erase only on the pitch row where you started.

Cmd+C, Cmd+X, and Cmd+V copy, cut, and paste the selected notes. Paste puts the
earliest note at the playhead, and the others keep their positions relative to
it. Your profile's Duplicate Clip key (`D` in the Default profile) duplicates the
selected notes. The copies go at the first editing-grid line at or after the end
of the selection where the whole group fits without landing on a note at the same
pitch and channel. They keep their timing and note properties, and become the new
selection.

New notes start at velocity 90 and the current quantise length. Select one note
to use its length and velocity for the notes you add next; resizing it or
changing its velocity updates them too. Selecting a note does not change the
Quantise value. Choosing a quantise value sets the length
for new notes and keeps the velocity. It does not change notes you have selected.
Choosing the current value again resets the length in the same way.

With Snap on, the grid chosen by Quantise Grid applies when you add, move,
resize, nudge, or duplicate notes, and when you seek in the editor. Turning
Quantise Grid off does not change the grid the Quantise action uses.

The note-length button just before the quantise menu shows a note when off and a
bass drum when on. Turn it on to make new notes fill the quantise cell under the
pointer instead of using the remembered length. It starts off, and keeps its
setting until you quit TayPE, even if you close and reopen the MIDI editor. With
the button and Snap both on, a new note runs from the quantise line before the
pointer to the one after it, including in uneven hardware-groove cells. With Snap
off, the note starts exactly where you click and uses the selected straight note
value.
Choosing a quantise value still updates the remembered length, whether the button
is on or off. With Quantise Grid off, the button is disabled and has no effect.
Its setting comes back when you turn Quantise Grid on again.

With relative snap, a note edge you move or resize keeps its original offset from
the grid. With absolute snap, it lands on the grid. Drag a note's left or right
edge to shorten it, down to 1 ms. The left edge keeps the end where it is; the
right edge keeps the start. The 1 ms minimum is the same whatever the quantise
value, remembered length, or Snap setting.

The footer has the note-length button, division, Strength, and Capture settings,
then the Quantise action. Capture is measured to the midpoint between neighbouring
timing lines, so 100% reaches every note, even in an uneven hardware groove. The
division menu also offers straight triplets and captured hardware grooves.
Divisions with grooves open a submenu containing Straight and the patterns,
labelled by machine. The 1/16 list is larger, so it has a further submenu for
each machine. A selected groove repeats from Cut zero across four bars.

While the MIDI editor is active, Q applies the current Quantise settings.
Ctrl+Q moves to the next division and Ctrl+Shift+Q moves to the previous one,
wrapping in either direction and remembering the last Straight or groove option
used in each division. Option+Q moves to the next option in the current division
and Option+Shift+Q moves to the previous one, including all hardware grooves.
They wrap without changing division. On macOS, Cmd+Q
begins TayPE's normal safe quit process directly.

With Quantise Grid on, the Quantise timing lines are drawn through the note
lanes. With it off, the lanes show the arranger's current Auto or fixed grid,
counted from Cut zero. The ruler always shows the arranger's division.

If two notes at the same pitch overlap after quantising, both starts stay on their
grid lines and the earlier note is shortened to end where the later one begins.
If several notes land on the same line, TayPE keeps the longest, or the loudest
when their lengths tie. Moving or trimming the clip does not re-quantise it.
Press Quantise again if you want the notes moved to the groove at the clip's new
position.

TayPE refreshes its factory patterns at startup, in the **Grooves** folder inside
your TayPE user folder. You can add your own four-bar groove files there, in the
same file format as the factory patterns. TayPE loads them the next time it
starts and leaves them untouched.

Each new note plays briefly through the editor instrument. With Snap on, it
starts on the editing grid, whatever the zoom or remembered note length. With
Snap off, it starts exactly at the pointer.

When moved notes overlap unselected notes on the same pitch and MIDI channel,
the moved notes win: covered notes are removed, edge overlaps are trimmed, and
a longer underlying note is split around the dropped note.
The MIDI editor never leaves two notes overlapping on the same pitch and MIDI
channel. Quantising or otherwise moving notes trims the earlier note to the start
of the later one. If two would start at exactly the same time, the one that was
later before the edit stays. Chords and notes on different MIDI channels are
unaffected.

With Follow Link on, the piano roll pages along during playback the way the
arranger does, including when playback starts before the open clip.
Home and End move the playhead to the start and end of the open clip and scroll
the piano roll to show it. `,` and `.` jump between markers and loop braces, and
also stop at the clip's start and end.

The editor ruler shows the arranger's markers and loop braces at the same
timeline times; their vertical lines stay inside the ruler. You can scroll to the
loop braces even if they are outside the clip, and their tabs sit beside
START/END when they share a time. Click a marker or loop-brace tab to move the
playhead to it. With playback stopped, drag the **START** or **END** tab in the
editor ruler to change where the clip starts or ends. The clip changes when you
commit the edit.

While the MIDI editor is active, Shift+Plus and Shift+Minus zoom the piano roll
vertically around the centre of its visible pitch range. With no notes selected,
Left and Right move the playhead by one visible tick on the arranger's ruler.
With notes selected, they nudge those notes by one step of the editing grid.
Up and Down move selected notes by one semitone; Cmd+Up and Cmd+Down move them
by one octave.

A pitch-shifted clip shows its shift beside a sharp sign, with semitones and cents
added together and rounded to the nearest whole semitone. With clips selected, use
Option+Up/Down to shift them by one semitone or Option+Shift+Up/Down to shift
them by one octave. With several clips selected, each one shifts from its own
current pitch, up to two octaves, and keeps its cents. One Undo reverses the
shift for all of them.

### Media Paths

Clip Properties shows the files behind a clip. Files stored in the reel are
shown relative to the reel where possible.

- **Clip Audio Actual** is the file you hear now.
- **Reel Store Audio** is the clip's audio in the reel without later stretch,
  pitch, reverse, or ARA2 edits.
- **Clip MIDI Actual** is the clip's current MIDI, which you can edit.
- **Reel Store MIDI** is the original MIDI that **Restore OG MIDI** returns to.
  Editing the clip's MIDI does not change it.
- **Import Source** is the file you imported, when TayPE knows it. It is not
  used for restoring.

Equal actual/store paths remain visible. `n/a` means there is no file to show.

## Gain, Fades, and Crossfades

### Gain

Clip gain adjusts the clip from −144 dB to +12 dB before the channel strip. The bottom fifth of the gain line’s travel covers −36 dB down to −144 dB. The gain handle sits over the clip title when they overlap.

### Fades

With clips selected, **Fade** (`F`) toggles their edges at the default fade length, which starts at 2 ms and can be changed in **Preferences > General**.

With no clip selection, point at the first half of a clip and press the Fade shortcut to set its fade-in from the clip start to the exact pointer position. Point at the second half to set its fade-out from the pointer to the clip end. The other edge stays unchanged.

An edge that is part of a crossfade is protected, so **Fade** does not change it.

### Crossfades

Overlapping compatible clips can create crossfades where their edges meet.

Dropping a clip wholly inside another clip cuts or splits the existing clip without creating a crossfade, even when one boundary lines up. A dropped clip that fully covers another replaces it.

### Snapping to Neighbouring Clips

Hold **Shift** while moving or edge-resizing a clip, or **Option+Shift** while drag-copying, to snap it to neighbouring clip edges, so the two clips meet with no gap or overlap. For trim or stretch resize, the left edge sticks to the previous clip end and the right edge to the next clip start.

Keep dragging past that point to place the clip over the edge without an automatic crossfade. On ordinary tracks, the clip you place then cuts, splits, or replaces the material underneath.

### Comp and Dub Takes

Comp take tracks do not auto-crossfade. They keep their default-length fades at the cut edges and follow the sibling-take rules below, with or without **Shift**.

Moving, copying, dropping, importing, or edge-resizing an enabled comp take into a sibling take cuts the sibling at the edited clip boundary and mutes only the newly covered segment. Sibling material that was already muted remains muted and does not block the edit.

Dub takes are excluded from this automatic comp muting. They stay as they are until you mute or edit them yourself.

## Clipboard

Copy and paste clips as a group. A normal paste returns every clip to its
source track and keeps the timing between them. Tracks you selected before
copying do not change where the clips go.

To paste onto another compatible track stack, copy the clips and then click
the destination track header before pasting. The topmost copied track goes
there, and TayPE keeps the same gaps between the copied tracks below it.
If there are not enough destination tracks, TayPE warns you and leaves the reel
unchanged.

## ARA2

Choose an editor from the top-level **ARA2** menu, then open it from a clip.
The menu uses the same vendor/category folders as Plugin Manager, so Waves
and Steinberg companions have their own folders.
Melodyne is the default when you have not selected another available ARA2
plug-in. ARA2 editing works clip by clip. ARA-only companions such as SpectraLayers
and WaveLab never appear as insert slots. Dual-mode effects such as Melodyne
still load as ordinary inserts in non-ARA mode, and you can give them a Plugin
Manager category.

Use Option-double-click on a single selected clip, the ARA2 glyph on a prepared
clip, or Clip Properties. Clip Properties names the selected plug-in in its
**Transfer to** and **Edit in** buttons. A clip being edited is protected from
destructive clip edits until the editor closes. The plug-in window opens as
soon as the clip is ready, so you can see the plug-in's own analysis and run it
again there. The editor uses a normal macOS window. Keys the plug-in does not
use go to TayPE, so transport and session shortcuts still work without clicking
back to the main window.

Each ARA2 plug-in remembers its last-used settings. They carry over to every
clip and reel, and stay after you quit TayPE. Your edits become part of the
clip's audio when you commit them. Choosing a plug-in from the ARA2 menu loads
it ready for editing. Each clip gets a fresh ARA2 session. If you switch clips,
TayPE finishes the current render, closes that editor and opens a new one on the
new clip. If the render fails, you go back to the same editor with your
uncommitted work still there. The plug-in's transport controls can
play, pause, seek, and set a cycle in TayPE, at the clip's place in the main
timeline. While the window is open, TayPE's main transport plays your edits live.
Each later ARA2 pass works from the clip's current audio, so you can commit
work in one plug-in and then process that result in another. **Restore OG
Audio** removes the ARA2 edits and keeps the clip's existing stretch or pitch
settings.
