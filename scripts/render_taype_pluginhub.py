#!/usr/bin/env python3
"""Render or check the PluginHub manifest for the plug-ins TayPE installs."""

import argparse
import json
import re
import tomllib
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "product/pluginhub.json"
TAYPE_RELEASE = ROOT / "release.toml"
VINTAGE_VOCODER_RELEASE = ROOT / "vintage-vocoder/release.json"
RELEASES = "https://github.com/taylormadeapps/taype-releases/releases"
TAYPE_DOWNLOAD_PAGE = "https://taype.ruminantaudioworks.com/product/#download"
VINTAGE_VOCODER_DOWNLOAD_PAGE = "https://taype.ruminantaudioworks.com/vintage-vocoder/#download"
# The names the plug-ins report to hosts, which PluginHub matches.
TAYPE_PLUGINS = ("Taype Rooms", "Ache-Delay", "T-Clipper", "Taype Drive", "Taype EQ", "Taype Comp")
VERSION = re.compile(r"\d+\.\d+\.\d+")


def render() -> str:
    taype_version = tomllib.loads(TAYPE_RELEASE.read_text(encoding="utf-8"))["release"]["version"]
    if not VERSION.fullmatch(taype_version):
        raise ValueError(f"Invalid TayPE release version in {TAYPE_RELEASE}: {taype_version!r}")
    vocoder = json.loads(VINTAGE_VOCODER_RELEASE.read_text(encoding="utf-8"))
    vocoder_version = vocoder["version"]
    if not VERSION.fullmatch(vocoder_version) or vocoder["tag"] != f"vintage-vocoder-v{vocoder_version}":
        raise ValueError(f"Invalid Vintage Vocoder release in {VINTAGE_VOCODER_RELEASE}")

    # TayPE's stock plug-ins carry TayPE's version and install only with TayPE.
    plugins = [{
        "name": name,
        "version": taype_version,
        "platform": "mac",
        "download_url": TAYPE_DOWNLOAD_PAGE,
        "release_notes_url": f"{RELEASES}/tag/v{taype_version}",
    } for name in TAYPE_PLUGINS]
    # TayPE also bundles Vintage Vocoder FX, but its entry follows the
    # standalone release (operator, 2026-12-08).
    plugins.append({
        "name": "Vintage Vocoder FX",
        "version": vocoder_version,
        "platform": "all",
        "download_url": VINTAGE_VOCODER_DOWNLOAD_PAGE,
        "release_notes_url": f"{RELEASES}/tag/{vocoder['tag']}",
    })
    return json.dumps({"vendor": "Ruminant Audio Works", "plugins": plugins}, indent=2) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Refuse a missing or stale manifest without writing")
    args = parser.parse_args()
    try:
        manifest = render()
    except (OSError, ValueError, KeyError, TypeError, tomllib.TOMLDecodeError) as error:
        parser.exit(1, f"Could not render the TayPE PluginHub manifest: {error}\n")
    if args.check:
        if not MANIFEST.exists() or MANIFEST.read_text(encoding="utf-8") != manifest:
            raise SystemExit(f"{MANIFEST} is missing or stale. Run scripts/render_taype_pluginhub.py")
        print("TayPE PluginHub manifest matches release.toml and vintage-vocoder/release.json")
        return
    MANIFEST.write_text(manifest, encoding="utf-8")
    print(f"Rendered {MANIFEST}")


if __name__ == "__main__":
    main()
