# Reel Management

### `save_reel`

Save the current state of the reel to disk now. This does not make a checkpoint you can go back to. Use `create_checkpoint` for that.

Optional parameters:

| Param | Description |
|---|---|
| `name` | With a new name, TayPE duplicates the reel and switches to the copy. If no reel is open, `name` is required and TayPE creates a new reel |

TayPE refuses every form of `save_reel` while audio or automation recording is
active, while recording is stopping or finalising, and while a take that failed
to finalise is waiting to be recovered or discarded. Stop or resolve the take
first. You can still save during ordinary playback.

### `open_reel`

Open a reel by `name`. Stop the transport first. TayPE looks through your recent reels, then the Reels folder.

If the reel needs upgrading, it does not open and the reply says `schema_migration_required`. Call `migrate_reel` with the same `name`, then call `open_reel` again.

### `import_aaf` / `export_aaf`

On macOS, `import_aaf` takes an absolute AAF `path` and an absolute reel
`destination`. It creates and opens a new reel with the imported audio
on Main. Stop the transport before importing.

`export_aaf` takes an absolute `destination` and writes the open reel's
Main timeline to an AAF with embedded audio, whichever Cut is selected.
Both tools require a new destination and return the resulting path and any
interchange warnings.

### `list_reels`

List the reels in the Reels folder.

### `get_reel_info`

Read metadata, status, and version information for the current reel.

### `close_reel`

Close the current reel safely. Stop the transport first.

### `duplicate_reel`

Duplicate the current reel under a new `name` and switch to the copy. Stop the transport first.

### `rename_reel`

Rename the current reel to `name`. Stop the transport first.

## Checkpoints

### `create_checkpoint`

Create a checkpoint of the current reel, with an optional `name`. Stop the transport first.

### `list_checkpoints`

List checkpoints for the reel.

### `list_reel_history`

List detailed history entries. Set `include_timed_saves` to `true` to include timed saves.

### `revert_to_checkpoint`

Restore a checkpoint. Send its `id` or `name`. Stop the transport first.

### `restore_reel_history`

Restore a history entry. Send its `revision`, as `list_reel_history` gives it. Stop the transport first.

### `delete_checkpoint`

Delete a checkpoint. Send its `id` or `name`. Stop the transport first.

## Pack and Thin

### `pack_reel` / `unpack_reel`

Pack the current reel for transfer, or unpack a packed reel and open it. Stop the transport first.

`pack_reel` optional parameters:

| Param | Description |
|---|---|
| `destination` | Absolute path for the packed file. The default is beside the reel. A file that already exists is never replaced |
| `thin` | `true` packs only the media the reel uses now, without its history |

`unpack_reel` parameters:

| Param | Description |
|---|---|
| `path` | Required. Absolute path to the packed reel |
| `destination` | Optional. Absolute path for the unpacked reel |

### `preview_thin_reel` / `thin_reel`

`preview_thin_reel` lists the media that would be kept and the media that would be left out.

`thin_reel` makes a smaller copy of the current reel and opens it. The copy has only the media the reel uses now, and none of its history. The original reel stays as it was. Stop the transport first. `destination` is optional and sets an absolute path for the copy.

### `reveal_reel`

Show the reel in Finder.

## Compatibility and Upgrades

### `find_last_compatible_checkpoint`

Find the most recent checkpoint in the current reel that this TayPE build can open safely.

### `branch_from_last_compatible`

Branch the current reel from its last compatible checkpoint. Use this when the reel needs a newer TayPE than the one you are running and you want a branch you can work on safely.

Optional parameters:

| Param | Description |
|---|---|
| `branch_name` | Advisory branch name. TayPE derives the final branch name from the checkpoint label. |

### `migrate_reel`

Migrate a reel bundle to the current reel schema. TayPE creates a pre-upgrade checkpoint and upgrades the reel as one history operation. Stop the transport first. If the reel is open, TayPE closes it. Call `open_reel` afterwards to open the upgraded reel.

Required parameters:

| Param | Description |
|---|---|
| `name` | Reel bundle name |
