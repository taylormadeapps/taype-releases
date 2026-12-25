# MCP Integration

TayPE supports the Model Context Protocol (MCP), so AI clients and local tools can control a running TayPE session.

## How It Works

The MCP bridge connects your client to the running app. The tools can read the session, control the transport, create tracks, edit clips, manage inserts, work with reels, and change the view.

## Connecting

MCP is off until you turn it on. To connect an assistant:

1. Open **Preferences > MCP** and turn on **Enable MCP**.
2. Read the message that appears, then press **Proceed**. Only applications on this Mac can connect. A connected application may read your session and change it, so check its privacy policy first.
3. Open **Tools > LLM Integrations** and choose the connector installer for your assistant: **Install Claude Connector** or **Install Codex Connector**.
4. Restart Claude Desktop or Codex.
5. Keep TayPE running while you use the assistant.

Manual client configuration is possible for MCP clients that support stdio bridge commands. Use the connector installer first unless you know you need manual setup.

If your assistant reports that it and TayPE do not match, restart TayPE, run the connector installer again, then restart the assistant.

## Concepts

### Stop To Edit

Some edits are safe during playback. Others need the transport stopped. Recording is stricter than playback, to protect the take.

### Transactions

Use a transaction when a tool or assistant makes several edits that should undo in one step.

### Feedback

MCP includes a feedback tool so an assistant can send a problem report or suggestion for you. The assistant should show you the full report and ask before it sends anything. See [Utilities](utilities.md).

## Tool Areas

- [Transport](transport.md)
- [Cuts](cuts.md)
- [Reel Management](reels.md)
- [Tracks](tracks.md)
- [Clips](clips.md)
- [Recording](recording.md)
- [Plugins](plugins.md)
- [View & Session](view-and-session.md)
- [NAM Console Engine](nam.md)
- [Transactions](transactions.md)
- [Utilities](utilities.md)
- [Personalities](personalities.md)
