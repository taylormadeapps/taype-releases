# Cuts

Cuts are named timeline sections within a reel.

### `get_project`

Return the full project model for the current reel, including the selected cut, tracks, transport state, cuts, and clip arrangement data.

### `list_cuts`

List the names of the cuts in the current reel, and which one is selected.

### `select_cut`

Select a cut by `name`. Stop the transport first.

### `add_cut`

Create a new cut. Stop the transport first.

### `duplicate_cut`

Duplicate the selected cut. Stop the transport first. Referenced-Cut marker
ranges keep their span but become No Cut ranges in the non-Main duplicate.

### `rename_cut`

Rename a cut. Stop the transport first. The Main cut cannot be renamed.

Required parameters:

| Param | Description |
|---|---|
| `name` | Current cut name |
| `new_name` | New name. No other cut may already use it |

### `delete_cut`

Delete a cut by `name`. Stop the transport and open a transaction with `tx_begin` first. The Main cut cannot be deleted.

## Markers

Markers are cut-local.

### `add_marker`

Add a marker at the current playhead or at a supplied position. This is allowed during playback and recording.

Optional parameters:

| Param | Description |
|---|---|
| `position` | Marker position in seconds |
| `name` | Marker name |
| `color` | Marker colour value |

### `set_marker`

Update a marker's position, name, colour or No Cut range, or its Cut assignment on Main. This is allowed during playback but not while recording.

Required parameters:

| Param | Description |
|---|---|
| `id` | Marker ID |

Optional parameters:

| Param | Description |
|---|---|
| `position` | New marker position |
| `name` | New marker name |
| `color` | New marker colour value |
| `cut_region` | `disable`, `no_cut`, or `cut` |
| `assigned_cut_id` | Non-Main Cut ID for a Cut assignment |
| `range_end_seconds` | Explicit ranged-marker end in seconds |

### `set_marker_cut_assignment`

Set a marker to `disable` or `no_cut` on any Cut, or assign a non-Main Cut while Main is selected. Assigning a Cut renames the marker to the Cut name, adding a number when needed to avoid duplicating an existing marker name. `range_end_seconds` can resize the explicit range on any Cut; it clamps at the next ranged marker but may pass ordinary point markers.

### `populate_marker_from_cut`

Copy the assigned Cut into the marker range, overwriting clips in that range and changing the marker to No Cut.

### `delete_marker_time` / `insert_marker_time`

Delete or insert time over the marker range. Delete removes the start marker and shifts later material back; insert keeps the start marker fixed and shifts later material forward.

### `remove_marker`

Remove a marker from the selected cut. This is allowed during playback but not while recording.

### `goto_previous_marker` / `goto_next_marker`

Seek to the previous or next marker in the selected cut. Marker navigation is blocked while recording.

### `goto_marker`

Seek to a marker by its 1-based marker index.

Required parameters:

| Param | Description |
|---|---|
| `index` | Marker number |
