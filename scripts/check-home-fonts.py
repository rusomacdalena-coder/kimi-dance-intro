#!/usr/bin/env python3
"""Check homepage Source Han Serif subset coverage."""
from pathlib import Path
import re
import sys

from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "src/pages/index.astro").read_text(encoding="utf-8")


def cmap(path: Path) -> set[str]:
    font = TTFont(path)
    table = font.getBestCmap() or {}
    return {chr(code) for code in table}


def strip_tags(text: str) -> str:
    return re.sub(r"<[^>]+>", "", text)


def needed_title(html: str) -> set[str]:
    chunks = []
    chunks += re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S)
    chunks += re.findall(r"<h2[^>]*>(.*?)</h2>", html, re.S)
    chunks += re.findall(r'<p class="half"[^>]*>(.*?)</p>', html, re.S)
    chunks += re.findall(r'<p class="h"[^>]*>(.*?)</p>', html, re.S)
    chunks += re.findall(r"<li><a [^>]*><b>(.*?)</b>", html)
    chunks += re.findall(r'<span class="rh-t">.*?</span><b>(.*?)</b>', html)
    chunks += re.findall(r"<h3>(.*?)</h3>", html)
    chunks += re.findall(r'<p class="plan-price"><b>(.*?)</b>', html)
    chunks += re.findall(r'<p class="addon-price"><b>(.*?)</b>', html)
    chunks += re.findall(r'<aside class="faq-wx"[\s\S]*?<b>(.*?)</b>', html)
    chunks += re.findall(r'<div class="wx-card"[\s\S]*?<b>(.*?)</b>', html)
    text = strip_tags("".join(chunks))
    return {ch for ch in text if not ch.isspace()}


def needed_script(html: str) -> set[str]:
    sheets = re.findall(r'<div class="sheet"[^>]*>(.*?)</div>', html, re.S)
    text = strip_tags("".join(sheets))
    return {ch for ch in text if not ch.isspace()}


def main() -> int:
    title = cmap(ROOT / "public/home/font/title.woff2")
    script = cmap(ROOT / "public/home/font/script.woff2")
    miss_title = sorted(needed_title(HTML) - title)
    miss_script = sorted(needed_script(HTML) - script)
    print("title missing:", "".join(miss_title) or "(none)")
    print("script missing:", "".join(miss_script) or "(none)")
    return 1 if miss_title or miss_script else 0


if __name__ == "__main__":
    raise SystemExit(main())
