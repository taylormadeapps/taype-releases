# Reel Upgrades

TayPE can upgrade older reels when the reel format changes.

## Before Upgrade

TayPE creates a safety checkpoint before upgrading a reel. If the upgrade fails, TayPE rolls back rather than leaving the reel half-converted.

## Opening Newer Reels

Older TayPE builds refuse reels that need a newer app version, rather than silently stripping data. The **Reel needs newer Taype** message tells you the minimum version needed.

If the reel has a checkpoint your version can open, you can choose:

* **Open Last Compatible Checkpoint** to open that checkpoint on a new branch of the reel's history. The newer work stays in history. After you update TayPE, the reel still opens at the older point, so restore the newer work from the reel's history in the reel browser.
* **Cancel** to leave the reel as it is.

If there is no compatible checkpoint, update TayPE to the version shown to open the reel.

If the checkpoint recorded during the upgrade is missing, TayPE looks for
the most recent compatible checkpoint it can still open. The warning still
shows which app version you need to open the newer state.

## Mono EQ in reel format 1.18

Older versions applied the channel EQ twice on mono tracks. When you upgrade,
TayPE switches both [filters](../channel-strip/filters.md) on each existing
mono strip to 24 dB per octave, even if the filters are bypassed. Their
frequencies and power settings stay as you saved them.

TayPE also doubles the low, mid and high gains in dB and adjusts their
automation across all Cuts. A +4.3 dB setting becomes +8.6 dB. A −12 dB
setting reaches the −18 dB limit. Dynamic EQ settings and stereo tracks
stay as they were.

Listen back before printing. The shape of a boost or cut can change, and
gains beyond ±9 dB hit the limit. The session log lists the affected tracks
and which settings reached the limit. Your pre-upgrade checkpoint keeps
the original settings.

## After Upgrade

Once you have upgraded a reel, keep using a TayPE version that can open it.

If you need to share the reel with someone on an older version, make a copy before you upgrade:

1. Choose **Cancel** when TayPE asks to upgrade the reel.
2. Copy the reel in Finder, or open it in the older TayPE version and pack it there.
3. Open the original reel again and choose **Upgrade to Current Format**.
