# Keyboard Shortcuts

TayPE ships shortcut profiles. Built-in profiles are read-only; duplicate one in Preferences to create an editable custom profile.

Standard macOS shortcuts such as undo, copy, paste, and Preferences are handled separately from the editable TayPE shortcut profile.

Your custom JSON assignments are retained exactly when loaded. Missing actions
are unbound; an empty JSON value also clears a binding. Delete Clip and Toggle
Clip Disable are the one exception: a profile that does not mention them keeps
Delete and Backspace for them, so profiles made before these two could be
changed still delete and disable clips. An empty value clears them as usual.
Custom profiles never
inherit shortcuts from Default. New actions stay unbound until you assign them. After external
edits, use **Reload** in Preferences > Keybindings. If reloading fails, TayPE
keeps the working bindings and shows a warning. If the selected profile cannot
load when TayPE starts, it uses Default and warns you. The original file stays
available for repair, with details in Session Log. TayPE keeps that profile as
your choice and tries it again the next time it starts, so once you repair the
file it loads as usual. If keybindings fail to load
or prepare while TayPE starts, the warning stays on the transport bar until you
next change your keybindings or another warning appears. If the only problem
was copying the shipped profiles into your keybindings folder, a successful
**Open Folder** in Preferences > Keybindings also clears it. Conflicts or
unknown actions in your profile at startup show a short warning once the TayPE
window is on screen.
If loading your keybindings runs into
more than one problem at once, one warning says how many and Session Log lists
each of them.

A valid profile with conflicting shortcuts still loads. A warning tells you
how many conflicts were found; Session Log identifies the competing actions.
The selected profile's explicit assignments and fixed shortcuts are included.
For example, assigning both Split and Bounce Clips to B produces a conflict.
Omitting Bounce leaves it unbound and reserves no key. The file is never rewritten to resolve a conflict.

A profile entry naming an action TayPE does not have, such as a misspelt
`play_puase`, does nothing, but the profile still loads. A warning names the
profile and says how many unknown actions it has; Session Log lists each name.
TayPE never removes these entries from your file, so correct or delete them in
the JSON file and use **Reload**.

Keys deliberately owned by different editing contexts remain valid: Q quantises
in the MIDI editor and toggles video in the arranger; L applies MIDI Legato and
sets the arranger loop. Split, Duplicate and zoom follow their editor context,
including in a MIDI editor left open while the main window is minimised.

When a sandboxed plug-in editor becomes active, its hosted view receives the
keyboard so the plug-in handles its own shortcuts first. Unhandled keys go to
an open MIDI editor, then the arranger. An ARA editor forwards unused keys to
the arranger; TayPE requires the MIDI editor closed before opening ARA.

Industry Standard Bruh uses **Cmd+Option+B** for Print Mix and
**Cmd+Option+Shift+B** for Bounce Tracks to Stem. Default uses **Cmd+P** and
**Cmd+B**, respectively. Track bounce asks for confirmation before archiving
the selected source tracks; Print Mix opens the Export window.

## Default Shortcuts

### Transport

| Shortcut | Action |
|---|---|
| Space | Play / stop, or play / pause in Pause Play/Stop Mode |
| P | Play / pause (blocked while recording) |
| Z | Stop / escape pass |
| Return | Record |
| Home / Fn+Left | Absolute timeline start (0.0) in the arranger, far-left mixer channel, or focused MIDI clip start (revealed in the piano roll) |
| End / Fn+Right | Last clip boundary in the arranger, far-right mixer channel, or focused MIDI clip end (revealed in the piano roll) |
| Page Up / Fn+Up | Top arranger track, page mixer panels upward, RTZ in Reels, or highest used MIDI note |
| Page Down / Fn+Down | Bottom arranger track, page mixer panels downward, last clip boundary in Reels, or lowest used MIDI note |
| Cmd+P | Print mix |
| Cmd+Option+P | Print loop |
| Option+P | Hide or restore all open plug-in windows from anywhere in TayPE |
| C | Toggle metronome |
| ' | Tap tempo |
| Cmd+/ | Set cut zero at playhead |

While the MIDI editor is active, Home, End, Page Up, and Page Down stay with
the piano roll in normal, maximised, and full-screen window postures. Moving
focus away, minimising, or closing the editor returns them to the main window.
`,` and `.` still jump markers and loop braces, and they also stop at the open
clip's start and end. The editor ruler shows the same markers and loop braces
as the arranger at those times, with vertical lines that stop at the ruler
bottom; loop-brace tabs sit beside START/END when they share a time. Click a
marker or loop-brace tab to seek.
Plain Left and Right move selected MIDI notes by one quantise interval; with no
note selection they move the shared playhead by the arranger's visible ruler
tick and do not scroll the piano roll.
Plain Up and Down move selected MIDI notes by one semitone. Cmd+Up and Cmd+Down
move them by one octave.
Plain L applies Legato to selected notes, or every note when none are selected.
Within each MIDI channel, every note or simultaneous chord onset extends to the
next chronological target onset regardless of pitch. The final selected onset
stays unchanged even when later unselected notes exist.
In the MIDI editor, L never triggers the arranger's Loop Selected action.
Escape clears selected MIDI notes first and keeps the editor open. Press Escape
again with no selected notes to close the editor.
Cmd+C and Cmd+X copy or cut the selected notes. Cmd+V places the earliest
copied note at the shared playhead while preserving the phrase's relative
timing, pitch, length, velocity, and MIDI channel.
The configured split shortcut always cuts at the playhead: the selected notes
that cross it, or every note under the playhead when no note is selected. Both
halves of an unselected note stay unselected. It does not split the arranger
clip while the MIDI editor is active.
Plain Q applies the current Quantise settings while the MIDI editor is active.
Ctrl+Q selects the next division and Ctrl+Shift+Q selects the previous one;
both directions wrap and restore that division's last-used Straight or groove
option. Option+Q selects the next Straight or groove option inside the current
division and Option+Shift+Q selects the previous one; both directions wrap
without leaving the division. These quantise keys stay in the MIDI editor
instead of controlling video there. On macOS, Cmd+Q starts TayPE's normal safe
quit process directly.

### Editing

On a Mac laptop, the key marked Delete is Backspace (`⌫`). Press `Fn+⌫` for
Forward Delete. The tables below show Default. Industry Standard Bruh uses
Forward Delete for deletion and Backspace for disable, mute or archive.

Duplicate in the Edit menu follows the same window focus as its shortcut:
selected notes in the MIDI editor, or selected clips and automation points in
the arranger. It is available only while that window has something selected.
The tick beside E-Zoom in the View menu shows whether the focused window is
E-Zoomed.

Cut, Copy, Paste, Split at Head, Delete Clip and Toggle Clip Disable in the
Edit menu also work wherever their shortcuts work. When the MIDI editor is the
front window they act on its notes; otherwise they act in the arranger. Cut,
Copy, Paste and Split at Head act on the notes even when you last clicked the
controller lane. Select All, like Cmd+A, selects the notes in the open MIDI
editor, or the controller lane's points when you last clicked the lane. In the
MIDI editor, the Default profile uses Backspace to delete selected notes and
Forward Delete to mute or unmute them. These actions follow the keys your
profile gives Delete Clip and Toggle Clip Disable.
When you last clicked the controller lane, both keys delete its selected
points instead. With nothing selected in the MIDI editor, both keys do
nothing, so they never touch your arranger clips, and both menu items are
greyed out. When the arranger is the front window, both keys and both menu
items act there. In Default, Backspace deletes selected automation points in
Automation View, or selected clips otherwise. Forward Delete disables or
enables selected clips. While the MIDI editor shows a clip on an archived track, or
while TayPE is recording, the editor ignores editing keys, so Cut, Paste,
Duplicate, Split at Head, Delete Clip and Toggle Clip Disable are greyed out
there. Copy and Select All still work. While a MIDI editor is open, Undo and
Redo in the Edit menu undo and redo your edits in that editor, just as Cmd+Z
and Cmd+Shift+Z do.

| Action | Shortcut |
|---|---|
| Split at playhead: the selected clips; with no clip selection, every clip on the selected tracks, or on every track that is not archived when no track is selected, leaving the pieces unselected | `\` |
| Split selected clips at loop braces | `Cmd+\` |
| Split selected clips at visible grid | `Cmd+Shift+\` |
| Split all clips at playhead (archived tracks are left alone) | `Option+\` |
| Split all clips at loop braces (archived tracks are left alone) | `Cmd+Option+\` |
| Toggle fade | F |
| Slip waveform inside fixed clip | Cmd+Option+drag clip body |
| Duplicate selected clips / automation points / MIDI notes | D |
| Select clips on selected tracks | Cmd+Shift+A |
| Join clips | J |
| Offline bounce selected clips to stem | B |
| Bounce selected clips to external WAV | Option+B |
| Rerender MIDI clips through the current instrument | H |
| Disable selected clips | Forward Delete |
| Delete selected clips | Backspace |
| Cut / copy / paste selected clips or automation points | Cmd+X / Cmd+C / Cmd+V |

### Tracks

| Action | Shortcut |
|---|---|
| Add audio track | T |
| Bulk add tracks | Cmd+T |
| Duplicate selected track without clips | Cmd+D |
| Duplicate selected track with clips | Option+D |
| Rerender every MIDI clip on the selected tracks | Cmd+Shift+H |
| Offline bounce selected tracks to stem | Cmd+B |
| Archive selected track | Cmd+Forward Delete |
| Delete selected track | Cmd+Backspace |
| Move selected track up / down | Cmd+Option+Up / Cmd+Option+Down |
| Toggle grouped track controls | Cmd+G |

Industry Standard Bruh uses **Cmd+Shift+N** to open Bulk Add Tracks and
**Cmd+Ctrl+Shift+N** to add one audio track immediately. Default uses **Cmd+T**
and **T**, respectively.

### Loop, Markers, and Navigation

| Action | Shortcut |
|---|---|
| Set left loop brace | [ |
| Set right loop brace | ] |
| Toggle loop | Cmd+L |
| Set loop from selection | L |
| Add marker at playhead | / |
| Add or convert a Cut-local No Cut range at playhead | Shift+/ |
| Previous marker or loop brace; in the MIDI editor, also clip start | , |
| Next marker or loop brace; in the MIDI editor, also clip end | . |
| Go to markers 1-10 | 1-9, 0 |
| Go to markers 11-20 | Cmd+1-9, Cmd+0 |
| Go to markers 21-30 | Cmd+Shift+1-9, Cmd+Shift+0 |
| Next transient or clip start/end in the selected clips, else the selected tracks, else every track that is not archived | Tab |
| Previous transient or clip start/end | Option+Tab |

### View

| Action | Shortcut |
|---|---|
| Toggle focus view | V |
| Toggle automation view | A |
| Cycle automation display | Shift+A |
| Toggle archive view | X |
| Toggle spill view | G |
| Toggle contextual E-Zoom | E |
| Toggle snap | S |
| Toggle snap mode | Option+S |
| Toggle Razor Mode: right-click in the arranger cuts clips at the pointer | `Shift+\` |
| Toggle Grid Through Clips: show the beats grid across your clips | Shift+G |
| Snap grid finer / coarser | Shift+. / Shift+, |
| Toggle Auto grid | Shift+R |
| Toggle ruler time/beats | R |
| Toggle mixer | M |
| Toggle mixer width / focused width | W |
| Toggle Tape Mode | Cmd+M |
| Toggle LaForgé mastering meter | Option+M |
| Toggle channel strip | I |
| Show or hide master strip | Cmd+I |
| Open virtual keyboard | K |
| Detach mixer | Cmd+Shift+M |
| Toggle high contrast | Cmd+K |
| Increase UI scale | Cmd+Option+= |
| Decrease UI scale | Cmd+Option+- |

### Zoom and Scroll

Zoom commands in the View menu and their shortcuts act on the focused editing
window. In the MIDI editor, linked horizontal zoom also changes the arranger;
detach Zoom Link to keep the scales independent. Vertical MIDI zoom stays
local: Reset fits the used note range, and Maximum uses the largest note rows.

| Action | Shortcut |
|---|---|
| Horizontal zoom in / out | = / - |
| Reset horizontal zoom | Option+- |
| Maximum horizontal zoom | Option+= |
| Vertical zoom in / out | Shift+= / Shift+- (vertical pitch-row zoom while the MIDI editor is active) |
| Reset vertical zoom | Option+Shift+- (refit used notes in the MIDI editor) |
| Maximum vertical zoom | Option+Shift+= |
| Mouse wheel | Vertical scroll or focused lane scroll |
| Cmd+wheel | Horizontal zoom |
| Option+wheel | Vertical zoom anchored to the selected track, or the pointer when enabled in General preferences |
| Right-drag horizontally | Timeline pan (while Razor Mode is on: in the lower half of the ruler, or anywhere in Automation View) |
| Right-drag vertically | Timeline zoom (while Razor Mode is on: in the lower half of the ruler, or anywhere in Automation View) |

### Utility Windows and Session Tools

| Action | Shortcut |
|---|---|
| Show Performance Monitor | Backtick |
| Kill live MIDI / all notes off | Section sign key |
| Toggle video reference window | Q |
| Toggle video reference audio | Shift+Q |
| Toggle video burn-in | Option+Q |
| Toggle Record Follows Select | ; |
| Toggle Auto Monitor | Shift+; |
| Select all in current context | Cmd+A |
| Open Preferences | Cmd+, |
| Close the current reel | Cmd+W |

## Customising Shortcuts

**Help → Keyboard Shortcuts** lists every configurable action for the active profile,
including unbound actions, alongside every fixed shortcut: the same fixed
shortcuts the visual editor lists. Shortcuts show their modifiers in macOS
order, Control, Option, Shift, Command (⌃⌥⇧⌘), whatever order your JSON file
uses, so `cmd+shift+z` reads ⇧⌘Z; popup help uses the same order, such as
Shift+⌘+M. For a built-in profile, Help's footer says built-in profiles are
read-only; for a custom profile it shows the JSON file to edit.

### Printable cheat sheet

Choose **Save PDF...** in **Help → Keyboard Shortcuts**, beside **Edit Bindings...**,
to save a cheat sheet of the active profile. TayPE asks where to save it and
writes the PDF straight away, with no print dialog. The sheet uses your Mac's
paper size (A4 in the UK, US Letter in the US), portrait. At the top of each
page the title, TayPE Cheat Sheet, sits between the Ruminant Audio Works and
TayPE logos with "Profile:" and the profile's name under it; page numbers are at
the foot. It lists Help's sections in two columns: every action that has a shortcut in the profile
and every fixed shortcut, named and written as Help shows them. Actions without
a shortcut, and sections with nothing to list, are left out. The text in the
PDF is real text, so you can search it and copy from it. If the PDF cannot be
saved, for example in a folder you cannot write to, TayPE says so and why, the
Session Log has the details, and nothing is left half-written. If the PDF is
saved but your drive does not confirm it, TayPE keeps it and warns you that a
power cut could still lose it.

Open the shortcut/profile controls from Preferences. Built-in profiles always come from the app itself, so they match each update. The copies in your keybindings folder are for reference only: editing them changes nothing. Custom profiles remain yours.

Choose **Edit Bindings...** to open the visual editor. The same button in Help's
keybinding reference opens the active profile. Search by action or shortcut,
select an action, then choose **Record Shortcut**. Hold any modifiers and press
a key: the first key you press becomes the new shortcut, even Escape, Tab or
Return. Press Return or Space, or click **Use Shortcut**, to put it in the
draft, or press Escape to discard it. **Clear Shortcut** removes the
assignment. Fixed keys are listed for reference and cannot be edited. Delete
and Backspace are not fixed: in a custom profile you can move Delete Clip and
Toggle Clip Disable to other keys, or swap them, and the Edit menu, the MIDI
editor and popup help follow. A text field still uses Delete and Backspace to
edit its text.
**Where it works** says **Main window**, **Main window + MIDI editor** (the
key also works in a focused MIDI editor) or **Everywhere** (the key is on the
menu bar, so it works from every TayPE window, even with the main window
minimised: the edit keys, and every shortcut with a menu item). A key that
types a Latin-1 character on your keyboard layout, such as ö, é, £ or §, is
recorded and shown as that character. A key that types a character beyond
Latin-1, such as a Cyrillic, Greek, Czech or Polish letter, is recorded as the
key in the same place on a US keyboard: й on a Russian layout is recorded as Q.

The editor lists shortcuts by where they work, **Everywhere** first, then
**Main window + MIDI editor**, then **Main window**, and by name within each
group, so Go to Marker 2 comes before Go to Marker 10. Fixed keys sit among the
other actions, marked **Fixed** beside their shortcut. The line under each name
gives its section, such as Editing or Zoom & Navigation. The menu beside the
search field shows all actions, only unbound actions, conflicts or fixed keys,
or only the shortcuts that work in one place: **Everywhere**, **Main window +
MIDI editor** or **Main window**.

Numeric keypad keys are separate keys. A keypad key does only what a shortcut
for that keypad key says, in every TayPE window, and a main-keyboard key never
runs a keypad shortcut. Default has no keypad shortcuts, so its keypad no longer jumps to
markers, records or zooms; the main keyboard's digits, `-`, `=`, `.`, `,`, `/`
and Return keep their shortcuts. In Industry Standard Bruh, keypad 7 toggles
the metronome and the main 7 goes to marker 7. **Record Shortcut** records a
keypad key as that keypad key, shown as Num 7, Num Enter and so on, and a
keypad key never conflicts with the main-keyboard key for the same character.
Command with keypad Enter is keypad Enter too: it does only what a Command
with keypad Enter shortcut says, never what Command+Return does. It goes
straight to the main window, even while you type in a text field or a dialog
is open, and holding it acts once.

Built-in profiles are read-only; **Duplicate to Edit** creates a custom copy.
**Apply** saves your custom profile and closes the editor. **Cancel** discards
pending changes. If you have changes you have not applied, Escape, closing the
window or quitting TayPE asks whether to **Apply**, **Discard** or **Keep
Editing**. In the search
box, Escape first clears the search. Keys stay unchanged until Apply. Conflicts
are shown beside the selected action; you can keep them or change the competing
assignments. If the JSON changes outside this window, Apply refuses to overwrite
it. A failed save keeps the draft open. **Edit JSON** remains available in
Preferences.

TayPE validates shortcut files. A failed reload keeps the working bindings; a failed startup load uses Default with an explanatory warning. The earlier single-file keybindings.json is imported once into a profile whose resulting assignments are all explicit. That imported profile leaves Razor Mode and Grid Through Clips without a shortcut, so neither takes `Shift+\` or `Shift+G` away from an action your old file put there; add them in the editor if you want them. Ordinary profile reads do not migrate or rewrite your file.

## Play/Stop Mode

Right-click **Play**, or choose **Transport → Play/Stop Mode**, to decide what
**Space** does while TayPE is playing. **Return**, the default, stops and returns
as before. **Pause** pauses where you pressed it, and the next press carries on
from there. The setting applies to every reel and is kept when you restart.

Only Space, and **Transport → Play / Stop** which carries it, change. The Play
and Stop buttons, control surfaces, **P** and **Z** work as before. While you are recording, printing or running
Sooper-Looper, Space still stops, following your Record Stop Mode.

## Record Stop Modes and Record Modes

Right-click **Stop** to choose Record Stop Mode. **Return** commits and returns,
**Punch** commits and parks at the end, and **Do-Over** restarts after
discarding the just-recorded pass when you press Record again. **Z** always
stops safely.

Right-click **Record** to choose Record Mode. **Auto Punch** records linearly
and uses the loop braces as a punch window when Loop is enabled. **Comp**
creates comp history with or without Loop. **Dub** creates layered Don't Comp
takes with or without Loop and adds live lap feedback when Loop is enabled.
**Sooper-Looper** keeps its existing loop-required armed-track workflow.

## Virtual Keyboard Mode

With the Virtual Keyboard and a plug-in window open, QWERTY note keys continue
to work while the plug-in window has focus. Releasing the computer key releases
the MIDI note; hiding or closing the plug-in window also clears held notes.

When the virtual keyboard popup is open, QWERTY note keys and other unmodified letter keys are reserved for playing, so they do not accidentally trigger timeline shortcuts. `P` is the exception and still controls transport Play/Pause. Close the popup to return all shortcuts to the main UI.

## Floating Windows

Floating windows such as the EQ Visualiser, Performance Monitor, Hardware Insert recall, video reference, MIDI Monitor, Melodyne, MIDI editor, and plugin editors keep enough shortcut pass-through for transport and common session actions while protecting text fields and plugin focus.

Option+P remains available while a TayPE dialog, picker, text field, or hosted
plug-in editor has focus. TayPE-owned auxiliary windows temporarily sit above
the plug-in stack while active; leaving them restores the previous plug-in
order without stealing focus. A Print Mix export window owns a stronger
visibility lease: plug-in windows stay hidden until that export window closes.

When a plug-in window is in front, the plug-in editor gets first refusal on
ordinary keys, including native VST3 views. Toolbar buttons on that window do
not keep keyboard focus after you click them. Any key the plug-in does not
consume, including repeats and the matching key-up, is offered to a visible,
non-minimised MIDI editor first. MIDI-local
Return, Quantise, note navigation and editing, clipboard, split, duplicate, and
pitch-row zoom therefore stay with the MIDI editor; unhandled keys continue to
the global shortcut path. Escape still closes the plug-in window first.

When a frontmost plug-in window closes, a visible, non-minimised MIDI editor
regains focus. If none is available, focus returns to TayPE's main window.
Closing a background plug-in does not pull focus away from another application.
