"""Prepare eight attributed Storyset Amico SVG scenes for the Abhash website.

Uses only the standard library. Keeps original geometry and skin colours,
replaces the original purple accent/ink with Abhash colours, and rounds
geometry to two decimal places. Each shipped SVG embeds its provenance.
"""
from hashlib import sha256
from pathlib import Path
from urllib.request import Request, urlopen
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'frontend-mockup/assets/illustrations'
SCENES = {
    'doctors': ('4698/Doctors-(1)_Mesa-de-trabajo-1.svg', '#173d8f'),
    'online-doctor': ('8135/Online-Doctor_Mesa-de-trabajo-1.svg', '#173d8f'),
    'medical-prescription': ('47030/Medical-Prescription_Mesa-de-trabajo-1.svg', '#147d68'),
    'medicine': ('6285/Medicine_Mesa-de-trabajo-1.svg', '#173d8f'),
    'hospital-patient': ('55191/Hospital-Patient_Mesa-de-trabajo-1.svg', '#147d68'),
    'medical-care': ('35500/Medical-Care_Mesa-de-trabajo-1.svg', '#147d68'),
    'pharmacist': ('16922/Pharmacist_Mesa-de-trabajo-1.svg', '#147d68'),
    'health-professional-team': ('4637/Health-Professional-Team_Mesa-de-trabajo-1.svg', '#173d8f'),
}
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)


def prepare(name, path, accent):
    source = 'https://stories.freepiklabs.com/storage/' + path
    raw = urlopen(Request(source, headers={'User-Agent': 'Abhash asset preparation'}), timeout=30).read()
    svg = ET.fromstring(raw)
    for element in svg.iter():
        tag = element.tag.split('}')[-1]
        if tag in {'script', 'foreignObject', 'image', 'use'}:
            raise ValueError(f'Unexpected SVG element: {tag}')
        for attr, value in list(element.attrib.items()):
            if attr.lower().startswith('on') or 'href' in attr:
                raise ValueError(f'Unexpected SVG attribute: {attr}')
            value = re.sub('#ba68c8', accent, value, flags=re.I)
            value = re.sub('#263238', '#172b43', value, flags=re.I)
            if attr in {'d', 'points', 'transform', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry'}:
                value = re.sub(r'-?\d+\.\d{3,}', lambda m: f'{float(m[0]):.2f}'.rstrip('0').rstrip('.'), value)
            element.set(attr, value)
        element.tail = None
        if element.text and not element.text.strip():
            element.text = None
    metadata = ET.Element(f'{{{NS}}}metadata')
    metadata.text = (
        f'{name.replace("-", " ").title()} by Storyset / Freepik. '
        f'Source page: https://storyset.com/illustration/{name}/amico; '
        f'Original SVG: {source}; SHA256: {sha256(raw).hexdigest()}; '
        'License: https://storyset.com/terms, section 6, attribution required. '
        f'Adaptation: purple accent to {accent}, ink to #172b43; geometry rounded; skin tones retained. '
        'Retrieved 3 December 2026. No AI image generation.'
    )
    svg.insert(0, metadata)
    svg.attrib.pop('id', None)
    svg.set('width', '500')
    svg.set('height', '500')
    svg.set('viewBox', '0 0 500 500')
    OUT.mkdir(parents=True, exist_ok=True)
    target = OUT / f'{name}.svg'
    ET.ElementTree(svg).write(target, encoding='utf-8', xml_declaration=False)
    print(name, target.stat().st_size)


if __name__ == '__main__':
    for name, args in SCENES.items():
        prepare(name, *args)
