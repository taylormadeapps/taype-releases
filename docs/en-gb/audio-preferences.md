# Audio Preferences and I/O Mapping

Use **Preferences → Audio** to choose the interface and decide which physical
channels TayPE presents for recording, monitoring and external hardware.

## Audio Devices

Choose the output device first. Interfaces with separate input and output
devices also show an **Input device** selector. The buffer size menu lists the
power-of-two sizes that hardware offers.

TayPE always works at 48 kHz. **Resampling** is off by default. While it is off,
TayPE asks the interface for 48 kHz and you cannot change the **Sample rate**
menu.

Turn on **Resampling** only if your interface has to run at a different rate.
The **Sample rate** menu then lists the rates the interface offers, and TayPE
converts the sound on its way in and out. If TayPE finds the interface running
at another rate, it turns **Resampling** on by itself and tells you. If the
interface is running at 48 kHz, TayPE turns **Resampling** off again.

Press **Apply Audio Changes** after changing the device or routing setup. TayPE
keeps the current setup until you apply the staged choices.

Staged choices stay while other devices are connected or disconnected; only
the device lists update. If the setup TayPE is using changes, or the device it
is using, your preferred interface or a device you have chosen is connected or
disconnected, the page shows the setup TayPE is using again and your staged
choices are cleared.

## Channel Mapping

A channel mapping gives the interface channels useful names and controls which
ones appear in TayPE's routing selectors.

- Choose an existing mapping from **Channel mapping**.
- Use **Add** to create a separate mapping for another studio or routing setup.
- Use **Edit** to rename channels or make channels available or unavailable.

Channels remain in the exact order reported by the audio device. Renaming a
channel changes its label but never moves it to another position. Stereo pairs
follow the same physical order as their first channel.

The selected mapping supplies the choices for:

- **Master output pair**
- **Metronome output**
- **Default stereo input**
- **Default mono input**

The metronome can follow **Master output** or use a separate mapped output.

## Unavailable Routes

TayPE preserves a saved route when its channel is disabled, disconnected or no
longer present. The selector shows the route as unavailable instead of silently
changing it to another channel. If you want a
different one, choose it yourself.

Reel routes, Hardware I/O and direct outputs are not quietly redirected either
when the interface's channels change.

## When the Preferred Device Is Missing

TayPE may open a fallback audio device so the app remains usable when the
preferred interface is unplugged or unavailable. While fallback is active:

- the mapping and route selectors remain tied to the preferred interface;
- unavailable preferred routes stay visible but disabled;
- fallback-device channel names do not replace the preferred channel labels;
- explicit recording, monitoring, Hardware I/O and direct-output routes are not
  sent to the same-numbered channels on the fallback device;
- applying preferences cannot save fallback channel routes over the preferred
  setup; and
- the last committed audio buffer size stays in effect when the fallback
  device still supports it.

Reconnect the preferred interface to restore its mapping and routes. To replace
it, select a different available device in Audio Preferences and
apply the change.

## Hardware Error Compensation

Use **Measure latency** when an external analogue or digital loop needs manual
round-trip correction. Connect the requested output to the requested input,
run the measurement, and keep the resulting compensation only when the test
completes successfully.
