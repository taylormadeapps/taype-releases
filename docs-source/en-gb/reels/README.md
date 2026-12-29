# Reels

A reel is TayPE's session bundle: timeline, tracks, clips, routing, plugin state, checkpoints, and the media references needed to reopen the work.

## Autosave

TayPE saves the working reel continuously. **Save** creates a checkpoint you can return to later.

If TayPE shows **Saved, but the drive did not confirm it: a power cut could lose it**, the file it just saved into the reel (for example an edited MIDI clip) is in place and in use, but the drive did not confirm it was stored for good, so a power cut before the drive catches up could lose it. Open **Tools > Session Log** to see which file and why.

## Checkpoints

Create checkpoints before risky edits, big sound-design moves, or cleanup passes. Use the history view to inspect and restore a checkpoint.

## Pack and Unpack

Packing gathers the reel for transfer or archive. Unpacking restores a packed reel for work on another machine.

## Thin Reel

Thin removes unused media from a reel package after previewing what would go. Use it for cleanup once you are sure old takes and scraps are no longer needed.

## Reel Browser

The reel browser lists recent and known reels, shows status, and gives access to open, duplicate, rename, reveal, and history operations.

If a newer version of TayPE has upgraded a template, an older version can still use it. TayPE makes the new reel from the template's last compatible checkpoint. If there is none, it uses its own built-in default template. A message tells you which one was used, and the template itself does not change.

If **Open last reel on startup** is on and that reel needs a newer version of TayPE, the reel browser opens instead.
