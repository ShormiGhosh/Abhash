"""Read-only checks for the Abhash static frontend. Uses Python's standard library."""
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
FRONTEND = ROOT / 'frontend-mockup'
MINIMUM_DATE = date(2026, 11, 26)
errors = []
checked = 0
forbidden_folders = {'node_modules', 'backend', 'server', 'api', 'database', 'migrations', 'models', 'dist', '__pycache__'}
forbidden_extensions = {'.ts', '.tsx', '.sql', '.prisma', '.db', '.sqlite', '.ipynb', '.onnx', '.pt', '.pkl', '.h5'}
allowed_extensions = {'.js', '.html', '.css', '.svg', '.png', '.md', '.woff2'}
known_routes = {'/', '/screen', '/care', '/assistant', '/medicines', '/community', '/account', '/pharmacies', '/pharmacy', '/dashboard', '/verify', '/referral', '/facilities', '/help', '/pharmacist', '/staff', '/government'}


def fail(path, message):
    errors.append(f'{path.relative_to(ROOT)}: {message}')


class ViewChecker(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.templates = set()

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if tag == 'template':
            name = attrs.get('id')
            if not name or name in self.templates:
                fail(self.path, 'missing or duplicate view-state ID')
            self.templates.add(name)
        for name, value in pairs:
            if name.lower().startswith('on'):
                fail(self.path, 'inline event handler')
            if value and value.strip().lower().startswith('javascript:'):
                fail(self.path, 'executable URL')
        reference = attrs.get('src') if tag in {'img', 'script'} else attrs.get('href') if tag == 'link' else None
        if reference and not reference.startswith(('data:', 'blob:')):
            if reference.startswith(('http:', 'https:', '//')):
                fail(self.path, 'remote runtime asset')
            elif not (FRONTEND / reference.split('?', 1)[0]).is_file():
                fail(self.path, f'missing asset {reference}')
        if tag == 'a' and attrs.get('href', '').startswith('#/'):
            route = attrs['href'][1:].split('?', 1)[0].split('#', 1)[0]
            if route not in known_routes:
                fail(self.path, f'unknown frontend route {route}')


if not FRONTEND.is_dir():
    errors.append('frontend-mockup folder missing')
else:
    for path in FRONTEND.rglob('*'):
        if path.is_dir():
            if path.name.lower() in forbidden_folders:
                fail(path, 'unexpected service, dependency, or generated directory')
            continue
        checked += 1
        if path.suffix.lower() in forbidden_extensions or path.name.startswith('.env') or path.name in {'package.json', 'package-lock.json', 'yarn.lock', 'pnpm-lock.yaml'}:
            fail(path, 'unexpected application/toolchain file')
        if path.suffix.lower() not in allowed_extensions:
            fail(path, 'unexpected file type')
        if path.suffix.lower() == '.woff2' and path.parent != FRONTEND / 'assets' / 'fonts':
            fail(path, 'font outside the approved local font directory')
        if path.suffix.lower() in {'.png', '.woff2'}:
            continue
        text = path.read_text(encoding='utf-8')
        if re.search(r'first[\s_-]*signs', text, re.I):
            fail(path, 'unexpected product branding')
        for value in re.findall(r'(?<![\d.])20\d{2}-\d{2}-\d{2}(?!\d)', text):
            try:
                if date.fromisoformat(value) < MINIMUM_DATE:
                    fail(path, f'content date before cutoff: {value}')
            except ValueError:
                fail(path, f'invalid content date: {value}')
        if path.suffix == '.js':
            for reference in re.findall(r'(?:from\s*|import\s*)[\'"]([^\'"]+)[\'"]', text):
                if not reference.startswith('./') or not (path.parent / reference).is_file():
                    fail(path, f'nonlocal or missing module {reference}')
            if re.search(r'\b(?:XMLHttpRequest|WebSocket|EventSource|sendBeacon)\b|\bfetch\s*\(\s*[\'"]https?://|/api/', text):
                fail(path, 'unexpected application-service request')
        if path.suffix == '.html':
            parser = ViewChecker(path)
            parser.feed(text)
        if path.suffix == '.css':
            for reference in re.findall(r'url\([\'"]?([^\)\'\"]+)', text):
                if reference.startswith('data:'):
                    continue
                if not (path.parent / reference).is_file():
                    fail(path, f'missing CSS asset {reference}')
    for name in ['home', 'screen', 'care', 'assistant', 'medicines', 'community', 'account', 'pharmacies', 'pharmacy', 'dashboard', 'verify', 'referral', 'facilities', 'help', 'pharmacist', 'staff', 'government', 'shell']:
        if not (FRONTEND / 'views' / f'{name}.html').is_file():
            errors.append(f'missing {name} view')

for path in [ROOT / 'README.md', ROOT / 'CHANGELOG.md', ROOT / 'LICENSE']:
    if not path.is_file():
        errors.append(f'missing {path.name}')

if errors:
    print('\n'.join(errors))
    sys.exit(1)
print(f'PASS: {checked} frontend files; 17 screens; local modules/assets; no application packages or service implementations.')
print('Branding and ISO content dates satisfy the Abhash release checks. Browser behavior requires a separate UI review.')
