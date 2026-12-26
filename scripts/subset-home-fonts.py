#!/usr/bin/env python3
"""Subset Source Han Serif for homepage title and script glyphs."""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "src/pages/index.astro").read_text(encoding="utf-8")
TITLE_FONT = Path("/tmp/fonts/OTF/SimplifiedChinese/SourceHanSerifSC-SemiBold.otf")
SCRIPT_FONT = Path("/tmp/fonts/OTF/SimplifiedChinese/SourceHanSerifSC-Regular.otf")
OUT_TITLE = ROOT / "public/home/font/title.woff2"
OUT_SCRIPT = ROOT / "public/home/font/script.woff2"
PYFT = Path.home() / ".local/bin/pyftsubset"


def strip_tags(text: str) -> str:
    return re.sub(r"<[^>]+>", "", text)


def collect_title_text(html: str) -> str:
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
    return strip_tags("".join(chunks))


def collect_script_text(html: str) -> str:
    sheets = re.findall(r'<div class="sheet"[^>]*>(.*?)</div>', html, re.S)
    return strip_tags("".join(sheets))


def charset(text: str) -> str:
    extra = " ¥$.,:;!?/·—-–_()[]{}%+*=#@&'\"<>，。、；：？！“”‘’（）【】《》…　0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    chars = sorted(set(text + extra))
    return "".join(chars)


def subset(src: Path, dest: Path, text: str) -> None:
    unicodes = ",".join(f"U+{ord(ch):04X}" for ch in charset(text) if ord(ch) >= 32)
    cmd = [
        str(PYFT if PYFT.exists() else "pyftsubset"),
        str(src),
        f"--output-file={dest}",
        "--flavor=woff2",
        f"--unicodes={unicodes}",
        "--layout-features=*",
        "--glyph-names",
        "--symbol-cmap",
        "--legacy-cmap",
        "--notdef-glyph",
        "--notdef-outline",
        "--recommended-glyphs",
        "--name-IDs=*",
        "--name-legacy",
        "--name-languages=*",
    ]
    subprocess.check_call(cmd)


def main() -> int:
    if not TITLE_FONT.exists() or not SCRIPT_FONT.exists():
        print("missing Source Han Serif OTF", file=sys.stderr)
        return 1
    title_text = collect_title_text(HTML)
    script_text = collect_script_text(HTML)
    subset(TITLE_FONT, OUT_TITLE, title_text)
    subset(SCRIPT_FONT, OUT_SCRIPT, script_text)
    print("title chars", len(set(title_text)), "script chars", len(set(script_text)))
    print("wrote", OUT_TITLE, OUT_TITLE.stat().st_size)
    print("wrote", OUT_SCRIPT, OUT_SCRIPT.stat().st_size)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
