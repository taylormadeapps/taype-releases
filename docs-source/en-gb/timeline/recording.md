# Recording

## Arming Tracks

Choose an input, enable monitoring if needed, then arm the track. Armed tracks record when you start a pass.

## Possible Feedback Warning

If the average output level stays at or above full scale for about a second while a track is monitoring, TayPE treats it as possible feedback. It turns **MON** off on every track and comp bus, and shows "Possible feedback detected. Input monitoring was disabled on all tracks." **MON** on ordinary buses does not change. Loud playback with brief peaks does not trigger the warning.

To start monitoring again:

1. Turn your speakers down, or switch to headphones.
2. Check that no microphone is picking up the speakers, and that no output is routed back into an input you are monitoring.
3. Turn **MON** back on, one track at a time.

## Ghost Clip

While recording, TayPE shows a live recording clip so you can see the pass forming. The final clip replaces it only after the take has been safely committed.

## Audio vs Instrument Passes

Audio tracks record audio input. Instrument tracks can record MIDI and render it through the instrument, depending on the track setup. Comp buses can record the output of a shared instrument into child takes when they are set up for it.

TayPE records the playing: notes, velocity, pitch bend, controllers and the sustain pedal. It does not record SysEx, so device-specific traffic such as a synth patch dump is not captured into a take and is not passed to your instrument plugins. The MIDI Monitor still shows SysEx arriving if you need to check a device is talking.

New comp child tracks use the comp bus name followed by an incremental number, such as `Lead Vocal - 1`, `Lead Vocal - 2`, and `Lead Vocal - 3`.

## Timing

Choose the count-in length in **Transport > Count-In**: **Off**, **1 bar**, **2 bars** or **4 bars**. You can also right-click the Metronome button on the transport and choose from the same lengths under **Pre-roll**.

Count-in, pre-roll, punch, loop, and record mode settings decide how a take starts and stops. During a take, TayPE blocks timeline edits that would change the reel's structure.

A two-bar count-in in 4/4 gives eight complete clicks before recording begins, including the opening downbeat when the count-in falls before reel zero. With varispeed enabled, the clicks follow the playback speed.

When a count-in runs before timeline zero or the selected Cut zero, the tape head stays parked until it finishes. Live monitoring stays active before transport starts and throughout count-in and pre-roll, but the audio from a parked count-in does not go into the take. The take starts exactly at punch, so you keep beat one. If you start recording closer to zero than the count-in, the count-in begins before zero, the tape rolls on from zero as pre-roll, and the take starts exactly where the playhead was. In an ordinary moving pre-roll, too, only the audio from the exact recording boundary onwards is kept.

Instrument takes keep a 250 ms MIDI pickup window before the recording boundary. If you play a note fractionally early and it is still sounding when the take starts, the paired MIDI clip carries that note from its beginning. Notes that finish before the boundary are not included.

The metronome can be toggled on or off from the transport. Its pulse follows the time-signature denominator: `2/2` clicks on minims, `4/4` on crotchets, `8/8` on quavers, and `/16` meters on semiquavers. Its click volume is set in **Audio Preferences** as a global dB level from **-60 dB** to **0 dB**; turn the metronome off when you want it fully muted.

Play / Pause is blocked while a recording pass is active; finish the take with **Record** or **Stop**.

When you finish a pass, TayPE stops taking new input, lets any audio already in progress finish, then saves the take. The audio and MIDI end together, and nothing from after the stop gets in.

TayPE finishes saving the current take before it returns, punches, starts a Do-Over pass, moves Sooper-Looper to the next track or follows an external sync command. If you press **Record** or **Stop** again while the take is being saved, your first choice stands. If you discard the take, Do-Over goes back to where the pass started and stops there. It does not delete a clip or start a new pass.

If TayPE cannot safely finish saving a take, it shows **Recording Recovery** and keeps what you recorded. **Retry** continues the same take when a safe retry is available. **Keep Retained** closes the dialog without changing or deleting anything. A warning stays up, and pressing Record or Stop opens the choices again. **Discard Take…** is shown only when it is safe to discard, and asks you to confirm before it permanently deletes the recording.

Until the take is saved or you discard it, TayPE does not carry out the Return, Punch, Do-Over, Sooper-Looper or external sync action that was waiting. You also cannot start a new recording or close the reel. When you discard a take, TayPE shows "The retained recording was discarded."

If you quit while recording, TayPE saves the take first. If it cannot save the take, it stays open, keeps what you recorded and shows a warning, or **Recording Recovery** when you need to choose what to do. If the take is still rendering, TayPE stays open and asks you to wait. Quit again when the render has finished.

If TayPE crashes during a take, open the same reel again. TayPE moves the audio it had already written into the reel's **Recovered Takes** folder and shows a message. It does not put the take on the timeline. To use it, choose **File > Manage Reel > Reveal Reel in Finder**. Right-click the reel, choose **Show Package Contents**, open **media**, then **Recovered Takes**, and drag the file onto a track.

Right-click **Stop** to choose **Record Stop Mode**: Return, Punch, or Do-Over. Right-click **Record** to choose **Record Mode**: Auto Punch, Comp, Dub, or Sooper-Looper. Loop is a separate switch. **Transport > Discard Incomplete Takes** is a global preference and is on by default.

**Auto Punch** records linearly. When Loop is enabled, the braces define one punch window.

**Comp** always creates comp history on an eligible ordinary audio or instrument track. With Loop disabled, the linear pass becomes a child take when recording stops. With Loop enabled, each completed lap becomes visible comp history and TayPE activates the last complete lap. With **Discard Incomplete Takes** on, stopping part-way through the next lap leaves that incomplete lap out. Turn it off to retain the incomplete lap muted in the comp history. If you stop during the first lap, before any full wrap, TayPE always keeps that first partial take active.

The first Comp take you save on an ordinary track promotes that track to the comp parent. If the track already has material in the recorded range, TayPE cuts it at the edges of the range and moves that section to the first child take track. Material outside the range stays on the parent, and the new recording goes on the next child take track. With Loop enabled the range is the braces; without Loop it is the length of the take. The cuts get TayPE's normal short anti-click fades.

A new recorded lap starts only when the transport wraps from the right loop brace to the left. Count-in, pre-roll, an audition pass, or moving the transport yourself does not start one.

Audio is always recorded in real time, while punch points, loop laps, and recorded MIDI follow the reel timeline. TayPE locks the varispeed setting when the pass starts and uses it for everything you record in that pass.

Existing enabled material keeps playing while you record in Dub, whether Loop is on or off. MON controls your live input only; existing layers and completed Dub laps remain audible with MON off. Comp records alternative performances and silences the recording group’s existing takes during capture; Dub records additions and keeps those layers audible. Unrelated backing tracks keep playing in both modes.

Choose **Dub** when you want layered takes. With Loop disabled, the linear pass becomes a child take marked **Don't Comp**. Original material moved from the parent for the Dub range is marked Don't Comp too; material on the parent outside the range stays ordinary. With Loop enabled, each completed lap plays immediately while you record the next. On stop, completed laps remain enabled as separate Don't Comp takes beneath the comp bus. With **Discard Incomplete Takes** on, the final incomplete lap is left out after at least one full lap; turn it off to keep that partial enabled as another layer. If you stop before the first full lap, that partial take is always kept. Clips that were already enabled or disabled keep their state. Later comp edits keep Dub takes layered: promoting, moving, copying, dropping, importing, or resizing another take does not automatically mute or split a Dub take. Mute a Dub take explicitly when you no longer want to hear it.

With Loop enabled, Dub holds the loop in memory, up to 512 MiB across all armed tracks. A longer loop, a slower varispeed setting or more armed tracks need more memory. If the pass needs more than 512 MiB, TayPE does not start it and tells you how much it needs. Shorten the loop or arm fewer tracks. Recording more laps does not use more memory, although the recording and take history continue to grow on disk.

For instrument tracks, each wrapped Comp or Dub take keeps only the MIDI played during that lap. Both modes keep that MIDI on the same lap as its audio, including when recording starts from another transport position or follows a count-in. Editing one take does not expose or change MIDI from another take.

The first lap of a looped Comp or Dub pass uses the normal 250 ms MIDI pickup described above. At later wraps, in both modes, the pickup is 50 ms: if a note begins less than 50 ms before the wrap and ends after it, the next lap gets that note from its beginning. A note ending on or before the wrap, or beginning 50 ms or more before it, stays only in the earlier lap.

Sooper-Looper needs Loop on, at least one armed track, Automation View off, and varispeed either off or at `1.0x`. If any of these is not met, TayPE shows a warning and does not record.

In Sooper-Looper, the audition lap between instrument passes does not become part of the next recorded take. MIDI recorded on each pass remains aligned to that pass's loop braces. Sooper-Looper waits for the current take to be saved before it advances, cancels, or begins the next pass.

If a plug-in is briefly late while you monitor an instrument live, TayPE still sends it every note, controller, expression, and release message, in order. A late one may sound at the next available moment.

When a recorded take overlaps the head or tail of an existing clip, TayPE trims the older clip to the new take boundary with only a tiny anti-click fade instead of creating a long automatic crossfade. Recording inside an existing clip splits the older clip around the new take. If a take completely covers an older clip, TayPE removes that clip from the track. Use Undo to bring it back. To keep both performances, choose **Comp** or **Dub** before you record.

## External Sync Recording

TayPE can follow another DAW or device that sends MTC/MMC over MIDI. To set it up:

1. Open **Preferences > Sync**.
2. Under **Sync Input**, choose the MIDI input that carries MTC/MMC from the master.
3. Turn on **MTC/MMC Sync**. It will not stay on until you have chosen an input.
4. Set **SMPTE Zero** to the master timecode that should line up with zero on the selected Cut. It is `01:00:00:00` unless you change it.
5. Click **SYNC** on the transport. Click it again to stop following the master.

If you cannot see **SYNC**, check that **MTC/MMC Sync** is on and that **Transport > Sync Control** is ticked.

When TayPE is slaved to MTC/MMC, MMC Locate followed by advancing timecode can start playback or recording from the mapped position. MMC Pause stops while TayPE is rolling and resumes from the last synced timecode position when the matching pause command arrives again. Slave stop parks the head at the synced stop position.

External sync recording uses the tracks you already armed in TayPE. It does not change which tracks are armed, and it bypasses the local Return, Punch, and Do-Over record modes.

If the external master sends another Play, Stop, or Locate while TayPE is still saving a take, its latest command replaces any earlier one, including your own Record or Stop choice. TayPE carries it out once the take is saved or discarded. It does not change where the recorded take ends.

Set **SMPTE Zero** in Sync preferences when an external rig uses a different timecode origin. A short pre-roll before the selected timecode still maps correctly to the reel.

Local and slave playback can roll past known content and continue on blank tape. During external sync, the master decides when the transport stops or moves.

TayPE chases MTC while rolling so material drift snaps back to the mapped timecode position.

## Input and Output Routing

Choose inputs and outputs from the track headers or strips. TayPE remembers mono and stereo choices separately, so changing channel mode does not leave you with the wrong kind of route.

For bus tracks, the label reads **Sender** for orientation only; bus routing is managed from sends and outputs.

## Record Follows Select and Auto Monitor

Record Follows Select arms the selected track as you move around the reel. It includes comp buses but excludes ordinary buses. Selecting a comp-child track or one of its clips arms the owning comp bus while leaving the child clip selected for editing. Auto Monitor follows the same scope, keeping armed comp buses monitored as well as regular recording tracks. Arming a comp bus with an instrument always enables monitoring so the instrument is immediately playable, even when both workflow preferences are off.

Neither changes any recorded media until you start a take.
