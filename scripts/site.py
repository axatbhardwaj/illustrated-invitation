"""Create a site or package the trusted invitation template for offline viewing."""

import argparse
import base64
import mimetypes
import re
import shutil
from html.parser import HTMLParser
from pathlib import Path


TEMPLATE = Path(__file__).resolve().parent.parent / "assets" / "template"
NAME = r"[A-Za-z0-9_-][A-Za-z0-9._-]*"
ASSET = re.compile(rf"assets/(?:{NAME}/)*{NAME}")
CSS_URL = re.compile(r"""url\(\s*(['"]?)([^'")]*?)\1\s*\)""", re.I)
JS_ASSET = re.compile(r"""(['"])((?:/?assets[/\\]|\.{1,2}[/\\])[^'"\r\n]*)\1""")
HTML_RESOURCE = re.compile(
    r"""<script\s+defer\s+src=["'](?P<script>[^"']+)["']\s*>\s*</script>"""
    r"""|<link\s+rel=["']stylesheet["']\s+href=["'](?P<css>[^"']+)["']\s*/?>"""
    r"""|(?P<prefix><img\b[^>]*?\ssrc=|<link\s+rel=["']icon["'][^>]*?\shref=)"""
    r"""["'](?P<image>[^"']+)["']""",
    re.I,
)


def checked(path: Path) -> Path:
    for part in (*reversed(path.parents), path):
        if part.is_symlink():
            raise ValueError(f"Symlinks are unsupported: {part}")
    return path


def user_path(path: Path) -> Path:
    # Accept system aliases such as macOS /tmp. Still refuse a linked leaf
    # and keep every resource inside a site subject to checked().
    if path.name in ("", ".."):
        raise ValueError("Choose a named file or folder")
    return checked(path.parent.resolve() / path.name)


class OfflineCheck(HTMLParser):
    """Catch common changes to template markup that bypass the inliner."""

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == "srcset":
                raise ValueError("Use one local image per img tag for offline export")
            if key in ("src", "poster") or (key == "href" and tag != "a"):
                if not (value or "").startswith(("data:", "#")):
                    raise ValueError(f"Unbundled {tag} {key}. Check the template format")


def new(destination: Path) -> None:
    source = checked(TEMPLATE)
    if destination.resolve().is_relative_to(source.resolve()):
        raise ValueError("Choose a destination outside the template")

    def entries(folder):
        for item in folder.iterdir():
            if item.name.startswith("."):
                continue
            checked(item)
            if item.is_dir():
                yield item
                yield from entries(item)
            elif item.is_file():
                yield item
            else:
                raise ValueError(f"Expected a regular file: {item}")

    items = list(entries(source))
    destination.mkdir(parents=True)
    for item in items:
        target = destination / item.relative_to(source)
        if item.is_dir():
            target.mkdir()
            continue
        with item.open("rb") as src, target.open("xb") as dst:
            shutil.copyfileobj(src, dst)


def offline(site: Path, output: Path) -> None:
    uses_fonts = False

    def read(name):
        return checked(site / name).read_text(encoding="utf-8")

    def embed(name):
        nonlocal uses_fonts
        if name.startswith(("#", "data:")):
            return name
        if not ASSET.fullmatch(name):
            raise ValueError(f"Expected a local asset: {name}")
        path = checked(site / name)
        if not path.is_file():
            raise ValueError(f"Missing asset: {name}")
        uses_fonts |= name.startswith("assets/fonts/")
        fallback = {".webp": "image/webp", ".woff2": "font/woff2"}
        mime = mimetypes.guess_type(name)[0] or fallback.get(
            path.suffix.lower(), "application/octet-stream"
        )
        data = base64.b64encode(path.read_bytes()).decode("ascii")
        return f"data:{mime};base64,{data}"

    def inline(match):
        if script := match["script"]:
            if not re.fullmatch(rf"{NAME}\.js", script):
                raise ValueError("Expected a root JavaScript file")
            js = JS_ASSET.sub(lambda m: m[1] + embed(m[2]) + m[1], read(script))
            js = re.sub(r"</(?=script)", r"<\\/", js, flags=re.I)
            return f"<script>\n{js}\n</script>"
        if css := match["css"]:
            if css != "style.css":
                raise ValueError("Expected style.css")
            style = CSS_URL.sub(lambda m: f'url("{embed(m[2])}")', read(css))
            style = re.sub(r"</(?=style)", r"<\\/", style, flags=re.I)
            return f"<style>\n{style}\n</style>"
        return match["prefix"] + '"' + embed(match["image"]) + '"'

    html = HTML_RESOURCE.sub(inline, read("index.html"))
    check = OfflineCheck()
    check.feed(html)
    check.close()
    if uses_fonts:
        fonts = checked(site / "assets/fonts")
        for notice in sorted(fonts.glob("*-OFL.txt")):
            name = notice.relative_to(site).as_posix()
            if not ASSET.fullmatch(name):
                raise ValueError("Invalid license filename")
            license_text = read(name).replace("-->", "--&gt;").replace("--!>", "--!&gt;")
            html += f"\n<!--\n{license_text}\n-->\n"
    with output.open("x", encoding="utf-8") as file:
        file.write(html)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    create = commands.add_parser("new", help="Copy the template into a new directory")
    create.add_argument("path", type=Path)
    package = commands.add_parser("offline", help="Write a new standalone HTML file")
    package.add_argument("site_dir", type=Path)
    package.add_argument("output", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "new":
            new(user_path(args.path))
        else:
            offline(user_path(args.site_dir), user_path(args.output))
    except (OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
