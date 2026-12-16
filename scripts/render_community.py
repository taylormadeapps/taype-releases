#!/usr/bin/env python3
"""Render the shared community section for TayPE-hosted product pages."""

import html
import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TOKEN = re.compile(r"\{\{([a-zA-Z0-9_.]+)\}\}")


def render() -> str:
    catalogue = json.loads((ROOT / "locales/community.en-GB.json").read_text(encoding="utf-8"))
    template = (ROOT / "templates/community.html").read_text(encoding="utf-8")
    if not all(isinstance(value, str) and value for value in catalogue.values()):
        raise ValueError("Every community source-locale entry must be a nonempty string")
    keys = set(TOKEN.findall(template))
    missing = keys - catalogue.keys()
    unused = catalogue.keys() - keys
    if missing or unused:
        raise ValueError(f"Community catalogue mismatch: missing={sorted(missing)}, unused={sorted(unused)}")
    if catalogue["follow.body"].count("{company}") != 1:
        raise ValueError("Community follow.body must contain exactly one {company} placeholder")
    values = {key: html.escape(value, quote=True) for key, value in catalogue.items()}
    values["follow.body"] = values["follow.body"].replace(
        "{company}", '<a href="https://www.ruminantaudioworks.com/">Ruminant Audio Works</a>'
    )
    rendered = TOKEN.sub(lambda match: values[match[1]], template)
    if "{{" in rendered or "}}" in rendered:
        raise ValueError("Unresolved community template token")
    return rendered
