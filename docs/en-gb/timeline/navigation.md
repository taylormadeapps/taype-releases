# Navigation

## Scrolling

Use the wheel, trackpad, scrollbars, or focused arrow keys to move around the reel. The selected track remains the anchor for vertical zoom and visibility.

## Zooming

Use `=` and `-` for horizontal zoom, **Option+-** to reset, **Cmd+wheel** for mouse zoom, and **Option+wheel** for vertical zoom. Hold **Cmd+Option** while scrolling to zoom both axes together. Horizontal zoom centres on the tape head by default, while vertical zoom centres on the selected track. Enable **Preferences > General > Zoom at mouse position** to anchor Cmd+wheel, Option+wheel, Cmd+Option+wheel, and pinch zoom beneath the pointer instead; it does not affect keyboard or right-drag zoom.

The MIDI editor follows the same preference for horizontal Cmd+wheel and pinch
zoom in its piano roll, keyboard rail, timeline header, and control lane.
The roll, header, and control lane zoom around the time beneath the pointer, even
after you scroll sideways. The keyboard rail has no timeline position of its own,
so it zooms from the left edge of the visible roll. Option+wheel pitch zoom in
the editor follows the pointer anyway, and the preference does not affect
right-drag or keyboard zoom.

Zoom Link is on by default, so the MIDI editor and the arranger share one
horizontal scale. Turn it off to give the editor its own scale, which TayPE
remembers; zooming one then leaves the other alone. Turn it back on and the
editor takes the arranger's scale, without losing the saved MIDI one. While the
editor is open, the keys for horizontal zoom in, out, reset and maximum work on
the editor. With Zoom Link off, they do not change the arranger.
**Cmd+Option+wheel** zooms time and pitch-row height together across the piano
roll, keyboard rail, pinned timeline header, and control lane.

## E-Zoom

E-Zoom is the quick way to enlarge the working track area without changing the whole app scale. Select a clip and press `E`: the clip fills the width of the arranger and its track fills the height. Press `E` again to return to the previous view. With no clip selected, `E` does nothing in the arranger. E-Zoom is useful for clip edits and comping.

With the MIDI editor open, `E` fits that whole MIDI clip across the piano roll.
Press `E` again to restore the previous horizontal zoom and scroll position.
With Zoom Link on this uses the shared arranger scale. With it off, only the MIDI
editor changes, and E-Zoom does not overwrite the zoom TayPE remembers for it.

## Seeking

Click the ruler to seek. Right-click in the timeline to move the playhead there,
even over a clip. Option-click on a clip does not move the playhead: it disables
or enables the clip.
With absolute Snap enabled, the playhead always lands on the nearest grid line
currently drawn. Clicking a drawn line selects that line even when a clip edge
is very close; away from a line, a nearby clip edge or marker wins only when it
is closer than the grid. When you zoom out and a fixed grid draws fewer lines, the
playhead uses the lines you can see, not the hidden subdivisions. Clip and
note drags keep their magnetic snap. During playback, repeated left/right
steps count from a fixed point on the ruler, so the playhead moves predictably.

With Loop enabled, starting playback at or beyond the right loop brace starts
from the left brace. Starting inside the loop keeps the current playhead position.

## Stopping MIDI cleanly

Stopping or pausing releases notes owned by the MIDI editor preview and cancels notes still scheduled for External MIDI Out. It does not send All Notes Off to hosted instruments. Starting playback does not either, so instruments that sync to the host keep their first beat. If a live monitored note sticks while the transport is already stopped, use **Tools > Kill MIDI**.

## Markers

Use `/` to add or remove a marker at the playhead. Use `,` and `.` to move to previous and next markers or loop braces, including when loop playback is off. Number keys jump to marker slots. With the MIDI editor focused, `,` and `.` also stop at that clip's start and end, and the editor ruler shows the same markers and loop braces as the arranger at those times, with vertical lines that stop at the ruler bottom. Loop-brace tabs sit beside START/END when they share a time. Click a marker or loop-brace tab there to move the playhead to it.

Click a marker tab in the top of the ruler to move the playhead to it. Drag that
tab, or the short line next to it in the same upper ruler lane, to move the
marker. The coloured line that drops through the tracks is only a visual guide.
Dragging a marker moves only the marker and leaves the playhead or rolling
transport alone. Clicking or dragging empty ruler space still moves the playhead
at once.

Right-click a marker tab and choose **Rename Marker**, **Delete Marker** or
**Marker Colour** to change that marker.

Right-click an empty part of the upper half of the ruler for three more commands:

* **Add Marker at Playhead** adds a marker.
* **Set 0 at Playhead** makes the playhead position the zero point of the
  selected Cut.
* **Reset 0 to Start** puts the zero point back at the start of the timeline.

Stop playback or recording before you use the two zero commands.

On any Cut, press **Shift+/** to create a **No Cut** range at the playhead, or convert a point marker already there. The shortcut uses the same range rules as the marker menu: the range ends at the next marker, or eight bars later in the selected Cut's timing when there is no following marker, and cannot overlap another range. You can also right-click a marker and use **Range**: choose **No Cut** for an empty range or **Disable** to return to a normal marker.

On Main, choose **Cut: _name_** in the same menu to play another Cut from its own zero across the marker range. These items are disabled inside other Cuts, so a Cut in a range cannot contain ranges that play more Cuts. The range's bar grid and metronome use the assigned Cut's tempo and time signature. The range begins on a downbeat of that Cut, and Main begins a new downbeat exactly where the range ends. Assigning a Cut renames the marker to the Cut name, adding a number when needed to keep marker names distinct.

Drag the range's right edge to resize it. Point markers can sit inside without changing the range. If you give one of them a range of its own, the earlier range ends there. **Populate from Cut** copies the assigned Cut into the range and leaves the marker as No Cut. **Delete Time** and **Insert Time** use the range's own end for ranged markers and the next marker for normal markers.

Use **File > Export > Print Marker Ranges** to export each explicit Cut or No Cut range on the selected Cut in order. Normal markers inside a range do not divide it and never start prints. Unnamed ranged markers use a generated marker label in the output filename. If a range cannot be printed, for example because its file or folder cannot be made or Playback is refused, TayPE names it and the reason in the saved Print Report and carries on with the next range. Pressing Stop during a Live Print Marker Ranges print keeps the range you stopped and ends the print as **Cancelled**.

A realtime print does not wait for your storage. If the storage cannot keep up, TayPE keeps the print, and its Print Report says that audio may be missing. If that happens, print again with **Render Mode** set to **Offline** in the export window. An Offline print waits for the storage to catch up.

## Snap and Transients

Use `S` to toggle timeline snap. Use **Option+S** to switch between absolute and relative snap. **Shift+.** makes the fixed grid finer, **Shift+,** makes it coarser, and **Shift+R** toggles Auto grid.

The grid lines show between your clips while the ruler shows bars and beats; press `R` to switch the ruler.

Use **Tab** to move to the next transient in the selected clips. With no clip selected, Tab searches the selected tracks, and with no track selected it searches every track that is not archived. As in Pro Tools, clip starts and ends are stops too, so Tab after a clip's last transient goes to the clip end. Use **Option+Tab** to move to the previous transient or clip edge. Held notes such as pads, organs and sustained synths do not count as transients while they sound; a new hit or note start does.
