"""Prepare local, attributed medical corner art and a paper texture.

SVG artwork composes real Lucide paths. PNG source pixels are retained verbatim;
only textual provenance chunks are added. No generated noise or image filters.
"""
from copy import deepcopy
from pathlib import Path
from urllib.request import Request, urlopen
import struct
import zlib
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'frontend-mockup/assets/backgrounds'
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)


def load_icon(name):
    source = f'https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/{name}.svg'
    raw = urlopen(Request(source, headers={'User-Agent': 'Abhash asset preparation'}), timeout=20).read()
    return list(ET.fromstring(raw))


def cluster(corner, icons, paths):
    svg = ET.Element(f'{{{NS}}}svg', {'width':'280','height':'280','viewBox':'0 0 280 280','fill':'none'})
    metadata = ET.SubElement(svg, f'{{{NS}}}metadata')
    metadata.text = 'Original Abhash corner composition using Lucide Static 0.468.0 paths; ISC / Feather MIT notices in ../lucide-LICENSE.md. Source: https://lucide.dev. Blue #173d8f and jade #147d68. Decorative geometry, no AI generation.'
    defs = ET.SubElement(svg, f'{{{NS}}}defs')
    positions = {'top-left':('0','0','100%','100%'), 'top-right':('100%','0','0','100%'), 'bottom-left':('0','100%','100%','0'), 'bottom-right':('100%','100%','0','0')}
    x1,y1,x2,y2 = positions[corner]
    gradient = ET.SubElement(defs, f'{{{NS}}}linearGradient', {'id':'fade','x1':x1,'y1':y1,'x2':x2,'y2':y2})
    ET.SubElement(gradient, f'{{{NS}}}stop', {'offset':'0','stop-color':'white'})
    ET.SubElement(gradient, f'{{{NS}}}stop', {'offset':'.65','stop-color':'white','stop-opacity':'.45'})
    ET.SubElement(gradient, f'{{{NS}}}stop', {'offset':'1','stop-color':'white','stop-opacity':'0'})
    mask = ET.SubElement(defs, f'{{{NS}}}mask', {'id':'corner-fade'})
    ET.SubElement(mask, f'{{{NS}}}rect', {'width':'280','height':'280','fill':'url(#fade)'})
    art = ET.SubElement(svg, f'{{{NS}}}g', {'mask':'url(#corner-fade)','opacity':'.24','stroke-width':'1','stroke-linecap':'round','stroke-linejoin':'round'})
    for name,x,y,size,rotation,color in icons:
        group = ET.SubElement(art, f'{{{NS}}}g', {'transform':f'translate({x} {y}) rotate({rotation} {size/2} {size/2}) scale({size/24})','stroke':color})
        for path in paths[name]:
            group.append(deepcopy(path))
    ET.ElementTree(svg).write(OUT / f'corner-{corner}.svg', encoding='utf-8', xml_declaration=False)


def add_text_chunk(png, key, value):
    data = key.encode() + b'\0' + value.encode('latin-1')
    kind = b'tEXt'
    chunk = struct.pack('>I',len(data)) + kind + data + struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
    return png[:-12] + chunk + png[-12:]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    names = ['stethoscope','pill','clipboard-check','heart-pulse','shield-check','briefcase-medical','hand-heart']
    paths = {name:load_icon(name) for name in names}
    blue,jade = '#173d8f','#147d68'
    layouts = {
      'top-left':[('stethoscope',-24,-5,140,-18,jade),('pill',139,24,60,18,blue),('clipboard-check',20,159,65,-12,blue)],
      'top-right':[('heart-pulse',155,-20,130,15,blue),('shield-check',70,105,65,-12,jade),('briefcase-medical',187,157,72,13,jade)],
      'bottom-left':[('hand-heart',-22,153,140,-12,jade),('briefcase-medical',45,45,78,-13,blue),('pill',158,188,62,20,blue)],
      'bottom-right':[('clipboard-check',160,151,138,15,blue),('heart-pulse',55,176,74,-15,jade),('stethoscope',189,28,77,14,jade)],
    }
    for corner,icons in layouts.items():
        cluster(corner, icons, paths)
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
    print('Prepared four medical corner SVGs and one local paper-fibre PNG.')


if __name__ == '__main__':
    main()
