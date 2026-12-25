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

Render the current mix to an audio file. Call it with `enabled: false` to stop
the print. That call answers once the print's files are closed and playback has
stopped. A failed print is reported as an error. So is one stopped before any
audio reached its file, and that file is deleted. Otherwise the call returns
`stopped_plugins_passed_through`: one `{track, plugin}` entry for each plug-in
stopped until reload whose input the print passed through in its place, or an
empty list. By then the print's report is saved beside its file, as for a print
from the menu, even when the print failed. Finder shows what it wrote, but no
window opens in TayPE. If the report could not be saved, the answer's
`warning` says so. If you quit TayPE during an MCP print, the print ends as
cancelled, and its report says so.

If the print cannot start, the answer is an error, in English, saying why: the
print folder could not be created, Playback could not start, or the print pass
could not start. Nothing is printed, and the Session Log gives the reason.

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
