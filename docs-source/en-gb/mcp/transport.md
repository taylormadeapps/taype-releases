# Transport

Transport tools control playback, printing, seeking, tempo, metronome, and cut zero.

### `play`

Start playback.

### `stop`

Stop playback. While recording, `stop` is refused and the recording carries on. Use `record_stop` to end the take. While an Offline print is running, stop cancels it as the Stop button does: the print keeps what it wrote and its report reads Cancelled.

### `get_state`

Return whether TayPE is playing, recording or printing, with the position,
record modes, loop, selected cut's zero point, latency compensation, and SSL 360
information. Use `status` for the reel, tempo, time signature and markers, and
`get_view_state` for the selection.

`content_extent_seconds` is where known content or explicit timeline anchors
end. It is not a transport limit and may be less than `position`.
`unbounded_timeline` is always true. `duration` is a compatibility alias of
`content_extent_seconds`. Tape Length affects only the mixer reel graphic.

### `print_mix`

Print the current reel to audio files. Call it with `enabled: true` to start.

- `range`: `mix` prints the whole mix and is the default. `loop` prints the
  loop. `marker_ranges` prints one file for each marker range.
- `render_mode`: `live` plays the reel in real time and is the default.
  `offline` renders it without playback.
- `format`: a list of `wav`, `flac`, `aac` and `mp3`. The default is `wav`.
- `destination`: an existing folder to print into, for this print only.

The answer comes back as soon as the print starts. The print ends by itself:
call `get_state` until `printing` is `false`, then call `print_mix` with
`enabled: false` to read the result. It gives the `status` (`completed`,
`completed_with_issues` or `cancelled`), the finished `files` and the print's
`report`. It also returns `stopped_plugins_passed_through`: one
`{track, plugin}` entry for each plug-in stopped until reload whose input the
print passed through in its place, or an empty list. A failed print is reported
as an error that names its report. If the report could not be saved, the
answer's `warning` says so.

Call `enabled: false` during a print to stop it. The call answers once the
print has ended. A live mix or loop keeps what it printed up to that point. An
offline print, or marker ranges, is cancelled and keeps the files it finished.
A live mix or loop stopped before any audio reached its file is reported as an
error, and that file is deleted.

`print_mix` does not stop an offline print you started from the File menu. The
call is refused and the print goes on. Use `stop` to cancel it.

Finder shows what the print wrote, but no window opens in TayPE, and the folder
chosen in the export window stays as it was. If you quit TayPE during an MCP
print, the print ends as cancelled, and its report says so.

If the print cannot start, the answer is an error saying why. Nothing is
printed, and the last print's result can still be read. If marker ranges start
but none can be printed, `enabled: false` gives the error. An offline print
cannot send audio to outboard gear, so it is refused while a Hardware Insert is
on: print live, or turn the insert off. Stems, JD's Law and Seldon's Law are
printed from the File menu.

### `seek`

Move the playhead to any non-negative timeline position, including beyond
known content and the Tape Mode graphic length.

### `set_cut_zero` / `reset_cut_zero`

Set or clear the selected cut's zero point.

### `set_transport`

Set the tempo, time signature, or loop. Stop the transport first. For the count-in, use `set_metronome`. For the ruler, use `set_ruler_mode`.

Optional parameters:

| Param | Description |
|---|---|
| `tempo` | Tempo in BPM. With varispeed on, this changes the playback speed and leaves the cut's own tempo as it is |
| `numerator` / `denominator` | Time signature |
| `loop_enabled` | Whether the loop is on |
| `loop_start_seconds` / `loop_end_seconds` | Loop range in seconds. It must be at least 0.5 seconds long |

### `set_metronome`

Turn the metronome on or off, or set the count-in.

Optional parameters. Send at least one:

| Param | Description |
|---|---|
| `enabled` | Whether the metronome is on |
| `pre_roll_bars` | Count-in length in bars: `0`, `1`, `2` or `4` |

## Varispeed

### `set_varispeed`

Set the playback speed, or turn varispeed on or off. Pitch is preserved. Recording is allowed under varispeed, but changing varispeed is blocked while a take is running.

Optional parameters. Send at least one:

| Param | Description |
|---|---|
| `multiplier` | Playback speed multiplier, `0.5` to `2.0` |
| `enabled` | Whether varispeed is on. `false` plays at normal speed but keeps the chosen multiplier |

If you send only `multiplier`, `1.0` turns varispeed off and any other value turns it on.

### `get_varispeed`

Return the current multiplier and effective tempo.

## Performance and Diagnostics

Deadline-miss totals reset on each new Play, including resume from Pause, and
remain available after Stop. Startup misses are included in both the DSP monitor
and `get_performance`; pressing Play again while already playing does not reset
them. Plug-in processing peaks cover the same period.

### `get_performance`

Return performance figures: DSP load, render timing, missed deadlines, latency,
track and plug-in counts, and optional per-track rows. When the Listen Bus is
on, its latency is included and it has its own row.

Optional parameters:

| Param | Description |
|---|---|
| `include_track_rows` | Include raw per-track performance rows |

### `set_detailed_performance_telemetry`

Enable or disable detailed performance telemetry for a measured diagnostic window.

Required parameters:

| Param | Description |
|---|---|
| `enabled` | Whether detailed telemetry collection is enabled |

Optional parameters:

| Param | Description |
|---|---|
| `reset` | Clear existing detailed telemetry while changing state |

### `get_thread_scheduling`

Capture thread scheduling snapshots for the TayPE process and, optionally, the connected sandbox.

Optional parameters:

| Param | Description |
|---|---|
| `include_sandbox` | Include the connected sandbox process where available |
| `sample_duration_ms` | Sample briefly and return rolled-up thread CPU/lifetime data. Hard maximum 1000. Values outside 0–1000 are refused |
