"""Check the animation download without installing a browser or Node."""
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


class ExportTest(unittest.TestCase):
    def test_gallery_and_players(self):
        with tempfile.TemporaryDirectory() as work:
            folder = Path(work) / "studies"
            cmd = [sys.executable, ROOT / "scripts/animations.py", folder]
            subprocess.run(cmd, check=True)
            gallery = (folder / "index.html").read_text(encoding="utf-8")
            self.assertNotIn("<script src=", gallery)
            self.assertNotIn('rel="stylesheet"', gallery)
            self.assertIn("function paintDawn(", gallery)
            self.assertIn("function paintLanterns(", gallery)
            names = re.findall(r'<option value="([^"]+)"', gallery)
            self.assertEqual(len(names), 12)
            self.assertEqual({item.stem for item in folder.iterdir()}, {"index", *names})
            for name in names:
                player = (folder / (name + ".html")).read_text(encoding="utf-8")
                self.assertEqual(player, gallery.replace("<body>", f'<body data-scene="{name}">', 1))
            self.assertNotEqual(subprocess.run(cmd, capture_output=True).returncode, 0)
            self.assertEqual((folder / "index.html").read_text(encoding="utf-8"), gallery)


if __name__ == "__main__":
    unittest.main()
