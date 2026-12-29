"""French draft of the TayPE 1.6.3 manual, for local review.

Run from the TayPE 1.x checkout with its normal PDF manual dependencies:
    ./Scripts/python-tooling.sh /path/to/docs-source/fr-fr/_pdf/edition.py OUTPUT.pdf

The Markdown and layout come from this directory's locale. The 1.x renderer
owns the page order, headings, link checks, figures and base print styles.
This edition uses Scripts/build-manual-pdf.py from TayPE commit 720d87aa.
"""

import argparse
import html
import importlib.util
import logging
from pathlib import Path
import re
import sys

from pydyf import Dictionary, String
from weasyprint import HTML

LAYOUT = Path(__file__).resolve().parent
TITLE = "TayPE 1.6.3 · Manuel d’utilisation"


def load_renderer():
    path = Path.cwd() / "Scripts" / "build-manual-pdf.py"
    if not path.is_file():
        raise FileNotFoundError(f"Run from a TayPE 1.x checkout containing {path.name}")
    spec = importlib.util.spec_from_file_location("taype_manual", path)
    renderer = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = renderer
    spec.loader.exec_module(renderer)
    renderer.MANUAL = LAYOUT.parent
    return renderer


def french_document(manual):
    pages = manual.read_summary()
    renderer = manual.ManualRenderer(pages)
    sections = []
    contents = []
    for page in pages:
        section = renderer.render(page)
        # Use the page ID for section-specific table widths and pagination.
        sections.append(section.replace('<section class="', f'<section class="{page.anchor} ', 1))
        contents.append(
            f'<li class="depth{page.depth}"><a href="#{page.anchor}">{html.escape(page.title)}</a></li>'
        )
    renderer.check()
    body = re.sub(
        r'<p>([^<\n]*?:)</p>\s*<table>', r'<p class="table-label">\1</p><table>', "".join(sections)
    )
    style = (LAYOUT / "print.css").read_text(encoding="utf-8")
    return f"""<!doctype html>
<html lang="fr-FR"><head><meta charset="utf-8"><title>{TITLE}</title>
<style>{manual.STYLE}\n{style}</style></head><body>
<div class="cover"><div class="edition-name">{TITLE}</div>
<div class="name">TayPE</div><div class="kind">Manuel d’utilisation</div>
<div class="edition">Version 1.6.3<br>25 décembre 2026</div></div>
<div class="contents"><h1>Sommaire</h1><ul>{"".join(contents)}</ul></div>
{body}</body></html>"""


def finish_pdf(document, pdf):
    # PDFKit fails to resolve some named destinations in a large name tree.
    # Use the renderer's exact page and coordinates directly for each link.
    names = pdf.catalog["Names"]["Dests"]["Names"]
    destinations = {key.string: value for key, value in zip(names[::2], names[1::2])}
    for obj in pdf.objects:
        if isinstance(obj, Dictionary) and obj.get("Subtype") == "/Link" and "Dest" in obj:
            obj["Dest"] = destinations[obj["Dest"].string]
    pdf.info["Author"] = String("Ruminant Audio Works")
    pdf.info["Subject"] = String(f"{TITLE} en français")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    output = parser.parse_args().output
    if output.suffix.lower() != ".pdf" or output.exists():
        parser.error("Choose a new .pdf file for the French draft.")
    manual = load_renderer()
    warnings = manual.WarningCollector()
    logging.getLogger("weasyprint").addHandler(warnings)
    document = HTML(string=french_document(manual), base_url=str(manual.MANUAL)).render()
    data = document.write_pdf(finisher=finish_pdf)
    if warnings.messages:
        raise manual.ManualError("\n".join(warnings.messages))
    with output.open("xb") as target:
        target.write(data)
    print(f"{output} ({len(document.pages)} pages)")


if __name__ == "__main__":
    main()
