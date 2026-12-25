# NAM Summing

The **BUS** section on the master strip colours the whole mix, for console or tape-style glue. It can use one of TayPE's built-in modes or a Neural Amp Modeler (NAM) profile. Only the master strip has a BUS section, in the place where a track has Preamp.

## Controls

The mode button cycles **Clean → Modern → ToTaype → NAM → MD510 → Clean**. Right-click it to choose a mode from a menu.

- **Clean** adds no colour. It has a **TRIM** knob for level.
- **Modern** and **MD510** give the same kinds of colour as those modes on the [Preamp](preamp.md).
- **ToTaype** adds tape colour. Click the speed button beside the mode name to step through 7.5, 15 and 30 IPS.
- **NAM** uses a summing profile. Click the profile name beside the mode button to choose one.

Every mode except Clean has a **DRIVE** knob, which pushes the sound harder, and an **OUT** knob, which matches the level afterwards. Choosing any mode except Clean turns the section on. The power button in its title bar turns it off and on again. Level-match the result. Subtle settings usually travel better.

On the wide master strip, **XTALK** blends a little of the left and right channels into each other before the colour. **AG** listens for 3 seconds while audio plays and sets the output level to match the input. **PK/RMS** chooses whether AG measures peak or RMS level. AG and PK/RMS appear only while SUM is off.

## SUM

The **SUM** button in the BUS title bar decides where the colour is added:

- With SUM off, TayPE mixes everything first, then colours the finished stereo mix.
- With SUM on, TayPE colours each track or bus that feeds the master separately, then mixes them. This is closer to how a console's channels add up.

SUM is not available in Clean mode. You cannot change it while recording or printing.

## Wet/Dry Mix Split

Right-click the Wet/Dry knob to open **MIX SPLIT**. **ABOVE** applies summing
colour only above the crossover; **BELOW** applies it only below. The other
band stays dry even at 100% Wet. **OFF** restores normal full-band blending,
and a small coloured dot shows when the split is active.

The split follows the **SUM** control: with SUM off it works on the stereo mix;
with SUM on it works on each source separately, before they are mixed.

## Model Quality

Preferences > NAM provides **Efficient**, **Balanced**, and **Quality** choices for summing models. Balanced is the default. Scalable packages match your choice to their own model tiers; non-scalable models stay at native quality.

Stop playback, recording, and printing before you change the quality. TayPE saves the new setting only when the new summing model and the rest of the NAM processing in use are ready. If the change fails, TayPE goes back to the previous quality.

**Use Quality for Offline Print** is on by default. Offline master, loop, stem, and marker-range prints temporarily use **Quality** for both summing and preamp NAM, then restore your exact realtime choices. Live and hardware prints are unchanged. If a NAM model cannot be loaded at Quality, the offline print carries on at your realtime quality and its Print Report says so; a bounce stops instead. If your realtime choices cannot be restored afterwards, TayPE tells you why, and offline prints and bounces are refused until they are back.
If that happens after an Offline print's WAV files are finished, TayPE
keeps them, converts them to any copies you asked for and stops the remaining
passes; the Print Report names what could not be put back.

## Profile Storage

Summing profiles use the same TayPE profile library as NAM preamp profiles. Keep your library organised by package and source so sessions reopen with the expected tone.
