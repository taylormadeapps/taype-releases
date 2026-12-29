# Reels

A reel is TayPE's session bundle: timeline, tracks, clips, routing, plugin state, checkpoints, and the media references needed to reopen the work.

## Autosave

Choose when an automatic snapshot is due in **Preferences > General > Reel Snapshot Interval**. The default is **1 minute**. **Save** creates a checkpoint you can return to later.

The first unsaved edit starts the timer. Playback time counts. Further edits and starting or stopping playback do not reset the timer.

With the default interval, make an edit and start playback.

* Stop after 45 seconds and there are 15 seconds left. Stay stopped and TayPE saves when those 15 seconds are up.
* Keep playing past the minute and TayPE saves at the next safe stop. Timed snapshots wait while you play or record.

Saving a recording takes priority over the timer. Press **Stop** during recording and TayPE saves the new audio, MIDI or automation as soon as it’s ready, even if the timer hasn’t run out. Punching out while playback continues does not trigger a save.

If TayPE shows **Saved, but the drive did not confirm it: a power cut could lose it**, the file it just saved into the reel (for example an edited MIDI clip) is in place and in use, but the drive did not confirm it was stored for good, so a power cut before the drive catches up could lose it. Open **Tools > Session Log** to see which file and why.

If a media file has been moved or deleted outside TayPE, saving still preserves the reel and its media reference. Restore the file to its original location to make the clip available again.

The reel keeps complete plug-in settings, including full drum kits. If a saved plug-in state cannot be loaded, check **Restore Issues** for the affected track and insert. The saved state stays in the reel.

Selecting a Cut or changing a track’s monitoring through Auto Monitor starts the same timer as a mixer edit. Deleting a checkpoint leaves the timer for pending edits running.

When you quit while playback is running or paused, TayPE stops transport before it creates the session-end checkpoint.
If TayPE reports that a reel save needs attention, it remains open with the current session available. Open **Tools > Session Log** for the exact cause; do not assume the reel has been lost.

## Checkpoints

Create checkpoints before risky edits, big sound-design moves, or cleanup passes. Use the history view to inspect and restore a checkpoint.

Restoring a checkpoint brings back the plug-in settings you saved with it. TayPE keeps your later checkpoints available, so you can return to them even after closing and reopening the reel.

Some older checkpoints refer to audio they did not save. If switching would remove a file that the checkpoint still needs, TayPE names the file and stops. Your working copy stays in place. Save a new checkpoint to keep the recovered audio in history.

## Pack and Unpack

Packing gathers the reel for transfer or archive. Unpacking restores a packed reel for work on another machine.

If TayPE can’t save the checkpoint it needs before packing, it stops. Fix the reported problem and try Pack again. A full pack includes the reel’s upgrade history. If a pack’s checkpoint index is damaged, TayPE leaves your current reel open.

When an older checkpoint has no media list, TayPE reads the original arrangement to find the files it needs. If a checkpoint is unreadable or its media list is damaged, Pack stops and names the checkpoint. Open **Tools → Session Log** for details.

If someone sends you a `.tpak` in an older reel format, open it in TayPE and choose **Upgrade to Current Format**. TayPE saves a [checkpoint](reel-upgrades.md) before upgrading the working copy. The pack you received stays unchanged. Choose **Cancel** to leave without creating a working copy.

## Thin Reel

**Thin Reel** creates a new reel with the media used by your current Cuts. Your original reel keeps its unused takes, checkpoints and history. If a required file is missing or cannot be copied, TayPE names it and stops before opening a new reel.

## Reel Browser

The reel browser lists recent and known reels, shows status, and gives access to open, duplicate, rename, reveal, and history operations.

If a newer version of TayPE has upgraded a template, an older version can still use it. TayPE makes the new reel from the template's last compatible checkpoint. If there is none, it uses its own built-in default template. A message tells you which one was used, and the template itself does not change.

If **Open last reel on startup** is on and that reel needs a newer version of TayPE, the reel browser opens instead.
