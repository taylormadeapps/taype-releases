# Navigation

## Scrolling

Use the wheel, trackpad, scrollbars, or focused arrow keys to move around the reel. The selected track remains the anchor for vertical zoom and visibility.

## Zooming

Use `=` and `-` for horizontal zoom, **Option+-** to reset, **Cmd+wheel** for mouse zoom, and **Option+wheel** for vertical zoom. Hold **Cmd+Option** while scrolling to zoom both axes together. Horizontal zoom centres on the tape head by default, while vertical zoom centres on the selected track. Enable **Preferences > General > Zoom at mouse position** to anchor Cmd+wheel, Option+wheel, Cmd+Option+wheel, and pinch zoom beneath the pointer instead; keyboard and right-drag zoom keep their existing anchors. While Razor Mode is on, right-drag in the lower half of the ruler to pan and zoom, because right-drag in the arranger splits clips. Automation View is the exception: Razor Mode does nothing there, so right-drag in the arranger pans and zooms as usual.

The MIDI editor honours the same preference for horizontal Cmd+wheel and pinch
zoom across its piano roll, keyboard rail, timeline header, and control lane.
While it is open, the horizontal zoom in, out, reset and maximum keys target
the editor's active scale. With Zoom Link off they change only the independent
MIDI scale and cannot fall through to the arranger.
The roll, header, and control lane preserve the time beneath the pointer after
horizontal scrolling; the keyboard rail uses the visible roll's left edge
because it has no timeline position of its own. Its Option+wheel pitch zoom
already follows the pointer, while right-drag and keyboard zoom keep their
existing anchors. Zoom Link is on by default, so these gestures use the shared
arranger scale. Turn Zoom Link off to use and remember an independent MIDI
horizontal scale; neither editor nor arranger zoom then overwrites the other.
Re-linking adopts the arranger scale without clearing the saved MIDI value.
Cmd/Ctrl+Option+wheel changes the active time-zoom owner and pitch-row height
together across the piano roll, keyboard rail, pinned timeline header, and
control lane.

## E-Zoom

E-Zoom is the quick way to enlarge the working track area without changing the whole app scale. It is useful for clip edits and comping.

With the MIDI editor open, `E` fits that whole MIDI clip across the piano roll.
Press `E` again to restore the previous horizontal zoom and scroll position.
With Zoom Link on this uses the shared arranger scale; detached E-Zoom remains
local and never overwrites the remembered ordinary independent zoom.

## Seeking

Click the ruler to seek. Option-click in the timeline can seek even over clips.
With absolute Snap enabled, the playhead always lands on the nearest grid line
currently drawn. Clicking a drawn line selects that line even when a clip edge
is very close; away from a line, a nearby clip edge or marker wins only when it
is closer than the grid. Fixed grids that back off visually at low zoom use the
drawn division for playhead placement rather than hidden subdivisions. Clip and
note drags retain their magnetic snap feel. During playback, repeated left/right
navigation steps from a stable ruler anchor so the playhead can move predictably.

With Loop enabled, starting playback at or beyond the right loop brace starts
from the left brace. Starting inside the loop keeps the current playhead position.

## Stopping MIDI cleanly

Stopping or pausing releases notes owned by the MIDI editor preview and cancels notes still scheduled for External MIDI Out. It does not send All Notes Off to hosted instruments; neither does starting playback, so the first beat of host-synchronised instruments is preserved. If a live monitored note sticks while the transport is already stopped, use **Tools > Kill MIDI**.

## Markers

Use `/` to add or remove a marker at the playhead. Use `,` and `.` to move to previous and next markers or loop braces, including when loop playback is off. Number keys jump to marker slots. With the MIDI editor focused, `,` and `.` also stop at that clip's start and end, and the editor ruler shows the same markers and loop braces as the arranger at those times, with vertical lines that stop at the ruler bottom. Loop-brace tabs sit beside START/END when they share a time. Click a marker or loop-brace tab there to move the playhead to it.

Click a marker tab in the top of the ruler to move the playhead to it. Drag that
tab, or the short line next to it in the same upper ruler lane, to move the
marker. The coloured line that drops through the tracks is only a visual guide.
Dragging a marker moves only the marker and leaves the playhead or rolling
transport alone. Clicking or dragging empty ruler space keeps the normal
immediate playhead seek behaviour.

On any Cut, press **Shift+/** to create a **No Cut** range at the playhead, or convert a point marker already there. The shortcut uses the same range rules as the marker menu: the range ends at the next marker, or eight bars later in the selected Cut's timing when there is no following marker, and cannot overlap another range. You can also right-click a marker and use **Range**: choose **No Cut** for an empty range or **Disable** to return to a normal marker. On Main, items labelled **Cut: _name_** can play that non-Main Cut from its own zero across the marker range; those assignments are disabled inside other Cuts so ranges cannot recursively include Cuts. An assigned range's bar grid and metronome use the source Cut's tempo and time signature; the range begins on a child downbeat and Main begins a new downbeat exactly where the range ends. Assigning a Cut renames the marker to the Cut name, adding a number when needed to keep marker names distinct. Drag the range's right edge to resize it. Point markers can sit inside without changing the range; assigning a range to an interior point truncates the earlier range there. **Populate from Cut** copies the assigned Cut into the range and leaves the marker as No Cut. **Delete Time** and **Insert Time** use the explicit end for ranged markers and the next marker for normal markers.

Use **File > Export > Print Marker Ranges** to export each explicit Cut or No Cut range on the selected Cut in order. Normal markers inside a range do not divide it and never start prints. Unnamed ranged markers use a generated marker label in the output filename. If a range cannot be printed, for example because its file or folder cannot be made or Playback is refused, TayPE names it and the reason in the Print Report and carries on with the next range. Pressing Stop during a Live Print Marker Ranges print keeps the range you stopped and ends the print as **Cancelled**.

Realtime prints never pause the audio engine for disk access. If storage cannot keep up, TayPE keeps the print, and its Print Report says that audio may be missing; use **Offline Render** to guarantee that every rendered block reaches the output file.

## Snap and Transients

Use `S` to toggle timeline snap. Use **Option+S** to switch between absolute and relative snap. **Shift+.** makes the fixed grid finer, **Shift+,** makes it coarser, and **Shift+R** toggles Auto grid.

The grid lines show between your clips while the ruler shows bars and beats; press `R` to switch the ruler. Choose **View > Grid Through Clips**, or press **Shift+G**, to see the grid across your clips too: the lines run through each clip at half strength, beneath its waveform. Disabled clips, and clips in Automation View, are left as they are, because the grid already shows through them. In the MIDI editor, the editor's own grid lines show through its notes too, muted notes included, whatever the ruler shows. Grid Through Clips is off by default, and TayPE remembers your choice.

Use **Tab** to move to the next transient in the selected clips. With no clip selected, Tab searches the selected tracks, and with no track selected it searches every track that is not archived. As in Pro Tools, clip starts and ends are stops too, so Tab after a clip's last transient goes to the clip end. Use **Option+Tab** to move to the previous transient or clip edge. Held notes such as pads, organs and sustained synths do not count as transients while they sound; a new hit or note start does.
