# Recording

### `get_record_mode` / `set_record_mode`

Read or change the active record-stop behaviour. `set_record_mode` takes `record_mode`: `return`, `punch`, or `do_over`. Any other value is treated as `return`, so check the reply.

### `get_loop_record_mode` / `set_loop_record_mode`

Read or change loop-record behaviour.

Accepted values are `auto_punch`, `loop`, `dub`, and `sooper_looper`. `loop` is
the Record Mode the app calls **Comp**. `dub`
plays each completed lap immediately during the next lap and commits all new
laps enabled as separate comp takes.

### `record_start`

Start recording the tracks you name.

Provide `track_id` for a single track or `track_ids` for a multitrack start. An archived track, or a take whose comping bus is archived, is refused with "Please unarchive to record." If Automation View is enabled, `record_start` starts automation capture instead and track IDs are optional.

### `record_stop`

Finalise the active recording pass. This works on the take directly. It is
not the same as pressing the transport's record button.

If nothing is recording and no unfinished take is retained, the first call
returns `Not recording` and does not create a failed `generation`. A valid
`generation` can still return its final result after recording has settled.

The first audio call takes no parameters. Its response includes:

- `recording_kind`: `audio` or `automation`
- `status`: `pending`, `failed`, `recovery_required`, `completed`, or
  `discarded`
- `generation`: the audio take's positive continuation ID
- `retryable`: whether automatic continuation is allowed
- `recovery_can_retry`: whether an explicit recovery retry is safe
- `recovery_can_discard`: whether an explicit destructive discard is safe
- `transport_disposition`: `not_owned`, `pending`, `applied`, or `failed`
- `error`: a stable finalisation error name
- `clips`: committed clip details when complete
- `trailing_partial_omitted`: `true` when Discard Incomplete Takes omitted a trailing partial lap after at least one complete lap. This is not a recording defect

`transport_disposition` reports what the transport does after the take settles,
separately from the take itself. `not_owned` means a completion callback or late observer
owns that action. `pending` means recording or a manager-owned transport action
has not settled. `applied` means the requested manager policy was satisfied.
`failed` means the take reached terminal `completed` or `discarded`, but its
requested transport action could not be completed; it does not make the take
active or change its terminal status.

If an audio response is `pending`, or is `failed` with `retryable: true`, call
`record_stop` again with `generation` set to the returned value.

`status: "failed"` is always retained, retryable, and non-terminal. Only
`completed` and `discarded` are terminal.

If the response is `recovery_required`, stop polling even though the take is
still active. It always reports `retryable: false` so an automated client
cannot accidentally loop or destroy media. Give the user the available recovery
choices, then call `record_stop` with the same `generation` and
`recovery_action` set to the chosen action, `retry` or `discard`.

Only offer an action when its matching `recovery_can_*` field is true. Discard
is permanent, so the user has to choose it explicitly. A successful discard
returns terminal `status: "discarded"`; it is not reported as a completed take.
The `recording` field becomes `false` only for terminal `completed` or
`discarded`.

Once a take has finished, asking again with the same `generation` returns the
same result. It never retries or discards the take a second time. Only
`transport_disposition` can still change, from `pending` to `applied` or
`failed`. Old results expire, so ask promptly.

A take in `recovery_required` blocks new recordings until you retry or discard
it. While a transaction is open, `record_stop` can only return the result of a
take that has already finished.

When automation capture is active, `record_stop` commits touched automation
synchronously and returns `status: "completed"`, `generation: 0`, and the
touched parameter count instead of clips.

### `inject_midi`

Send a MIDI note into the live path, for testing, virtual control or assisted workflows.

Required parameters:

| Param | Description |
|---|---|
| `note` | MIDI note number, 0-127 |
| `velocity` | Velocity, 0-127. A velocity of `0` sends a note off |

Optional parameters:

| Param | Description |
|---|---|
| `type` | `note_on` (the default) or `note_off` |
| `channel` | MIDI channel, 1-16. The default is `1` |
