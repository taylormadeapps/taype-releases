# Clips

### `import_stems_folder`

Pass an absolute folder `path` to import its audio files as new tracks above
Master. TayPE names each track after the file and starts all clips at the
playhead, or at `time` in seconds if you supply it. The result gives the
new track and clip IDs and reports any files it could not read. Stop the
transport first. One Undo removes the batch.

### `add_clip`

Place an audio file on a track. For MIDI, use `create_midi_clip` or `import_midi_file`.

For all three tools: if the engine refuses the new clip, it is not added and the error says why. Inside a `tx_begin` batch, the batch keeps whatever the failed call left, so call `tx_abort` to roll the batch back.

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

Move, time-stretch, repitch, slip or disable a clip, adjust its gain, or update its fades. It cannot trim or rename a clip. Stop the transport first.
`slip_offset` slips the waveform inside the clip without moving the clip's edges. `clip_start` is still the trim point in the source.

Required parameters:

| Param | Description |
|---|---|
| `id` | Clip ID |

Optional parameters. Send at least one:

| Param | Description |
|---|---|
| `time` | New start in seconds |
| `duration` | New length in seconds. This time-stretches the audio to fit; it does not trim the clip |
| `pitch_semitones` / `pitch_cents` | Pitch shift in whole semitones and whole cents |
| `track_id` | Track to move the clip to. This also needs an open `tx_begin` transaction |
| `disabled` | `true` stops the clip playing without deleting it |
| `slip_offset` | Waveform slip in seconds, forwards or backwards |
| `gain_db` | Clip gain in dB |
| `fade_in` / `fade_out` | Fade lengths in seconds |
| `fade_in_curve` / `fade_out_curve` | Fade shapes from `-1` (exponential) through `0` (linear) to `1` (logarithmic) |

A new `duration` or pitch has to be rendered first. If the same call also changes the start, track, `disabled`, gain, fades or slip, all the changes are applied together after the render succeeds. `set_clip` replies before then, with `derived_pending` set to `true`. Call `get_clips` until it is `false`, then check the clip's values. If the render fails, none of the changes are made and TayPE shows a warning.

### `remove_clip`

Remove a clip from the reel by its `id`. Stop the transport and open a transaction with `tx_begin` first.

### `rerender_midi_clip`

Render a MIDI clip again through its track's instrument. A VSTi track renders
offline. A MIDI Out track captures its selected Audio Return in real time; with
Audio Return set to None, it passes the current clip audio through offline and
sends no MIDI to hardware.

A clip on an archived track is refused with "Please unarchive to edit MIDI.", and so are `commit_midi_draft` and `restore_original_midi_clip` on one: an archived track runs no instrument and plays no synth.

After you commit MIDI with
`keep_unrendered`, or change the instrument, stop the transport and call
`rerender_midi_clip` with the clip's `id` to render it again.

### `get_midi_draft`

Read the clip's current MIDI draft. If the clip has none, TayPE starts one from the committed MIDI. This does not open the editor window.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | MIDI-origin clip ID |

Returns draft revision, dirty flag, committed and original MIDI paths, advisory `committed_base_changed` state, clip window, and an `events` array (`note_on`, `note_off`, `muted_note`, `cc`, `pitch_bend`, `channel_pressure`, `poly_pressure`, `program_change`, or `raw`).

`view_only: true` means the clip is on an archived track, or on a take of an archived comping bus. You can read and discard its draft, and the MIDI editor opens to look at it, but `replace_midi_draft`, `quantise_midi_draft`, `undo_midi_draft`, `redo_midi_draft` and `commit_midi_draft` are refused with "Please unarchive to edit MIDI." until the track is unarchived.

### `replace_midi_draft`

Replace the whole draft with a complete set of events. This is one undo step in the draft, not in the reel's Undo. It does not write a MIDI file, change the clip's MIDI paths, or rerender.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | MIDI-origin clip ID |
| `expected_revision` | Must match `draft_revision` from `get_midi_draft` |
| `events` | Complete replacement document |

If the draft revision is out of date, the call is refused and nothing changes. If the clip's committed MIDI path has changed, `committed_base_changed` says so, but you can still edit and commit the draft.

### `quantise_midi_draft`

Set or run the same quantiser the MIDI editor uses. It works on the whole draft, or on a time, channel, or pitch filter you give it, never on what is selected in the editor. Running it needs `expected_revision`.

### `undo_midi_draft` / `redo_midi_draft`

Undo or redo a change to the draft. This is separate from the reel's Undo.

Required parameters:

| Param | Description |
|---|---|
| `expected_revision` | Must match `draft_revision` from `get_midi_draft` |

### `commit_midi_draft`

Save the draft to the clip. `keep_unrendered` saves the new MIDI and leaves the audio as it is. `render_now` saves the MIDI, then rerenders; stop the transport first. The original MIDI is never overwritten.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | MIDI-origin clip ID |
| `expected_revision` | Must match `draft_revision` from `get_midi_draft` |
| `action` | `keep_unrendered` or `render_now` |

### `discard_midi_draft`

Throw away the draft without changing the clip's MIDI or audio.

Required parameters:

| Param | Description |
|---|---|
| `expected_revision` | Must match `draft_revision` from `get_midi_draft` |

### `midi_editor`

`get`, `open`, or `close` the MIDI editor window. You do not need to open it to read, replace, or quantise a draft. If the draft has uncommitted edits, closing is refused until you choose Render Now, Keep Unrendered, or Discard Edits. If a render replaces the committed MIDI, a draft with no edits updates to match. A draft with edits opens unchanged and shows a warning. You can still edit it, and what you choose when you close decides whether to keep the new MIDI without rerendering or render it now.

### `restore_original_midi_clip`

Restore the clip's original MIDI. Stop the transport first. You can undo it with the reel's Undo, and it does not overwrite the original MIDI file.

### `get_clip_audio`

Report the audio file the engine will play for a clip, before inserts, fader, buses, and master. It is read-only, and does not return the samples themselves.

Do not rely on the paths from `get_clips` for this: a file that is still rendering can look present while the engine is not playing it. This tool reports `asset_state` and `in_engine_graph` from the same rule the engine uses.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | Clip ID |

### `get_clips`

List clips and their timing, track, media, and state.
Clip objects include `clip_start` and `slip_offset`; the audible source start is `clip_start + slip_offset`.

### `select_clip`

Select a clip by ID. Selecting a clip also selects its owning track.

Required parameters:

| Param | Description |
|---|---|
| `clip_id` | Clip ID |

## ARA2

ARA2 providers open from clips. Choose the global
provider from TayPE's **ARA2** menu; Melodyne is the default until you choose
another. ARA-only plug-ins are not normal inserts; dual-mode ARA2 effects can
still load as ordinary non-ARA inserts. These tools are available only if the
build of TayPE you are running includes ARA2.

### `ara2_transfer`

Transfer a clip's current audible audio to the selected provider. Playback may continue; recording must be stopped.

### `ara2_commit`

Render the provider's edits and make the result the audio the clip plays. Playback may continue; recording must be stopped.

### `ara2_revert`

Restore the clip's original audio, rendering its stretch or pitch again if needed. Playback may continue; recording must be stopped.

### `ara2_status`

Return the current ARA2 state for a clip: `none`, `editing`, or `melodyned`.

ARA tools use:

| Param | Description |
|---|---|
| `clip_id` | Clip ID |
