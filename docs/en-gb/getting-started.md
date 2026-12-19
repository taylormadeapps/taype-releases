# Getting Started

The [TayPE download section](https://taype.ruminantaudioworks.com/product/#download)
shows the current macOS version beneath **Download now**. Open **Release notes**
to see what changed in that version.

On a phone, choose **On your phone? Email yourself the download link.** on
TayPE’s landing or product page. Enter your address and choose **Send links**.
The email takes you to the macOS download and explains the trustware evaluation.
No card or email signup is required to try TayPE.
RAW will not store your address or subscribe you to a mailing list. You can request two emails per address per product, followed by a 24-hour cooldown for that product. The email option appears only in the mobile layout.

TayPE opens into a working reel with a timeline, a transport, a selected track, and a channel strip. The aim is simple: get audio or MIDI onto tracks, shape it, and keep committing useful takes.

During launch, the splash screen stays in front of TayPE while startup finishes, shows the current build label in full (for example, `v1.2.0 · beta 1`), and leaves the front when you switch to another app.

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

## Checking for updates

Choose **Check for Updates** on Welcome or in **About TayPE**. If startup
checks are off, the prompt opens with **Check for updates on startup** selected.
Clear it to check just this once. **Don’t ask about startup again** then appears
unchecked. Select it if you want future manual checks to skip this prompt. Click
**Check for Updates** to run the check and save your choice. The close icon and
Escape dismiss the prompt without saving your choice.

With startup checks on, **Check for Updates** remains available in About TayPE.
To restore the Welcome button and the prompt, turn off **Check for updates on
startup** in **Preferences > General**.

When TayPE checks for an update, it sends its build and licence tier to the
update service. The service uses a temporary token derived from the connecting
IP address to count repeats within a UTC day. The daily counts contain no IP
addresses or tokens. See the [TayPE privacy notice](https://taype.ruminantaudioworks.com/privacy/).

## The Two Views

TayPE has two main work views:

- **Timeline**: record, edit, arrange, name tracks, work with clips, markers, and track states.
- **Mixer**: work across channel strips, inserts, faders, routing, sidechains, sends, and buses.

Use the View controls or shortcuts to move between them. The transport and focused track stay connected as you switch views.

## Reels

A reel is TayPE's session format. Use **File > New Reel**, **Open Reel**, or the reel browser to start work.

TayPE autosaves when the transport is stopped. The [autosave timer](reels/README.md#autosave) starts with the first unsaved edit and keeps running during playback. **Save** creates an intentional checkpoint you can return to later.

Use **File > Manage Reel** to rename or duplicate the current reel, save it as a template, reveal it in Finder, or pack it. **Save Checkpoint** is directly in the **File** menu.

Use [Reels](reels/README.md) for checkpoints, history, pack/unpack, thin reels, and upgrades.

## Recording

Choose an input on the track header or channel strip, arm the track, then press **Record**. Audio tracks record audio. Instrument tracks can host a VSTi on the first insert slot and record MIDI or rendered instrument output depending on the workflow.

Set up the interface, channel names and default routes in **Preferences →
Audio**. See [Audio Preferences and I/O Mapping](audio-preferences.md) for
multi-channel interfaces and missing-device recovery.

Right-click **Stop** to choose **Record Stop Mode**, which decides what pressing
Record again or Stop does during a take:

- **Return** commits the pass and returns to the pass start.
- **Punch** commits the pass and parks at the take end.
- **Do-Over** commits only long enough to remove the just-recorded pass, then restarts from the pass start.

`Z` is always the escape hatch. It stops transport and gets you out of the current pass safely.

Right-click **Record** to choose **Record Mode**:

- **Auto Punch** records a normal linear take and uses the braces as one punch
  window when Loop is enabled.
- **Comp** creates comp history with wrapped laps when Loop is enabled or one
  linear child take when it is not.
- **Dub** does the same with layered **Don't Comp** takes and adds live lap
  feedback when Loop is enabled.
- **Sooper-Looper** keeps the loop-required armed-track workflow.

## Playback

Use **Space** for Play/Stop and **P** for Play/Pause. Right-click **Play** to make Space pause instead of stop (Play/Stop Mode). Playback-safe edits can happen while the transport is rolling; edits that would risk the take are blocked until you stop. Recording is stricter: TayPE protects the active pass and asks you to finish it before changing the timeline structure.

Play uses a very short anti-click ramp at the exact point where transport
starts. Silence before a later note or drum hit does not move that ramp onto
the attack, so starting playback shortly before a hit leaves the hit intact.

The ruler can show bars/beats or time. Marker shortcuts jump directly to numbered marker slots, and the marker buttons also move to loop braces even when loop playback is off.

## Importing Audio

Drag audio onto the timeline or use **File > Import > Import Audio**. To add stems as new tracks, drag two or more audio files onto the Master lane or the space below it. TayPE adds one track per file above Master, names it after the file, and lines up the clips at the drop point. Imported audio is copied into the reel.

If imported media needs resampling, TayPE handles it during import or playback so the reel runs at the active sample rate.

If you have a folder of stems, choose **File > Import > Import Stems Folder**. TayPE uses the audio files directly inside the folder, adds one track per file above Master, and lines up the clips at the playhead.

You can also drag the folder from Finder onto the timeline. The stems go onto new tracks above Master and line up where you drop the folder.

## Editing

Select clips, split at the playhead, trim edges, drag clips between compatible tracks, adjust clip gain, and add fades. Splitting adds the current default clip fade at the new cut edges. Crossfades are created by overlapping clip edges where the clips can share the same lane.

MIDI clips open in the MIDI editor. ARA-only plug-ins open from a clip, not as normal inserts; choose the global provider from the **ARA2** menu first. Dual-mode ARA2 effects such as Melodyne can still load as ordinary inserts in non-ARA mode.

## The Channel Strip

Every track has a built-in strip: Trim, Preamp, Filters, EQ, Compressor, Inserts, Fader, Pan, Meter, and Output. The docked strip on the left follows the selected track. As in the mixer, its buttons, In/Out and name sit below the fader. The mixer shows many strips at once and has its own width mode.

To keep the master in view as well, press **Cmd+I**, Cmd-click the strip button at the far left of the ruler header, or choose **View > Master Strip**. The master strip docks on the right without selecting the master, and the button gets an orange outline. The two strips work on their own: click the button or press **I** to show or hide the track strip, Cmd-click it or press **Cmd+I** to show or hide the master strip, and keep both open if you like. The master strip stays on the master as you change the selection or open another reel. While it shows, selecting the master leaves the track strip empty, so the master never shows twice.

Use **W** to toggle the focused width context. In the timeline it controls both docked strips. In the mixer or detached mixer it controls the mixer rack. TayPE remembers those width choices separately.

## App Scale

Use **View > UI Scale** or **Cmd+Option+- / Cmd+Option+=** to change the global app scale. This is separate from the strip width modes: scale changes the physical size of the interface; width mode changes how much of each strip is shown.

## Popup Help

Use **Help > Popup Help** or the help button in the transport bar to toggle hover help. When enabled, TayPE explains controls after a short hover. Help text shows the shortcut currently assigned in your active keyboard profile, and transport help refreshes when that profile changes. Routing selectors still reveal the full route on hover even when popup help is disabled.

## App Language

TayPE ships with translated app language packs. Use the Help menu language selector or the welcome card language picker. Changing language takes effect after restart, and the restart notice appears in the newly selected language.

The welcome card keeps the startup surface to current actions and live status; it does not show roadmap or coming-soon notices.

The public GitBook manual is maintained for every shipped GitBook language. Use **Help > Read the Fine Manual** to open the matching docs language, or the Help menu search field on macOS to search the manual in your browser.

## MIDI Monitor

Use the MIDI Monitor when you need to see what TayPE is receiving from controllers, keyboards, or virtual MIDI devices. It is useful for Mackie MCU setup, virtual instrument troubleshooting, and checking whether a device is sending the expected messages.

## Session Log

Use **Tools > Session Log** to inspect current-session diagnostics. Filter by
severity or text, copy the rows currently shown, or reveal the underlying log
file in Finder when support asks for it. INFO rows are normal status and
successful lifecycle events; WARN and higher indicate degraded or failed
operation. Debug-level detail is off by default; enable **Log debug messages**
in Audio Preferences only for a measured diagnostic session.

If TayPE opens an **Audio Engine Offline** dialog, the selected audio device has
not started delivering the callbacks required to process sound, or an
established callback path has stopped. Playback, recording and live input
monitoring remain unavailable instead of running from an inaccurate software
clock. Your MON settings are left as they are, so monitoring comes back by
itself when the device does.

Closing the laptop lid is a common cause. If the same device is still available
when you open the lid, TayPE tries to resume it without changing your audio
settings. If the dialog is still showing, open **Preferences** and press
**Apply Audio Changes** even if you have not changed anything — that reopens
the current device. **Submit Feedback** sends the failure details for
investigation.

If a preferred device is unplugged, TayPE keeps running on whatever is still
available and labels the missing choice as unplugged with that live fallback.
Channel mapping and master routing stay locked until the preferred device
returns, or until you choose a device that is actually available — including
the live fallback itself — and apply it. You do not need to plug the missing
device back in first.

## Control Surfaces

TayPE supports Mackie MCU-style control surfaces, focused X-Touch One workflows, and CM Labs MotorMix in Pro Tools/HUI mode. See [Control Surfaces](control-surfaces.md) for banking, selected-track control, MotorMix setup, and monitor/select behaviour.

The built-in **Korg nanoKONTROL Studio** profile keeps the familiar MCU transport layout while its SEL buttons toggle monitoring. The **Behringer X-Touch One** profile is built for a selected-track workflow: its single motor fader follows the focused virtual strip, the channel buttons select the previous or next virtual strip, and the hardware Master path focuses and controls TayPE's master fader. **CM Labs MotorMix (Pro Tools/HUI Mode)** covers the eight faders, strip buttons, transport, banking, LEDs, motor faders, and basic scribble-strip labels without a custom MCU profile. To bank multiple MCU surfaces together, give them the same Group value and order them by Slot in Control Surface Preferences. **Clear Solo** clears all solo states.

To create a custom MCU profile, copy the **Default Transport Template** from TayPE's Control Surfaces folder, rename the copy to end in `.json`, then edit the JSON mapping.

## Stem Splitter

Stem Splitter uses bundled model support to split a source into musical stems when the feature is available on your Mac. See [Stem Splitter](stem-splitter.md) for model setup, render flow, and failure cases.

## TONE3000

The NAM profile browser can work with local profiles and TONE3000 search/download flows. See [TONE3000 and NAM Profiles](tone3000.md) for profile storage, sign-in, package downloads, and loading profiles into the preamp.

## Licensing

TayPE uses a trustware licence model. If TayPE becomes part of how you make music, buy a perpetual licence. See [Licensing](licensing.md).
