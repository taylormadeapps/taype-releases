# Varispeed

Varispeed changes the playback speed without changing the pitch, for rehearsing and recording.

## Control

The On/Off button sits immediately left of the speed readout on the transport bar.

- **On:** plays at the displayed factor, from `0.5x` to `2.0x`.
- **Off:** plays at `1.0x`. The retained factor is grey, struck through and disabled.
  Switch on to restore it and enable editing.
- Drag the enabled readout vertically; Shift-drag makes finer changes.
- Double-click to type `1.5`, `1.5x`, or `150%`.
- Cmd-click to reset the factor to `1.0x`, keeping varispeed on.
- Right-click for **Commit speed**.

Varispeed starts off at `1.0x`. The button has a yellow background when on;
the factor and tempo readouts also use the active colour, including at `1.0x`.
The factor and On/Off state are remembered when you save and reopen the reel.
They stay the same when switching Cuts.

Press Return to apply a typed value. Escape or clicking elsewhere cancels it.
Use a decimal point, for example `0.75`; `75` without `%` means a factor of 75.
Invalid entries leave the current value unchanged and show a warning. Factors
outside `0.5x` to `2.0x` are limited to the nearest end of that range, with a
warning showing the applied value. If another change in the session cancels an
unfinished edit, TayPE tells you. **Tools → Session Log** records what happened
to each edit. A routine save confirmation does not replace a warning that is
still showing; the warning stays until it expires.

## Tempo Display

The tempo display shows the effective tempo you hear. With varispeed on, a
120 BPM Cut at `0.5x` plays and clicks at 60 BPM; at `2.0x`, it plays at 240 BPM.

While **on**, dragging, typing or tapping tempo adjusts the factor, even at
`1.0x`. The Cut's stored tempo and clips stay unchanged. For example, base
120 BPM at `0.5x` shows 60; entering 90 sets `0.75x`.

To tap the tempo at any speed other than `1.0x`, use the Tap Tempo key (`'` in
Default). **Transport > Tap Tempo** is unavailable until the speed is back at
`1.0x`.

While **off**, tempo edits change the Cut's stored BPM and retain the factor.
Switching on again applies that factor to the new stored tempo. For example,
switching off at `0.75x`, changing the stored tempo to 100, then switching on
plays at 75 BPM.

You can enter tempo with or without `BPM`, for example `120` or `120 BPM`.
With varispeed on, the allowed tempo is half to twice the Cut's stored BPM.
For a Cut at 180 BPM, that is 90–360 BPM; if you enter a tempo beyond
those limits, TayPE shows the limit it applied and explains why. With varispeed off, the allowed stored
tempo is 20–999 BPM.

Changing Cut, switching On/Off or changing tempo/speed another way starts a fresh
tap sequence. If recording starts during a tempo or speed drag, TayPE cancels the
unfinished drag and records at the last committed settings. Recording freezes
both the factor and On/Off button. Both can change during ordinary playback.

## Commit Speed

To keep an auditioned speed, stop playback, right-click the varispeed readout
and choose **Commit speed**. Check the Cut name and new tempo in the confirmation.
Return or Escape cancels; click **Commit speed** to proceed.

TayPE multiplies this Cut's tempo by the playback speed, retimes its clips,
fades, automation, markers and zero point together, then resets varispeed to
`1.0x` and switches it off. Later tempo edits change the Cut's stored BPM.
Pitch is preserved. Undo restores the earlier Cut, factor and On/Off state;
redo restores the committed result with varispeed off.
TayPE renders the audio before applying the change, with a progress bar while
the controls and MCP are locked. Original clip audio is untouched. Overlapping
clips and crossfades keep their full lengths and proportions at the new tempo.
Each clip is stretched the same way as when you resize it by hand.

Audio that is already rendered is stretched as it is, so reversed and cropped
sections are kept. Setting clip stretch back to `1.0` and pitch to `0` keeps that
rendered result; it does not bring back the original audio. Undo restores the earlier
sound and settings.

Commit speed is unavailable during playback or recording.

You can commit Main and other Cuts separately. Referenced Cuts keep their
own committed speed. Committing a source Cut does not move its reference
boundaries in Main: longer content is cropped and shorter content ends early.
The live varispeed control affects the whole playback mix and stays at the same
setting when you switch Cuts. While a referenced Cut plays, the visible grid and
metronome use that Cut's tempo and time signature. The referenced range begins
on a child downbeat; Main begins a new downbeat exactly where the range ends.

Each Cut has its own tempo and time signature. An older Cut without either
setting uses Main's corresponding setting.

## Recording

You can record under varispeed. TayPE freezes the varispeed value for the length of the take, then fits the recording back to the project timeline after you stop.

Sooper-Looper is the exception. It does not start while varispeed is changing the speed, so set the factor to `1.0x` or switch varispeed off first.

Live input and live-triggered instruments stay at real-time speed. Existing audio and MIDI clips follow the varispeed playback rate.

Loop boundaries remain timeline boundaries at every varispeed setting, so loops
stay in time and the playhead matches what you hear.

## What Varispeed Is For

Use varispeed to rehearse hard sections slower, check feel faster, or capture a pass against a slower playback without changing the reel's project tempo.

When you stretch clips by hand, they show their old positions and lengths while
the audio renders, then all change together. If rendering fails, those clips and
their neighbours stay as they were and TayPE shows a warning. The original audio
files are untouched.

Later pitch and stretch edits keep the committed clip's trim and slip.
Splitting an overlap keeps the rendered sound and the outer fade on both
remaining pieces. If TayPE cannot read where a clip's audio starts and ends, it
refuses trim, slip and marker time edits with a warning and leaves the
arrangement as it was.
