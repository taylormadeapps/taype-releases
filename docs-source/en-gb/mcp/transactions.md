# Transactions

Transactions group several tool calls into one undoable change.

### `tx_begin`

Start a transaction. Give it a short human-readable label.

### `tx_commit`

Commit the transaction.

### `tx_abort`

Abort the transaction and discard its pending edits.

Use transactions for multi-step operations such as creating tracks, routing them, loading inserts, and setting initial levels as one user-facing action.

If the audio engine refuses any edit inside a transaction, including a Listen Bus insert switched on or off, the whole transaction is rolled back and closed, and the error says why. There is nothing left to commit or abort: `tx_commit` or `tx_abort` on it then says there is no active transaction. A tool that finishes after a plug-in has loaded, such as `add_insert` or `set_track` with `archived: false`, replies once the load has finished and closes only the transaction it was called in, never one that another client has open.

`undo` and `redo` are refused while a transaction is open, yours or another client's: "Undo and redo are not available while an MCP batch is open. Commit or abort the batch first." Nothing changes and the transaction stays open.

While an edit waits for its plug-ins to load, another client's or one of yours that has not replied yet, a call made outside a transaction that would change the reel is refused, and nothing changes: "Another plug-in or reel load is still in progress. Wait for it to finish or cancel it before trying again." Reads still answer.

`play`, `stop`, `seek`, `print_mix`, `record_start` and `record_stop` are refused while a transaction is open: "Transport and recording commands are unavailable while an MCP transaction is active -- commit or abort first". While an edit waits for its plug-ins to load, another client's or one of yours that has not replied yet, they are refused with "Another plug-in or reel load is still in progress. Wait for it to finish or cancel it before trying again." While TayPE is flattening a comp or bouncing, the error says so.

`save_reel` is refused while a transaction is open: "Cannot persist while an MCP transaction is active". While TayPE is flattening a comp or bouncing, it is refused with words that say so. Nothing is written, and only your reply reports it: TayPE shows no message of its own.

In TayPE, Edit > Release MCP Lock aborts a transaction a client left open, after asking. It is not offered while TayPE is flattening a comp or bouncing, because releasing the lock then would undo the bounce.
