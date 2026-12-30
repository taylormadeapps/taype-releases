#!/usr/bin/env python3
"""Render the product locales, pricing and release-dependent licensing pages."""

import argparse
import hashlib
import re

from render_community import ROOT
from render_landing import render as render_landing
from render_licensing import catalogue, product_copy, licensing_pages, render_text


SOURCE = ROOT / "product/index.html"
SCRIPT = ROOT / "assets/site.js"
HOME = ROOT / "index.html"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check generated output without writing")
    args = parser.parse_args()
    entries = catalogue()
    product, script = product_copy(SOURCE.read_text(encoding="utf-8"), SCRIPT.read_text(encoding="utf-8"), entries)
    digest = hashlib.sha256(script.encode("utf-8")).hexdigest()[:8]
    product, count = re.subn(r'/assets/site\.js\?v=[a-f0-9]+', f'/assets/site.js?v={digest}', product)
    if count != 1:
        raise ValueError("Expected one versioned site.js reference")
    outputs = licensing_pages(entries, product)
    outputs[SCRIPT] = script
    outputs[HOME] = render_landing(HOME.read_text(encoding="utf-8"), licence=entries["en-gb"])
    footer = {"footer-label": entries["en-gb"]["footerLabel"]}
    outputs[HOME] = render_text(outputs[HOME], footer)
    for section in ("cookies", "made-in-taype", "privacy", "ruminant-audio-works", "site-data", "terms"):
        page = ROOT / section / "index.html"
        outputs[page] = render_text(page.read_text(encoding="utf-8"), footer)
    outputs[SOURCE] = render_landing(product, product=True, licence=entries["en-gb"])
    for locale in entries:
        if locale != "en-gb":
            outputs[ROOT / locale / "index.html"] = outputs[SOURCE]

    stale = [path for path, text in outputs.items() if not path.exists() or path.read_text(encoding="utf-8") != text]
    if args.check and stale:
        raise SystemExit("Run scripts/render_site_locales.py to refresh: " + ", ".join(str(p.relative_to(ROOT)) for p in stale))
    for path in stale:
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_text(outputs[path], encoding="utf-8")


if __name__ == "__main__":
    main()
