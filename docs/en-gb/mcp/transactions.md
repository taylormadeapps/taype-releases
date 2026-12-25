# Transactions

Transactions group several tool calls into one undoable change.

Use one for a job with several steps, such as creating tracks, routing them, loading inserts, and setting initial levels.

### `tx_begin`

Start a transaction. Give it a short human-readable `label`. Stop the transport first. The reply gives a `tx_id`.

### `tx_commit`

Commit the transaction. Send its `tx_id`.

### `tx_abort`

Abort the transaction and undo all of its edits. Send its `tx_id`.

## While a Transaction Is Open

`play`, `stop`, `seek`, `print_mix` and `record_start` are refused until you commit or abort.

If an assistant leaves a transaction open, choose **Edit > Release MCP Lock...** in TayPE and confirm. TayPE undoes the assistant's changes and restores the reel as it was before the transaction. The item appears only while a transaction is open.

If the assistant disconnects while a transaction is open, TayPE undoes its changes in the same way.
