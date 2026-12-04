"""Prepare the current local paper texture, preserving source pixels and provenance.

Standard-library frontend asset tooling only. Does not generate retired corner art.
"""
from pathlib import Path
from urllib.request import Request, urlopen
import struct
import zlib

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'frontend-mockup/assets/backgrounds'


def add_text_chunk(png, key, value):
    data = key.encode() + b'\0' + value.encode('latin-1')
    kind = b'tEXt'
    chunk = struct.pack('>I',len(data)) + kind + data + struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
    return png[:-12] + chunk + png[-12:]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    source = 'https://www.transparenttextures.com/patterns/paper-fibers.png'
    png = urlopen(Request(source, headers={'User-Agent':'Abhash asset preparation'}), timeout=20).read()
    for key,value in {
      'Source':source,
      'Author':'Heliodor jalba / Subtle Patterns',
      'Origin':'https://www.toptal.com/designers/subtlepatterns/paper-fibers/',
      'License':'CC BY-SA 3.0: https://creativecommons.org/licenses/by-sa/3.0/',
      'Description':'Paper Fibers via Transparent Textures. Pixel data unchanged; provenance metadata added. Displayed as a very light, corner-masked CSS layer. Retrieved 3 December 2026.',
    }.items():
        png=add_text_chunk(png,key,value)
    (OUT/'paper-fibers.png').write_bytes(png)
    print('Prepared the current local paper-fibre PNG; no retired corner SVGs generated.')


if __name__ == '__main__':
    main()
