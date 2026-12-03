"""Fetch the official DrawKit collection artwork and prepare a local PNG.

The advertised source-pack ZIP is unavailable. This uses the collection's
public, transparent cover artwork, without claiming to contain its SVG pack.
Requires Pillow only when preparing the asset; viewing needs no Python packages.
"""
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image, PngImagePlugin

ROOT = Path(__file__).resolve().parents[2]
SOURCE = 'https://cdn.prod.website-files.com/682d1c6b3c16bb956eafd6aa/682d1c6b3c16bb956eafdc0d_Cv_drawkit_Health%20%26%20Medical%20Illustrations-min.avif'
ORIGIN = 'https://www.drawkit.com/illustrations/health-medical-illustrations'


def main():
    data = urlopen(Request(SOURCE, headers={'User-Agent': 'Abhash asset preparation'}), timeout=30).read()
    artwork = Image.open(BytesIO(data)).convert('RGBA')
    metadata = PngImagePlugin.PngInfo()
    metadata.add_text('Source', SOURCE)
    metadata.add_text('Collection', ORIGIN)
    metadata.add_text('Author', 'DrawKit / DesignStripe')
    metadata.add_text('License', 'https://www.drawkit.com/license')
    metadata.add_text('Description', 'Official transparent collection artwork; AVIF converted to PNG without compositional edits. Not AI-generated.')
    target = ROOT / 'frontend-mockup/assets/illustrations/drawkit-care-team.png'
    target.parent.mkdir(parents=True, exist_ok=True)
    artwork.save(target, optimize=True, pnginfo=metadata)
    print(f'{target.relative_to(ROOT)}: {artwork.width} x {artwork.height}; {target.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
