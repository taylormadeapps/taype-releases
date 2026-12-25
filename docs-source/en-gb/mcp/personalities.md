# Personalities

Personalities change how an AI assistant talks and frames suggestions while using TayPE. When you start working with TayPE, the assistant should tell you which style is active and ask whether to use it. You can say no, and it carries on as normal. Personalities do not change the audio engine, routing, saving, session safety, or the model itself.

## Built-In Personalities

TayPE ships a roster of studio-tech personalities with different working styles: cohesive bus-first mixing, bold live-room energy, polished depth, intimate texture, cinematic space, modern precision, gritty character, minimal documentation, loud competitive finishing, late-night warmth, and a direct mentor voice.

Go by the names shown in the app. This page describes the working styles rather than borrowing real-world producer names.

## Switching Personalities

Open **Preferences > MCP** and click a name in the **Choose your fighter** list, or ask your assistant to use the tools below. TayPE remembers the active personality as an app preference. It is not stored in the reel.

### `list_personalities`

List available studio-tech personalities.

### `set_personality`

Set the active personality by name. Stop the transport first.

Required parameters:

| Param | Description |
|---|---|
| `name` | Personality name |

### `get_personality`

Return the currently active personality.

## Custom Personalities

You can add your own personalities in **Preferences > MCP**, under **Choose your fighter**.

1. Press **Add**.
2. Type a name in **Name** and describe the working style in the larger box.
3. Press **Apply**. The new personality becomes the active one.

To change or remove one of your own, select it and press **Edit** or **Delete**. The built-in personalities cannot be edited or deleted.

Keep the description focused on communication style and workflow help, not engine rules.

## What They Can And Cannot Do

Personalities can influence tone, defaults, and suggestions. They cannot change the sound by themselves, bypass safety rules, corrupt routing, or rewrite how TayPE saves the reel.
