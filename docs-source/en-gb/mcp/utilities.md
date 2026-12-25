# Utilities

## Feedback

### `submit_feedback`

Send a feedback or crash report about TayPE. The assistant should show you the full report and ask before it sends anything. TayPE sends the report as soon as the tool is called and does not show it to you first. If sending fails, the tool returns an error.

The report contains:

- your description
- the TayPE and macOS versions, and your processor type
- your audio interface, sample rate and buffer size
- the names of the plug-ins in the reel, and the track count
- whether TayPE is stopped, playing or recording
- your licence tier
- the date and time, and the names of the log files

Required parameters:

| Param | Description |
|---|---|
| `description` | What happened, or your suggestion. Up to 10,000 characters |

Optional parameters:

| Param | Description |
|---|---|
| `type` | `feedback` (the default) or `crash` |

## Licence

### `get_license_status`

Return the current licence state.

### `show_license_dialog`

Open the licence dialog in TayPE.
