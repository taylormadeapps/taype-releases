# Reels

A reel is TayPE's session bundle: timeline, tracks, clips, routing, plugin state, checkpoints, and the media references needed to reopen the work.

## Autosave

Choose when an automatic snapshot is due in **Preferences > General > Reel Snapshot Interval**. The default is **1 minute**. **Save** creates a checkpoint you can return to later.

The first unsaved edit starts the timer. Playback time counts. Further edits and starting or stopping playback do not reset the timer.

With the default interval, make an edit and start playback.

* Stop after 45 seconds and there are 15 seconds left. Stay stopped and TayPE saves when those 15 seconds are up.
* Keep playing past the minute and TayPE saves at the next safe stop. Timed snapshots wait while you play or record.

Saving a recording takes priority over the timer. Press **Stop** during recording and TayPE saves the new audio, MIDI or automation as soon as it’s ready, even if the timer hasn’t run out. Punching out while playback continues does not trigger a save.

If TayPE shows **Saved, but the drive did not confirm it: a power cut could lose it**, the file it just saved into the reel (for example an edited MIDI clip) is in place and in use. A power cut before the drive catches up could still lose it. Open **Tools > Session Log** to see which file and why.

If a media file has been moved or deleted outside TayPE, saving still preserves the reel and its media reference. Restore the file to its original location to make the clip available again.

The reel keeps complete plug-in settings, including full drum kits. If a saved plug-in state cannot be loaded, check **Restore Issues** for the affected track and insert. The saved state stays in the reel.

Selecting a Cut or changing a track’s monitoring through Auto Monitor starts the same timer as a mixer edit. Deleting a checkpoint leaves the timer for pending edits running.

When you quit while playback is running or paused, TayPE stops transport before it creates the session-end checkpoint.
If TayPE reports that a reel save needs attention, it remains open with the current session available. Open **Tools > Session Log** for the exact cause; do not assume the reel has been lost.

## Checkpoints

Create checkpoints before risky edits, big sound-design moves, or cleanup passes. Use the history view to inspect and restore a checkpoint.

Some older checkpoints refer to audio they did not save. If switching would remove a file that the checkpoint still needs, TayPE names the file and stops. Your working copy stays in place. Save a new checkpoint to keep the recovered audio in history.

## Pack and Unpack

Packing gathers the reel for transfer or archive. Unpacking restores a packed reel for work on another machine.

To pack the open reel:

1. Stop playback and recording.
2. Choose **File > Manage Reel > Pack Reel...**.
3. Choose **Full Pack** or **Thin Pack**.
4. Choose where to save the `.tpak` file.

* **Full Pack** includes the current reel, its checkpoints and save history, and the media used by your current Cuts and checkpoints. Use it for an archive, or when someone else needs to go back to your checkpoints.
* **Thin Pack** includes the current reel and only the media used by your current Cuts. It leaves out checkpoints and save history. Use it to send just the current state of your work.

Neither pack includes recordings or imported audio that your current Cuts and checkpoints don’t use. That includes audio used only by an autosave. Your original reel stays unchanged, so keep it if you may want that audio later.

To unpack a reel, choose **Open From File...** in the Reel Browser, choose the `.tpak` file, then choose where to save the reel.

If TayPE can’t save the checkpoint it needs before packing, it stops. Fix the reported problem and try Pack again. A full pack includes the reel’s upgrade history. If a pack’s checkpoint index is damaged, TayPE leaves your current reel open.

When an older checkpoint has no media list, TayPE reads the original arrangement to find the files it needs. If a checkpoint is unreadable or its media list is damaged, Pack stops and names the checkpoint. Open **Tools → Session Log** for details.

If someone sends you a `.tpak` in an older reel format, open it in TayPE and choose **Upgrade to Current Format**. TayPE saves a [checkpoint](reel-upgrades.md) before upgrading the working copy. The pack you received stays unchanged. Choose **Cancel** to leave without creating a working copy.

## Thin Reel

**Thin Reel** creates a new reel with the media used by your current Cuts. The new reel starts with no checkpoints or save history. Your original reel keeps its unused takes, checkpoints and history.

Open **File > Reel Browser...** and choose **Thin Reel...**, then **Choose Destination...**. TayPE opens the new reel when it is ready. If a required file is missing or cannot be copied, TayPE names it and stops before opening a new reel.

## Reel Browser

Choose **File > Reel Browser...** to open it. The reel browser lists recent and known reels, shows which one is open, and lets you open, duplicate, rename and delete reels and use their history.

Click a folder to look inside it. Double-click a reel to open it. **Open From File...** opens a reel or pack from anywhere on your Mac.

To show the current reel in Finder, choose **File > Manage Reel > Reveal Reel in Finder**.

### Duplicate, rename or delete a reel

Right-click a reel in the list and choose **Duplicate Reel**, **Rename** or **Delete**. If you duplicate the reel that is open, TayPE switches to the copy.

**Delete** does not erase the reel. After you confirm, TayPE moves it to a **Scrap Pile** folder inside your reels folder. If the reel is open, TayPE closes it first.

To get a deleted reel back:

1. Choose **Show in Finder** in the **Moved to Scrap Pile** message, or find the **Scrap Pile** folder in Finder.
2. Move the reel out of **Scrap Pile** and back into your reels folder.
3. Choose **Refresh** in the reel browser.

### Templates

**Save Template...** saves the current reel as a template and leaves your reel open. Save it inside the **Templates** folder that TayPE offers. TayPE refuses any other location.

To start from a template, choose **From Template...**, pick one and choose **Select Template**. Then choose a name and location. The new reel is separate, so changing it does not change the template. The same commands are in the **File** menu as **Create from Template...** and **Manage Reel > Save Reel as Template...**.

If a newer version of TayPE has upgraded a template, an older version can still use it. TayPE makes the new reel from the template's last compatible checkpoint. If there is none, it uses its own built-in default template. The first time, a message tells you which one was used. The template itself does not change.

### Starter Reels

TayPE normally opens with a new reel, ready to record. The reel browser lists these reels under **Starter Reels**; in Finder the folder is called **Starters**. If you leave a starter reel untouched, TayPE removes it when you open another reel or quit.

To carry on where you left off instead, turn on **Open last reel on startup** in the reel browser. It is off by default. If that reel needs a newer version of TayPE, the reel browser opens instead.
