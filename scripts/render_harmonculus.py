#!/usr/bin/env python3
"""Render or check the Harmonculus product, licence and user guide pages."""

import argparse
import html
import json
import re
from pathlib import Path

from render_product_sections import render_product_sections


PRODUCT = Path(__file__).resolve().parents[1] / "harmonculus"
TOKEN = re.compile(r"\{\{([a-zA-Z0-9_.]+)\}\}")
PAGES = (PRODUCT / "index.html", PRODUCT / "eula/index.html")
GUIDE_DOWNLOADS = {
    "desktop": "../../#download",
    "mpc": "https://mpc.ruminantaudioworks.com/harmonculus/#download",
}
TAYPE_PREVIEW = """
        <a class="screen-link taype-preview" href="/product/">
            <img class="screen" src="/assets/img/screenshot-tape-machine-960.webp"
                 srcset="/assets/img/screenshot-tape-machine-640.webp 640w, /assets/img/screenshot-tape-machine-960.webp 960w, /assets/img/screenshot-tape-machine-1280.webp 1280w"
                 sizes="(max-width: 56rem) 92vw, 50vw" width="960" height="591" loading="lazy" decoding="async"
                 alt="{{product.taype.preview.alt}}">
        </a>"""


def guide_templates() -> dict[Path, str]:
    directory = PRODUCT / "guides"
    template = (directory / "index.template.html").read_text(encoding="utf-8")
    pages = {}
    for platform, download_url in GUIDE_DOWNLOADS.items():
        source = template.replace("{{guide.platform}}", platform)
        source = source.replace("{{guide.download_url}}", download_url)
        for key in ("title", "description"):
            source = source.replace("{{guide.page." + key + "}}", "{{guide." + platform + "." + key + "}}")
        for edition in GUIDE_DOWNLOADS:
            current = ' aria-current="page"' if edition == platform else ""
            source = source.replace("{{guide." + edition + ".current}}", current)
        content = (directory / platform / "content.html").read_text(encoding="utf-8")
        pages[directory / platform / "index.html"] = source.replace("{{guide.content}}", content.rstrip("\n"))
    return pages


def render() -> dict[Path, str]:
    catalogue = json.loads((PRODUCT / "locales/en-GB.json").read_text(encoding="utf-8"))
    if not all(isinstance(value, str) and value.strip() for value in catalogue.values()):
        raise ValueError("Every Harmonculus source-locale entry must be a nonempty string")

    templates = {page: page.with_name("index.template.html").read_text(encoding="utf-8") for page in PAGES}
    product_page = PRODUCT / "index.html"
    templates[product_page] = render_product_sections(
        templates[product_page],
        extra_footer_links='<a href="eula/">{{product.footer.eula}}</a>',
        taype_preview=TAYPE_PREVIEW,
    )
    templates.update(guide_templates())
    used_keys = {key for template in templates.values() for key in TOKEN.findall(template)}
    missing = used_keys - catalogue.keys()
    unused = catalogue.keys() - used_keys
    if missing or unused:
        raise ValueError(f"Harmonculus catalogue mismatch: missing={sorted(missing)}, unused={sorted(unused)}")

    values = {key: html.escape(value, quote=True) for key, value in catalogue.items()}
    pages = {page: TOKEN.sub(lambda match: values[match[1]], template) for page, template in templates.items()}
    if any("{{" in source or "}}" in source for source in pages.values()):
        raise ValueError("Unresolved Harmonculus template token")
    return pages


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Refuse stale generated HTML without writing")
    args = parser.parse_args()
    for page, source in render().items():
        if args.check:
            if page.read_text(encoding="utf-8") != source:
                raise SystemExit(f"{page} is stale. Run scripts/render_harmonculus.py")
        else:
            page.write_text(source, encoding="utf-8")
    print("Harmonculus product, licence and user guide pages match their sources")


if __name__ == "__main__":
    main()
