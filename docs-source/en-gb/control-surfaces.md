# Control Surfaces

TayPE supports Mackie MCU-style control surfaces and CM Labs MotorMix in Pro Tools/HUI mode for transport, banking, selection, and strip control.

## Adding a Control Surface

1. Open **Preferences > Control Surfaces** and click **Add**.
2. Under **Protocol**, choose **Mackie MCU** or **CM Labs MotorMix (Pro Tools/HUI Mode)**.
3. For Mackie MCU, choose the profile for your device under **Dialect**.
4. Choose the device's **Input MIDI Port** and **Output MIDI Port**.

## Mackie MCU Profiles

A profile tells TayPE what each button, fader, encoder, and transport control on the device does. TayPE has five built-in Mackie MCU profiles:

| Profile | What it controls |
|---|---|
| **SSL 360 Transport** | Transport only: rewind, fast forward, stop, play, record, loop and return to zero. It has no fader control. |
| **Default Transport** | Transport, jog and banking, plus eight channel strips with fader, pan, mute, solo, record arm and select. |
| **Korg nanoKONTROL Studio** | Like Default Transport, but its marker buttons set a marker and go to the previous or next marker, and no button controls the metronome or Clear Solo. Its SEL buttons toggle monitoring. |
| **Behringer X-Touch One** | One motor fader that follows the selected track, with a separate Master path. See [X-Touch One](#x-touch-one). |
| **IO Station Mothership** | A PreSonus ioStation 24c as master fader and bank navigator. See [IO Station Mothership](#io-station-mothership). |

## CM Labs MotorMix

Choose **CM Labs MotorMix (Pro Tools/HUI Mode)** in Control Surface Preferences. MotorMix support is built in; it does not use the Mackie MCU JSON profile folder.

TayPE works with the MotorMix in its Pro Tools mode. If the display reads **Pro Tools mode - OFF -**, press **PLAY** and **ESCAPE** together on the unit. TayPE also warns you if it sees the MotorMix in its other mode.

MotorMix support covers the eight faders, select, mute, solo, record-arm, rotary pan and send levels, transport, return-to-zero, loop, channel navigation, bank navigation, motor-fader feedback, LEDs, and scribble-strip labels. The UNDO button follows TayPE's available history: it undoes while undo is available and redoes when only redo is available.

MotorMix buttons for plug-in pages, automation modes, and other Pro Tools features do nothing where TayPE has no equivalent.

Touching a MotorMix fader does nothing on its own. TayPE responds when you move it.

Turn the selector to jog the timeline. Press **SHIFT + ASSIGN** to enter Pan/Send mode. The ASSIGN light flashes while the page is active. Turn the selector to choose what the eight strip knobs control, from **P** for pan through **SA** to **SE** for Send A to Send E. Send A to E are each track's first to fifth sends, in the order the mixer shows them. Each detent moves the send level a little, and a move stops at 0 dB when it crosses it. Press **SHIFT + ASSIGN** again or press **ESCAPE** to return the selector to timeline jog and the strip knobs to pan.

TayPE clears the LCD when it refreshes the connected unit, then sends the track labels and pan or send levels. Reconnecting the MotorMix MIDI input returns the selector to timeline jog. A strip with no send at the selected position has a blank send display. Removing a send moves the later sends up a letter. Right-channel pan (**Pr**), FLIP, send mute and pre/post switching are not on the Pan/Send page.

## Grouping Surfaces

By default, every configured surface is standalone. To make two or more MCU surfaces bank together, give them the same Group value in Control Surface Preferences and set their Slot order.

Grouped surfaces share one bank position. Slot 1 controls the first strip slice, Slot 2 controls the next slice, and so on. Bank controls move the whole group as one wider surface, while each profile keeps its own button behaviour.

## X-Touch One

The X-Touch One's strip follows the track selected in TayPE, and its Select control keeps the two in step.

Use the channel buttons to select the previous or next track, and the bank buttons to jump eight tracks at a time. The mixer and track headers show the same selection.

Master is separate from the track bank. Select Master on the unit and TayPE focuses the master strip; the motor fader then controls TayPE's master fader instead of the currently selected virtual strip.

## IO Station Mothership

Choose **IO Station Mothership** for a PreSonus ioStation 24c used as a master
fader and bank navigator alongside your other controllers.

1. Keep the ioStation in the **MCU mode** already used with TayPE.
2. In TayPE's Control Surfaces preferences, choose **Mackie MCU** as the protocol
   and **IO Station Mothership** as the dialect. Select the ioStation's MIDI
   input and output ports.
3. To bank other controllers from the ioStation, give the ioStation and those
   controllers the same **Group** value. If you use it with two X-Touch
   Expanders, for example, set the Expanders to **Slot 1** and **Slot 2**, and
   the ioStation to **Slot 3**. Keep the Expanders on their existing eight-strip
   profiles.

The ioStation fader is assigned to TayPE's master, with motor feedback from the
master. That strip stays on master in every Session Navigator mode. In the
example above, physical Prev/Next on the ioStation page both Expanders together
in 16-strip banks.
On Logic or Live MCU, press **Master** or **Channel**, then Prev/Next. On
Cubase/Nuendo MCU, press **Channel**, then Prev/Next. Cubase **Master** mode
switches surround pan axes, which TayPE does not use. Dedicated Rewind/Fast
Forward still move the playhead. If the ioStation Group field is blank after
closing Preferences, banking from that unit does nothing.

Its strip stays assigned to master even when you select another track or move
the bank. Pan adjusts master pan; Mute toggles master mute; Solo clears
all active solos; Select focuses master. The Solo light shows when any solo is
active. Record Arm is inactive because master is not a recording track.

The ioStation can occupy any group slot without taking a track away from the
other controllers. It also works as a standalone master controller.

This profile has not yet been tested on the hardware.

## Transport and Monitoring

Transport buttons control TayPE playback and recording. Use the monitor and select buttons to check the current track without reaching for the mouse on every pass.

## MIDI Monitor

If a control surface does not behave as expected, open the MIDI Monitor and move the hardware control. The monitor shows the incoming messages so you can confirm the device is connected, sending on the expected port, and using the right profile.
