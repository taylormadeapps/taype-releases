# Clips

### `add_clip`

Place an audio file on a track. For MIDI, use `create_midi_clip` or `import_midi_file`.

For all three tools: if the engine refuses the new clip, it is not added and the error says why. Inside a `tx_begin` batch the whole batch is rolled back and closed, so there is nothing left to `tx_abort`.

If the reel holds plug-ins that have not loaded yet, for example after an unarchive in TayPE that the audio engine could not take, `add_clip` loads them and replies only once they have loaded, with the MCP lock shown meanwhile.

### `create_midi_clip`

Create an empty MIDI clip on an instrument or External MIDI Out track, or on a comp bus that hosts one, the same as double-clicking empty space on that track. A plain bus is refused, as it is in the timeline.

| Param | Description |
|---|---|
| `track_id` | Instrument or External MIDI Out track, or a comp bus hosting one |
| `time` | Optional. Start in seconds (default 0) |
| `duration` | Optional. Length in seconds. Default: one bar at the current Cut's tempo and time signature |

The clip is refused if it would overlap a clip already on that track. Clips that only touch at an edge are fine, and an edge that overlaps a neighbouring clip by less than 1 ms is moved onto that clip's edge, so the neighbour is left unchanged. On a comp take, the new clip wins its range in the comp like any new take. Fill it with `get_midi_draft`, `replace_midi_draft` and `commit_midi_draft`. Stop the transport first; one Undo removes it.

### `import_midi_file`

Import a standard MIDI file onto an instrument or External MIDI Out track, the same as dropping a `.mid` on the timeline. Like a drop, clips already under it on that track are removed, split or crossfaded.

| Param | Description |
|---|---|
| `track_id` | Instrument or External MIDI Out track |
| `path` | Absolute path to the MIDI file. Symbolic links are refused |
| `time` | Optional. Start in seconds (default 0) |

The clip takes the file's name and length, and the file becomes the clip's original MIDI. On an instrument track the import is refused while a clip render is still running, as a drop or the Import MIDI menu is; wait for it to finish. On a track with an Audio Return the import is refused while another Audio Return capture is running. Stop the transport first.

On an instrument track the MIDI is rendered through the instrument before the call returns, which can take a while for a long file, and one Undo removes the clip. On an External MIDI Out track with an Audio Return, the audio is captured afterwards as its own Undo step, and Undo is unavailable until the capture finishes.

### `set_clip`

Move, trim, slip, rename, disable, adjust gain, or update fades for a clip.
Use `slip_offset` for signed waveform slip inside the fixed clip window; `clip_start` remains the trim/source anchor.

### `remove_clip`

Remove a clip from the reel.

### `rerender_midi_clip`

A clip on an archived track is refused with "Please unarchive to edit MIDI.", and so are `commit_midi_draft` and `restore_original_midi_clip` on one: an archived track runs no instrument and plays no synth.

Render a MIDI clip through its source instrument path. VSTi owners render
offline. A MIDI Out owner captures its selected Audio Return in real time; with
Audio Return set to None, it passes the current clip audio through offline and
sends no MIDI to hardware.

When the render lands, the clip's `midi_render_out_of_date` clears, unless its
MIDI or instrument changed while it rendered.

### `get_midi_draft`

Read the current clip-scoped MIDI draft. If none is active for this clip, initialise it from committed MIDI. Does not open the editor window.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | MIDI-origin clip ID |

Returns draft revision, dirty flag, committed and original MIDI paths, advisory `committed_base_changed` state, clip window, and an `events` array (`note_on`, `note_off`, `muted_note`, `cc`, `pitch_bend`, `channel_pressure`, `poly_pressure`, `program_change`, or `raw`).

`view_only: true` means the clip is on an archived track, or on a take of an archived comping bus. You can read and discard its draft, and the MIDI editor opens to look at it, but `replace_midi_draft`, `quantise_midi_draft`, `undo_midi_draft`, `redo_midi_draft` and `commit_midi_draft` are refused with "Please unarchive to edit MIDI." until the track is unarchived.

### `replace_midi_draft`

Replace the in-memory draft with a complete event document. One editor-local undo step. Does not write a MIDI file, change clip MIDI paths, rerender, or enter Reel undo.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | MIDI-origin clip ID |
| `expected_revision` | Must match `draft_revision` from `get_midi_draft` |
| `events` | Complete replacement document |

A stale draft revision refuses with no partial change. A changed committed MIDI path is reported by `committed_base_changed`, but remains editable and committable.

### `quantise_midi_draft`

Set or invoke the same quantiser the MIDI editor uses. Headless scope is the whole draft or an explicit time/channel/pitch filter, never an invisible UI selection.

### `undo_midi_draft` / `redo_midi_draft`

Local draft undo and redo. Not Reel undo.

### `commit_midi_draft`

Write the draft into clip truth. `keep_unrendered` writes a fresh current MIDI revision without replacing audio. `render_now` writes MIDI then rerenders. Original MIDI is never overwritten.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | MIDI-origin clip ID |
| `action` | `keep_unrendered` or `render_now` |

### `discard_midi_draft`

Destroy the ephemeral draft without changing clip MIDI or audio.

### `midi_editor`

`get`, `open`, or `close` the MIDI editor window. Opening is never required for draft read, replace, or quantise. Closing a dirty draft is refused until you choose Render Now, Keep Unrendered, or Discard Edits. After an asynchronous render replaces committed MIDI, a clean draft follows it automatically. A dirty stale draft still opens unchanged and shows an advisory warning; it remains editable, and your close choice decides whether to keep the new MIDI without rerendering or render it now.

### `restore_original_midi_clip`

Restore original MIDI. Stop-to-edit. Undoable at the Reel. Does not overwrite original bytes.

### `get_clip_audio`

Read-only observation of the audio file the engine will play for a clip, before inserts, fader, buses, and master. It does not encode samples into JSON or overwrite media.

`get_clips` path fields are not a substitute: a pending derived path can look present while the engine is not playing it. This tool reports `asset_state` and `in_engine_graph` from the same rule the engine uses.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | Clip ID |

### `get_clips`

List clips and their timing, track, media, and state.
Clip objects include `clip_start` and `slip_offset`; the audible source start is `clip_start + slip_offset`.

`midi_render_out_of_date` is `true` when a rendered MIDI clip's audio no longer
matches its MIDI or its instrument: the red plate behind the clip's note symbol
on the timeline. It is `false` for audio clips, for clips with no recorded
render, for clips whose track can no longer render MIDI, and while a render is
pending. A clip on an archived track can read `true`, but `rerender_midi_clip`
refuses it until you unarchive it. Every tool that returns a clip in this form
includes the field; the clips in `get_project` don't. To render only the
out-of-date clips again, pick the clips with this field set and call
`rerender_midi_clip` for each.

It is also `true` for a MIDI file you imported in TayPE onto an External MIDI
Out track with an Audio Return that the audio engine could not take yet: TayPE
keeps the clip and records your synth by itself after your next edit, while
the reel stays open and no checkpoint or history entry is restored. After you
reopen the reel or restore one, or if TayPE could not record it, the clip
stays out of date until you call `rerender_midi_clip`. `import_midi_file`
over MCP is still undone in that case. An import onto such a track whose synth
recording fails, from TayPE or over MCP, also stays out of date until you call
`rerender_midi_clip`.

### `select_clip`

Select a clip by ID. Selecting a clip also selects its owning track.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | Clip ID |

## ARA2

ARA2 providers open from clips. Choose the global
provider from TayPE's **ARA2** menu; Melodyne is the default only when no other
choice has been stored. ARA-only plug-ins are not normal inserts; dual-mode
ARA2 effects can still load as ordinary non-ARA inserts. These tools are available when the ARA2 lane is present
in the running build.

### `ara2_transfer`

Transfer a clip's current audible audio to the selected provider. Playback may continue; recording must be stopped.

### `ara2_commit`

Render the provider's processed output and make it the clip's committed playback source. Playback may continue; recording must be stopped.

### `ara2_revert`

Restore the clip's original audio layer, rebuilding stretch/pitch-only audio when required. Playback may continue; recording must be stopped.

### `ara2_status`

Return the current ARA2 state for a clip: `none`, `editing`, or `melodyned`.

ARA tools use:

| Param | Description |
|---|---|
| `clip_id` | Clip ID |
