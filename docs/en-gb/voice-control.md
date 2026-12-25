# Voice Control

Voice control is an optional way to use TayPE through an AI assistant connected over MCP.

## How It Works

TayPE does not listen to your voice itself. You speak to your AI assistant, and the assistant controls TayPE.

To turn your speech into text, use Dictation in macOS, or your AI client's own voice input if it has one.

The **Call Sign** in **Preferences > MCP** is the word that tells the assistant a command is for TayPE. It is `tape` unless you change it. For example, say "tape, record on track 1".

## What You Need

* TayPE, open and running.
* An AI client that supports MCP.
* Dictation in macOS, or voice input in your AI client.

## Setting Up

1. Open **Preferences > MCP** and turn on **Enable MCP**. It is off by default.
2. Read the **Enable MCP Access?** message, then choose **Proceed**. Only applications on this Mac can connect, but they may be able to read and change your session.
3. Choose **Tools > LLM Integrations > Install Claude Connector** or **Install Codex Connector**.
4. Restart the AI client.
5. Keep TayPE open while you use the assistant.

The [MCP page](mcp/README.md) has more about connecting other clients.

## Example Commands

Try commands like these:

- "Add a track called Vocal."
- "Turn the selected track down 2 dB."
- "Open the first insert on the guitar."
- "Create a checkpoint before I try this edit."

Voice control works best when you are specific, refer to what you can see in the session, and ask for changes you can undo.

## Permissions

macOS may ask for Accessibility permissions if you use your own scripts or shortcuts to send keystrokes. Grant only what you understand, and keep the workflow on your own Mac.
