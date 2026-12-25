# Preamp

The Preamp section adds colour before the main tone-shaping stages.

The mode button cycles **Clean → Modern → ToTaype → NAM → MD510 → Clean**. Right-click it to choose a mode from a menu.

## Clean Gain

Clean is the default. Use it to match levels without adding colour.

## Modern

Modern adds driven console-style colour. Use Drive for weight and Output to level-match the result.

## ToTaype

ToTaype adds tape colour. Click the speed button beside the mode name to step through 7.5, 15 and 30 IPS. 15 IPS is the default.

In this mode Drive and Output are centred at 0.00. Turn Drive up for more tape colour, and use Output to level-match the result.

## MD510

Use MD510 when a source needs bite, density, or a less polite edge.

## NAM Profile

NAM mode loads amp, pedal, or preamp captures from the profile browser. Local profiles and downloaded TONE3000 packages appear in the browser.

Changing the selected NAM profile keeps the current NAM Drive and Output settings, so you can compare models without losing your gain staging.

## Wet/Dry Mix Split

Right-click the Wet/Dry knob to open **MIX SPLIT**. Choose **ABOVE** to add
preamp colour only above the crossover, or **BELOW** to add it only below the
crossover. The other side stays dry, including when Wet/Dry is at 100%.

Choose **OFF** for the normal full-band Wet/Dry control. A small coloured dot
on the knob shows when a split is active.

### Model Quality

Preferences > NAM provides three global preamp quality choices: **Efficient**, **Balanced**, and **Quality**. Balanced is the default.

Scalable models use the tier that best matches your choice. Which tier that is depends on the model, because each package can set its own. Models without tiers always run at their native quality. The setting applies to track and bus NAM preamps. Taype Drive has its own independent model handling: it uses the same quality choice, but only the next time it loads a model.

Stop playback, recording, and printing before changing quality. TayPE loads every active model at the new quality and only saves the change when they are all ready. If loading fails, the previous quality stays in use.

**Use Quality for Offline Print** is on by default. Offline master, loop, stem, and marker-range prints temporarily use **Quality** for both preamp and summing NAM, then restore your exact realtime choices. This does not affect live or hardware printing. If a NAM model cannot be loaded at Quality, the offline print carries on at your realtime quality and its Print Report says so; a bounce stops instead. If your realtime choices cannot be restored afterwards, TayPE tells you why, and offline prints and bounces are refused until they are back.
If that happens after an offline print's WAV files are finished, TayPE
keeps them, converts them to any copies you asked for and stops the remaining
passes; the Print Report names what could not be put back.

## Gain Staging

The preamp shows input/output metering so you can add tone without accidentally fooling yourself with loudness. Level-match before judging the colour.

On the wide strip, every mode except Clean also has these controls:

- **AG** listens for 3 seconds while audio plays, then sets the output level to match the input.
- **PK/RMS** chooses whether AG measures peak or RMS level.
- **XTALK** blends the left and right channels into each other before the colour is added. Double-click it to return to 0. Mono strips do not have it.
