# TayPE

**Old Skool. New Tricks.**

TayPE is a multitrack digital audio workstation for macOS built for musicians who want to finish records, not fight software. Modelled console tone built into the engine. WCAG 2.2 AA accessible. MCP native.

## Download

The [TayPE homepage](https://taype.ruminantaudioworks.com/) is the English
introduction. The [product page](https://taype.ruminantaudioworks.com/product/)
has the full walkthrough, language selector, pricing and download links.

Grab the latest release from the [Releases page](https://github.com/taylormadeapps/taype-releases/releases).

The website takes its displayed version and the matching **Release notes** link
from the installer URL in `assets/site.js`. The existing release procedure
updates that URL and the static installer links together.

Select **Details** beside “Includes 2 major versions of updates” on the homepage or either
pricing card to open the [Licensing](https://taype.ruminantaudioworks.com/licensing/)
page in the selected language. The page uses
`release.toml` to distinguish the current release from the next one. Edit `locales/licensing.json` for shared copy. The Era 1
example is historical and stays fixed. Run `scripts/render_site_locales.py`
after changing the release or copy, then run it with `--check` to check the
homepage, product pages, generated strings and licensing pages together.

`product/pluginhub.json` is the shared PluginHub feed. The six stock plug-ins
take TayPE's version from `release.toml`. Vintage Vocoder FX follows its
standalone release in `vintage-vocoder/release.json`. LaForge uses its own
desktop version and links to downloads and release notes on the MPC catalogue.

For each LaForge release, copy the verified `laforge/pluginhub.json` from
`raw-mpc-catalogue` to `scripts/laforge-pluginhub.json`. This local copy keeps
TayPE and Vintage Vocoder releases independent of network access. Regenerate
the feed with `python3 scripts/render_taype_pluginhub.py` and run the same
command with `--check` to catch stale output. Publish the copy and generated
feed together. PluginHub only needs the shared feed for LaForge.

**Requirements:** macOS 12+ (Monterey or later). Apple Silicon native with Intel support. VST3 plug-in hosting.

Try TayPE with every feature from day one. After 30 days, TayPE stays fully functional and regularly reminds you to buy a licence. No card or email signup required. Use TayPE alongside your existing DAW, or make the whole record here.

Linux and Windows interest lists:
[taype.ruminantaudioworks.com/other-platforms/](https://taype.ruminantaudioworks.com/other-platforms/).

## Vintage Vocoder

[Vintage Vocoder](https://taype.ruminantaudioworks.com/vintage-vocoder/) is the
restored Sonicism vocoder, available as a free standalone AU and VST3 for
Apple Silicon and Intel Macs running macOS 12 or later. Its product page
includes installation instructions and a six-mode quick-start guide.
Vintage Vocoder is free for personal and commercial use without a TayPE licence.

## Harmonculus

[Harmonculus](https://taype.ruminantaudioworks.com/harmonculus/) is an additive
resynthesis instrument in Early Access for macOS, Windows and Linux.
[Harmonculus for MPC](https://mpc.ruminantaudioworks.com/harmonculus/) is available
for supported Gen 1 and Gen 2 standalone Akai MPCs via RAW Catalogue, with ZIPs
for manual installation.
One Harmonculus licence covers all supported platforms.

The Harmonculus product page links to English desktop and MPC user guides.
Edit the templates, source locale and guide content under `harmonculus/`, then run
`python3 scripts/render_harmonculus.py`. Run it with `--check` to verify the
published HTML matches. The company showcase is maintained in the
[RAW website repository](https://github.com/taylormadeapps/raw-www).
Keep the company, Harmonculus and Vintage Vocoder pages on TayPE as complete
HTTP 200 pages. Their canonical links point to the matching pages on
`www.ruminantaudioworks.com`, as do the Harmonculus release history and both
guides. Keep all six out of the TayPE sitemap.
Each page tries to open its counterpart on `www` once per tab.
If the browser sends the visitor back, the TayPE copy stays usable even when
the old redirect drops the query string. Run
`node --test scripts/test_raw_redirect.mjs` after editing the redirect or
regenerating these pages.

The desktop release history uses the published Moonbase notes. The desktop
release workflow refreshes its data, HTML and `harmonculus/pluginhub.json` with
`python3 scripts/render_harmonculus.py --refresh-release-history --expected-version VERSION`.
Moonbase must list the matching macOS and Windows installers before the refresh.
PluginHub uses the manifest to check for updates, link to the desktop download
section and the release history, and file Harmonculus as a synth. Regular
rendering and `--check` use the saved data offline.

## Documentation

Full user guide and reference at [ruminant-audio-works.gitbook.io/taype](https://ruminant-audio-works.gitbook.io/taype/)

MCP Registry and local server setup instructions: [mcp/README.md](mcp/README.md)

## Community

- **Made in Taype:** [taype.ruminantaudioworks.com/made-in-taype](https://taype.ruminantaudioworks.com/made-in-taype/)
- **Community:** [r/taype](https://www.reddit.com/r/taype/)
- **Bug reports:** [GitHub Issues](https://github.com/taylormadeapps/taype-releases/issues/new?template=bug-report.md)
- **Feature requests:** [GitHub Issues](https://github.com/taylormadeapps/taype-releases/issues/new?template=feature-request.md)
- **Follow along:** [Instagram](https://instagram.com/ruminantaudioworks) / [YouTube](https://www.youtube.com/@ruminantaudioworks) / [Reddit](https://www.reddit.com/r/taype/) / [Bluesky](https://bsky.app/profile/ruminantaudioworks.bsky.social)
- **Get in touch:** [Contact form](https://docs.google.com/forms/d/e/1FAIpQLSeNeffSYAHaNKixSyw9ndouZAl80o2B_-yqo_LiuNYr-2e6Ow/viewform?usp=pp_url&entry.175803976=N/A) — choose TayPE, Vintage Vocoder, MPC Loader or Harmonculus, or leave Product at N/A for a general message. Email is optional.

## Pricing

| License | Standard price | Who |
|---------|-------|-----|
| Personal | €75 | Non-commercial use, including non-monetised publishing |
| Commercial | €150 | Commercial publishing, monetised releases and client work |

[Check your local price](https://taype.ruminantaudioworks.com/product/#pricing) in EUR or USD. Prices include tax. Your billing country determines the final price at checkout.

Both licences are perpetual and include the same features. Each licence covers 2 major versions. Your licence covers the current major version and the next one when it’s released. All updates to both major versions are included. Neither version expires. There is no subscription or annual payment. Later major upgrades are optional and discounted for existing licence holders. See [Licensing](https://taype.ruminantaudioworks.com/licensing/).

**Concessions:** For bulk licensing, education discounts, other ways to pay or help if the price is out of reach, email [concessions@ruminantaudioworks.com](mailto:concessions@ruminantaudioworks.com). We may be able to sort something out.

## About

TayPE is made by [Ruminant Audio Works](https://ruminantaudioworks.com).

*Make the record.*

## Homepage photography

The homepage and its social preview use [cottonbro studio’s rehearsal photograph](https://www.pexels.com/photo/a-band-rehearsing-inside-the-studio-7088378/).
The three panels in “Flow happens when the tools get out the way” use cottonbro studio’s
[vocalist](https://www.pexels.com/photo/a-woman-singing-with-her-eyes-closed-7088374/)
and [VU meters](https://www.pexels.com/photo/backlit-analog-meters-7087611/),
and Tima Miroshnichenko’s [handwritten score](https://www.pexels.com/photo/man-person-woman-hand-6670757/).
The [Pexels licence](https://www.pexels.com/license/) allows commercial use
and prohibits implying that the people pictured endorse TayPE.
