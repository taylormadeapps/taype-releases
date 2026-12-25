# Getting Started

The [TayPE download section](https://taype.ruminantaudioworks.com/product/#download)
shows the current macOS version beneath **Download now**. Open **Release notes**
to see what changed in that version.

On a phone, choose **On your phone? Email yourself the download link.** on
TayPE’s landing or product page. Enter your address and choose **Send links**.
The email takes you to the macOS download and explains the trustware evaluation.
No card or email signup is required to try TayPE.
RAW will not store your address or subscribe you to a mailing list. You can request two emails per address per product, followed by a 24-hour cooldown for that product. The email option appears only in the mobile layout.

TayPE opens into a working reel with a timeline, a transport, a selected track, and a channel strip. Get audio or MIDI onto tracks, shape it, and keep committing useful takes.

The splash screen stays in front of TayPE until startup finishes, unless you switch to another app. It shows the full build label (for example, `v1.2.0 · beta 1`).

When TayPE finds new or changed plug-ins, the splash screen scans them first, with a progress bar and the name of the plug-in it is scanning. A scan has no time limit: some plug-ins, such as those that check an iLok licence, take a while the first time. Once one plug-in has been scanning for 30 seconds, a **Skip Plug-in** button appears beside its name. Skipping it lets the scan carry on; **Tools > Plugin Manager** lists that plug-in as **Needs Attention**, and you can still insert it. Its first load finishes the job: its slot and the Plugin Manager then show its real name, and the Plugin Manager lists it as **Validated**.

On the Welcome card, choose **Let's Roll** or click the close icon at the top
left to continue with the current reel.

## Your user folder

TayPE keeps your reels, prints, presets, NAM profiles and other files in its
user folder, shown as **TayPE User Folder** in **Preferences > General**. If
TayPE cannot write to that folder when it starts, it uses a Taype folder inside
your Music folder instead and tells you so. If it could not save that change to
its settings, the message says so: TayPE tries again when you quit, and if it
still cannot, it tries your original folder again the next time it starts.

If TayPE cannot write to either folder, it shows **User Folder Unavailable**
with the folders it tried. Check that the drive is connected and that you can
write to it, then restart TayPE, or choose another folder with **Change...** in
**Preferences > General**.

When you choose another folder with **Change...**, TayPE asks what to do with
your existing files:

- **Move Library** moves them to the new folder. If that folder is on another drive, TayPE copies them and keeps the old folder, with **.moved-** and the date and time added to its name. Check the new library first. Then delete the old folder yourself if you want the space back.
- **Switch Only** leaves them in the old folder. TayPE uses the new folder from
  then on.

If the new folder already has files in it, only **Switch Only** is offered.
Either way, TayPE closes the current reel and needs a restart. Finish any
recording or print first.

## Checking for updates

Choose **Check for Updates** on Welcome or in **About Taype**. If startup
checks are off, the prompt opens with **Check for updates on startup** selected.
Clear it to check just this once. **Don’t ask about startup again** then appears
unchecked. Select it if you want future manual checks to skip this prompt. Click
**Check for Updates** to run the check and save your choice. The close icon and
Escape dismiss the prompt without saving your choice.

With startup checks on, **Check for Updates** remains available in
**About Taype**. To restore the Welcome button and the prompt, turn off **Check
for updates on startup** in **Preferences > General**.

When TayPE checks for an update, it sends its build and licence tier to the
update service. The service uses a temporary token derived from the connecting
IP address to count repeats within a UTC day. The daily counts contain no IP
addresses or tokens. See the [TayPE privacy notice](https://taype.ruminantaudioworks.com/privacy/).

## The Two Views

TayPE has two main work views:

- **Timeline**: record, edit, arrange, name tracks, work with clips, markers, and track states.
- **Mixer**: work across channel strips, inserts, faders, routing, sidechains, sends, and buses.

Use the View controls or shortcuts to move between them. The transport and focused track carry over when you switch.

## Reels

A reel is TayPE's session format. Use **File > New Reel...**, **File > Open Recent**, or the reel browser to start work. Open the reel browser with **File > Reel Browser...** or **Cmd+R**. Its **Open From File...** button opens a reel from disk.

TayPE autosaves when the transport is stopped. The [autosave timer](reels/README.md#autosave) starts with the first unsaved edit and keeps running during playback. **Save** creates an intentional checkpoint you can return to later: choose **File > Save Checkpoint...** or press **Cmd+S**.

Use **File > Manage Reel** to rename or duplicate the current reel, save it as a template, reveal it in Finder, or pack it.

Use [Reels](reels/README.md) for checkpoints, history, pack/unpack, thin reels, and upgrades.

## Recording

Choose an input on the track header or channel strip, arm the track, then press **Record**. Audio tracks record audio. Instrument tracks can host a VSTi at the front of the insert rack and record MIDI or rendered instrument output depending on the workflow.

Set up the interface, channel names and default routes in **Preferences →
Audio**. See [Audio Preferences and I/O Mapping](audio-preferences.md) for
multi-channel interfaces and missing-device recovery.

Right-click **Stop** to choose **Record Stop Mode**, which decides what pressing
Record again or Stop does during a take:

| Mode | Press Record again | Press Stop |
|---|---|---|
| **Return** | Keeps the take and returns to where it started. | Keeps the take and returns to where it started. |
| **Punch** | Keeps the take while playback carries on. | Keeps the take and stops at its end. |
| **Do-Over** | Scraps the take and starts recording again from the same place, with the count-in if you use one. | Keeps the take and stops at its end. |

In the Default key profile, `Z` stops the transport and gets you out of the current pass safely. In the Industry Standard Bruh profile, press **Cmd+.** instead.

Right-click **Record** to choose **Record Mode**:

- **Auto Punch** records a normal linear take and uses the braces as one punch
  window when Loop is enabled.
- **Comp** creates comp history with wrapped laps when Loop is enabled or one
  linear child take when it is not.
- **Dub** does the same with layered **Don't Comp** takes and adds live lap
  feedback when Loop is enabled.
- **Sooper-Looper** records your armed tracks one after another. It records one
  loop pass on a track, plays the loop once, then moves to the next armed track.
  Arm the tracks, set the loop braces and turn Loop on before you press Record.

## Playback

Use **Space** for Play/Stop and **P** for Play/Pause. Right-click **Play** to make Space pause instead of stop (Play/Stop Mode). You can edit while the transport is rolling, but edits that would risk the take are blocked until you stop. Recording is stricter: TayPE asks you to finish the pass before you change the timeline structure.

Play uses a very short anti-click ramp at the exact point where transport
starts. If you start in the silence before a note or drum hit, the ramp does not
move onto the attack, so the hit stays intact.

The ruler can show bars/beats or time. Marker shortcuts jump directly to numbered marker slots, and the marker buttons also move to loop braces even when loop playback is off.

## Importing Audio

Drag audio onto the timeline or use **File > Import > Import Audio...**. To add stems as new tracks, drag two or more audio files onto the Master lane or the space below it. TayPE adds one track per file above Master, names it after the file, and lines up the clips at the drop point. Imported audio is copied into the reel.

TayPE works at 48 kHz, whatever sample rate your interface uses. If imported audio has a different rate, TayPE converts the copy in the reel to 48 kHz.

If you have a folder of stems, choose **File > Import > Import Stems Folder...**. TayPE uses the audio files directly inside the folder, adds one track per file above Master, and lines up the clips at the playhead.

You can also drag the folder from Finder onto the timeline. The stems go onto new tracks above Master and line up where you drop the folder.

To turn a MIDI file into audio, you need a track with a VSTi or External MIDI Out. Move the playhead to where the part should start, then choose **File > Import > Import MIDI to Audio...**. Pick the track under **MIDI render track:**, click **OK**, then choose the file. TayPE adds the clip at the playhead and renders it through that track. See [Inserts](channel-strip/inserts.md) for setting up instruments and External MIDI Out.

## Editing

Select clips, split at the playhead, trim edges, drag clips between compatible tracks, adjust clip gain, and add fades. Splitting adds the current default clip fade at the new cut edges. Crossfades are created by overlapping clip edges where the clips can share the same lane.

MIDI clips open in the MIDI editor. ARA-only plug-ins open from a clip, not as normal inserts; choose the global provider from the **ARA2** menu first. Dual-mode ARA2 effects such as Melodyne can still load as ordinary inserts in non-ARA mode.

## The Channel Strip

Every track has a built-in strip: Trim, Preamp, Filters, EQ, Compressor, Inserts, Fader, Pan, Meter, and Output. The docked strip on the left follows the selected track, with its name, In/Out and buttons at the top. In the mixer, they sit below the fader. The mixer shows many strips at once and has its own width mode.

To show or hide the docked strip, press **I**, click the strip button at the far left of the ruler header, or choose **View > Channel Strip**.

Press **W** to switch the strip width. In the timeline it controls the docked strip. In the mixer or detached mixer it controls the mixer rack. TayPE remembers the two widths separately.

## App Scale

Use **View > UI Scale** or **Cmd+Option+- / Cmd+Option+=** to change the global app scale. This is separate from the strip width modes: scale changes the physical size of the interface; width mode changes how much of each strip is shown.

## Popup Help

Use **Help > Popup Help** or the help button in the transport bar to toggle hover help. When enabled, TayPE explains controls after a short hover. Help text shows the shortcuts from your active keyboard profile, and transport help updates when you change it. Routing selectors still reveal the full route on hover even when popup help is disabled.

## App Language

TayPE comes with language packs for the app. Choose a language from the Help menu or the welcome card. The change takes effect after you restart, and the restart notice appears in the new language.

The welcome card shows only current actions and live status, not roadmap or coming-soon notices.

The manual is in English. Use **Help > Read the Fine Manual** to open it in your browser, or the Help menu search field on macOS to search it in your browser.

## MIDI Monitor

Use the MIDI Monitor when you need to see what TayPE is receiving from controllers, keyboards, or virtual MIDI devices. It is useful for Mackie MCU setup, virtual instrument troubleshooting, and checking whether a device is sending the expected messages.

## Session Log

Use **Tools > Session Log** to see diagnostics for the current session. Filter by
severity or text, copy the rows currently shown, or reveal the underlying log
file in Finder when support asks for it. INFO rows are normal status and
things that worked; WARN and higher mean something is degraded or has failed. Extra detail is off by default. Turn on **Log debug messages** in
**Preferences > General** only while you are reproducing a problem.

If TayPE opens an **Audio Engine Offline** dialog, the audio interface has not
started, or has stopped sending or receiving sound. Playback, recording and live
input monitoring are off until it comes back. Your MON settings are left as they
are, so monitoring comes back by itself when the device does.

Closing the laptop lid is a common cause. If the same device is still available
when you open the lid, TayPE tries to resume it without changing your audio
settings. If the dialog is still showing, open **Preferences** and press
**Apply Audio Changes** even if you have not changed anything. That reopens
the current device. **Submit Feedback** sends the failure details for
investigation.

If a preferred device is unplugged, TayPE keeps running on whatever is still
available. It labels the missing device as unplugged and shows the fallback it
is using. Channel mapping and master routing stay locked until the preferred
device returns, or until you choose an available device and apply it. That can
be the fallback itself. You do not need to plug the missing
device back in first.

## Control Surfaces

TayPE supports Mackie MCU-style control surfaces, focused X-Touch One workflows, and CM Labs MotorMix in Pro Tools/HUI mode. See [Control Surfaces](control-surfaces.md) for banking, selected-track control, MotorMix setup, and monitor/select behaviour.

The built-in **Korg nanoKONTROL Studio** profile keeps the familiar MCU transport layout while its SEL buttons toggle monitoring. The **Behringer X-Touch One** profile is built for a selected-track workflow: its single motor fader follows the focused virtual strip, the channel buttons select the previous or next virtual strip, and the hardware Master path focuses and controls TayPE's master fader. **CM Labs MotorMix (Pro Tools/HUI Mode)** covers the eight faders, strip buttons, transport, banking, LEDs, motor faders, and basic scribble-strip labels without a custom MCU profile. To bank multiple MCU surfaces together, give them the same Group value and order them by Slot in Control Surface Preferences. **Clear Solo** clears all solo states.

To create a custom MCU profile, copy the **Default Transport Template** from TayPE's Control Surfaces folder, rename the copy to end in `.json`, then edit the JSON mapping.

## Stem Splitter

Stem Splitter splits an audio clip into musical stems. It needs a one-time download first: choose **Tools > Stem Splitter Setup**, click **Download Stem Splitter** and accept the model licence. Stem splitting needs a Mac with Apple silicon. See [Stem Splitter](stem-splitter.md) for model setup, render flow, and failure cases.

## TONE3000

The NAM profile browser works with your local profiles and can search and download from TONE3000. See [TONE3000 and NAM Profiles](tone3000.md) for profile storage, sign-in, package downloads, and loading profiles into the preamp.

## Licensing

TayPE uses a trustware licence model. If TayPE becomes part of how you make music, buy a perpetual licence. See [Licensing](licensing.md).
