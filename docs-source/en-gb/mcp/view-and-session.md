# View & Session

## View State

### `get_view_state`

Return current view, selected track, focus, archive view, spill, E-Zoom, ruler mode, mixer width, and related UI state.

### `set_view_state`

Change view-related state in one call.

### `set_automation_view`

Enable or disable Automation View and optionally choose the displayed parameter.

Optional parameters:

| Param | Description |
|---|---|
| `enabled` | Whether Automation View is shown. Leaving it out turns Automation View off, so send `true` when you change `display` |
| `display` | `volume`, `pan`, or `width` |

### `set_focus`

Turn Focus on or off. Focus shows the tracks with clips at the playhead, or in the loop when the loop is on, with the buses they play into. It also shows armed and monitored tracks. With `tags`, it shows the tracks that have those tags instead.

Optional parameters:

| Param | Description |
|---|---|
| `enabled` | Whether Focus is on. Leaving it out turns Focus off |
| `tags` | List of tags to show |
| `filter_mode` | `or` shows tracks with any of the tags. `and` shows only tracks with all of them |

### `set_archive_view`

Turn Archive View on or off with `enabled`. When it is on, only the archived tracks and the Master are shown. When it is off, archived tracks are hidden. Leaving out `enabled` turns it off.

### `set_spill`

Narrow the view to the selected bus plus the tracks that output or send to it. While Spill is on, selecting another bus or the master spills that one instead. Selecting a track that is not a bus keeps the last spilled bus.

### `set_e_zoom`

Enable or disable E-Zoom.

### `set_ruler_mode`

Switch ruler display.

### `select_track`

Select a track by ID. While Spill is on, selecting a bus or the master spills that one instead.

### `select_clip`

Select a clip by ID. Its track is selected too.

### `tab_to_transient`

Move the transport to the next or previous transient, or clip start or end, whichever comes first. TayPE searches the selected clips; with no clip selected, the clips on the selected tracks; with no track selected, the clips on every track that is not archived.

Optional parameters:

| Param | Description |
|---|---|
| `direction` | `next` or `previous` |

## Automation Data

### `list_automation_targets`

List the mixer and plug-in automation targets currently available on a track.
Use the returned `target` object unchanged with the automation data tools.
Mixer targets report native control ranges; plug-in targets use normalised
0..1 values. Pass `include_unavailable: true` to include registered mixer
controls that do not exist in the track's current module or mode state.

Plug-in automation calls need the insert's live parameter catalogue to be
ready, so that the parameter ID can be verified. Until it is, they fail without
reading or changing the reel.

### `get_automation_points`

Get automation points for one structured target in the selected cut.
It also works during recording and take finalisation.

### `set_automation_points`

Replace automation points for one structured target in the selected cut. Points
must be sorted by time. A point may include optional `stop_after: true`; that
point ends a mixer or plug-in automated section and returns the parameter to its
stored static value until another point begins a new section.

### `clear_automation`

Remove all automation points for one structured target in the selected cut.

### `set_automation_enabled`

Switch one target's automation lane on or off for the whole reel. A powered-off lane keeps its points, but playback bypasses them and the stored mix value applies. Takes an additional boolean `enabled` parameter, and `get_automation_points` reports the current state in its `enabled` field.

`set_automation_points`, `clear_automation`, and `set_automation_enabled` are
all refused while audio or automation recording is active, while recording is
stopping or finalising, and while a take that failed to finalise is waiting to
be recovered or discarded. They work during ordinary playback, and you can group
them inside an MCP transaction when nothing is recording.

Automation data tools use:

| Param | Description |
|---|---|
| `track_id` | Target track |
| `target` | Structured target returned by `list_automation_targets` |

A mixer target contains `kind: "mixer"`, `parameter_id`, and `object_id` when
the control belongs to a send destination or insert instance. A plug-in target
contains `kind: "plugin"`, `parameter_id`, `plugin_instance_id`, and
`plugin_uid`. Slot numbers only say where an insert
sits; they do not identify an automation target.

Mixer point values use native mixer units. For example, `send.level` accepts
and returns 0..2; higher values clamp to 2. Plug-in point values use the
host-normalised 0..1 range.

## Undo / Redo

### `undo` / `redo` / `get_undo_state`

Move through undo history and inspect whether undo/redo is available. Like other edits, `undo` and `redo` are refused while `get_reel_info` reports `graph_busy: true`, for example while an unarchived track's plug-ins load.

## Theme

### `set_theme` / `get_theme`

Change or inspect theme and contrast state.

## Session

### `status`

Return a high-level app and session status.

### `callsign_get` / `callsign_set`

Read or set the studio callsign used by assistant workflows. Default is `tape`. At session start, call `callsign_get`. When the user prefixes a request with that word, treat the rest as a direct command.
