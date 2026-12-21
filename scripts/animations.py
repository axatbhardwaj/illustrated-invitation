"""Export the trusted local gallery and one self-contained HTML player per study."""

import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "assets"
GALLERY = ROOT / "animations"


def bundle(destination):
    page = (GALLERY / "index.html").read_text(encoding="utf-8")
    keys = re.findall(r'<option value="([a-z][a-z0-9-]*)"', page)
    if not keys or len(set(keys)) != len(keys) or "index" in keys:
        raise ValueError("Check scene names in the gallery")

    def inline(match):
        path = (GALLERY / match[1]).resolve()
        if not path.is_relative_to(ROOT) or path.suffix != ".js":
            raise ValueError("Expected a local painter script")
        code = path.read_text(encoding="utf-8")
        code = re.sub(r"</(?=script)", r"<\\/", code, flags=re.I)
        return "<script>\n" + code + "\n</script>"

    page = re.sub(r'<script src="([^"]+)"></script>', inline, page)
    styles = (GALLERY / "gallery.css").read_text(encoding="utf-8")
    page = page.replace('<link rel="stylesheet" href="gallery.css">', f"<style>{styles}</style>")
    if '<script src=' in page or '<link rel="stylesheet"' in page:
        raise ValueError("Unbundled gallery resource")

    destination.mkdir(parents=True)
    (destination / "index.html").write_text(page, encoding="utf-8")
    for key in keys:
        player = page.replace("<body>", f'<body data-scene="{key}">', 1)
        (destination / f"{key}.html").write_text(player, encoding="utf-8")
    print(f"Exported the gallery and {len(keys)} animation players to {destination}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="New folder for the HTML files")
    try:
        bundle(parser.parse_args().destination)
    except (OSError, ValueError) as error:
        parser.error(str(error))
