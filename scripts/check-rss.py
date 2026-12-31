"""Validate the Netlify prerender output after pnpm build."""

import re
from pathlib import Path
from xml.etree import ElementTree

SITE = "https://www.loesje.nl"


def check_feed(name, title, detail_path):
    path = Path("dist/rss") / name
    root = ElementTree.parse(path).getroot()
    channel = root.find("channel")
    if root.tag != "rss" or root.get("version") != "2.0" or channel is None:
        raise ValueError(f"{path}: expected an RSS 2.0 channel")
    if channel.findtext("title") != title or channel.findtext("link") != SITE:
        raise ValueError(f"{path}: unexpected channel title or site")
    if not channel.findtext("description", "").strip():
        raise ValueError(f"{path}: missing channel description")

    link = channel.find("{http://www.w3.org/2005/Atom}link[@rel='self']")
    if link is None or link.get("href") != f"{SITE}/rss/{name}":
        raise ValueError(f"{path}: incorrect feed URL")

    items = channel.findall("item")
    for item in items:
        url = item.findtext("link", "")
        if not re.fullmatch(re.escape(SITE + detail_path) + r"[^/?#\s]+", url):
            raise ValueError(f"{path}: invalid item link {url!r}")
    print(f"{path}: {len(items)} items")


check_feed("posts", "Loesje - Nieuws", "/over-loesje/nieuws/")
check_feed("posters", "Loesje - Posters", "/posters/")
