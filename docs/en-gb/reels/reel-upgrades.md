# Reel Upgrades

TayPE can upgrade older reels when the saved schema changes.

## Before Upgrade

TayPE creates a safety checkpoint before migrating a reel. If the migration fails, TayPE rolls back rather than leaving the reel half-converted.

## Opening Newer Reels

If the checkpoint recorded during the upgrade is missing, TayPE looks for
the most recent compatible checkpoint it can still open. The warning still
shows which app version you need to open the newer state.

Older TayPE builds refuse reels that require a newer app version. The message tells you the minimum version needed instead of silently stripping data.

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

## MIDI renders in reel format 2.0

When you upgrade a reel from format 1.18, TayPE keeps your EQ settings
and automation unchanged. For each MIDI clip with a render track, TayPE
treats the existing audio as up to date. The upgrade leaves the audio
itself alone.

If you later change the MIDI or the instrument, an indicator on the clip
shows that the audio is out of date. Use it to render the clip again.
If you had already changed the instrument before upgrading, listen back
and re-render any clip that needs it.

## After Upgrade

Once a reel has been upgraded, keep using a TayPE version that understands that reel. If you need to share with someone on an older version, pack a copy before upgrading.
