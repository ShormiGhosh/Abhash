"""Read-only checks for the judge-ready Abhash frontend; Python standard library only."""
import argparse
import ast
from hashlib import sha256
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import unquote
import xml.etree.ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
ROOT_FILES = {'README.md', 'USER_WORKFLOWS.md', 'LICENSE', '.gitignore', 'start-frontend.cmd', 'Abhash-Judges.zip'}
TOOLS = {'tools/verify_frontend.py', 'tools/serve_frontend.py', 'tools/start_frontend.ps1'}
SCREENS = {'home', 'screen', 'care', 'assistant', 'medicines', 'community', 'account',
           'pharmacies', 'pharmacy', 'dashboard', 'verify', 'referral', 'facilities',
           'help', 'pharmacist', 'staff', 'government'}
MODULES = {'app', 'bangladesh-map', 'browse', 'care', 'content', 'core', 'government-data',
           'government', 'home-cover', 'illustrations', 'media', 'medicines-data', 'pages',
           'places', 'portals', 'qr-code', 'roles', 'screening', 'site-config', 'walkthrough-data'}
SCREENSHOTS = {'home-en-desktop.png', 'pharmacist-en-desktop.png', 'staff-en-desktop.png',
               'government-en-desktop.png', 'referral-en-desktop.png', 'home-bn-mobile.png'}
LEGAL = {'assets/daisyui-LICENSE.md', 'assets/tailwindcss-LICENSE.md', 'assets/lucide-LICENSE.md',
         'assets/map-NOTICE.md', 'assets/fonts/manrope-LICENSE.md', 'assets/fonts/notosansbengali-LICENSE.md',
         'assets/brand/NOTICE.md', 'assets/backgrounds/NOTICE.md', 'assets/illustrations/NOTICE.md'}
FORBIDDEN_DIRS = {'backend', 'server', 'api', 'database', 'migrations', 'supabase', 'prisma',
                  'models', 'checkpoints', 'ai', 'llm', 'rag', 'functions', 'node_modules',
                  '.agents', '.impeccable'}
SERVICE_MARKERS = re.compile(
    r'\b(?:XMLHttpRequest|WebSocket|EventSource|sendBeacon|indexedDB|createServer|createConnection|createPool)\b'
    r'|\bnavigator\s*\.\s*serviceWorker\b|\bnew\s+(?:SharedWorker|Worker)\s*\('
    r'|\b(?:supabase|firebase|mongoose|sequelize|typeorm|prisma|onnxruntime|tensorflow|webllm)\s*\.'
    r'|\b(?:generateContent|embedContent|loadGraphModel|loadLayersModel)\s*\('
    r'|\bchat\s*\.\s*completions\b|\bInferenceSession\b'
    r'|\b(?:CREATE\s+TABLE|ALTER\s+TABLE|INSERT\s+INTO|SELECT\s+\*\s+FROM)\b', re.I)
PYTHON_IMPORTS = {
    'tools/verify_frontend.py': {'argparse', 'ast', 'hashlib', 'html.parser', 'json', 'os',
                                'pathlib', 're', 'sys', 'urllib.parse', 'xml.etree.ElementTree', 'zipfile'},
    'tools/serve_frontend.py': {'argparse', 'functools', 'http.server', 'pathlib'},
}


def permitted(relative):
    parts = Path(relative).parts
    if len(parts) == 1:
        return relative in ROOT_FILES
    if parts[0] == 'tools':
        return relative in TOOLS
    if parts[0] == 'source':
        return relative == 'source/styles.css'
    if parts[0] == 'docs':
        return len(parts) == 3 and parts[1] == 'screenshots' and parts[2] in SCREENSHOTS
    if parts[0] != 'frontend-mockup':
        return False
    name = '/'.join(parts[1:])
    return (name == 'index.html' or name in {f'{module}.js' for module in MODULES}
            or name in {f'views/{screen}.html' for screen in SCREENS}
            or name in LEGAL or name in {'assets/design.css', 'assets/icons.svg', 'assets/medical-pattern.svg',
                                         'assets/brand/abhash-logo.png', 'assets/backgrounds/paper-fibers.png',
                                         'assets/fonts/manrope.woff2', 'assets/fonts/notosansbengali.woff2'}
            or name in {f'assets/illustrations/{scene}.svg' for scene in ['doctors', 'online-doctor',
                        'medical-prescription', 'medicine', 'hospital-patient', 'medical-care',
                        'pharmacist', 'health-professional-team']})


def audit_repository(root):
    root = Path(root).resolve()
    errors, files, local_review_logs = [], [], []
    for directory, dirs, names in os.walk(root, followlinks=False):
        directory = Path(directory)
        dirs[:] = sorted(d for d in dirs if not (directory == root and d == '.git') and d != '__pycache__')
        for name in dirs:
            path = directory / name
            if path.is_symlink() or name.lower() in FORBIDDEN_DIRS:
                errors.append(f'{path.relative_to(root)}: prohibited directory or source symlink')
        for name in sorted(names):
            path = directory / name
            relative = path.relative_to(root).as_posix()
            if relative == '.artifacts/role-portals/server-final.log':
                local_review_logs.append(relative)
                continue
            files.append(relative)
            if path.is_symlink() or not permitted(relative):
                errors.append(f'{relative}: outside the approved frontend submission inventory')
                continue
            if path.suffix == '.js':
                text = path.read_text(encoding='utf-8')
                if SERVICE_MARKERS.search(text) or '/api/' in text:
                    errors.append(f'{relative}: prohibited service, database or inference primitive')
                for match in re.finditer(r'\bfetch\s*\(', text):
                    if relative != 'frontend-mockup/core.js' or not text[match.start():].startswith('fetch(`./views/${name}.html`)'):
                        errors.append(f'{relative}: only the fixed local view-template fetch is allowed')
                for reference in re.findall(r'(?:from\s*|import\s*)[\'"]([^\'"]+)[\'"]', text):
                    if not reference.startswith('./') or not (path.parent / reference).is_file():
                        errors.append(f'{relative}: nonlocal or missing module {reference}')
            if path.suffix == '.py':
                try:
                    tree = ast.parse(path.read_text(encoding='utf-8'))
                    for node in ast.walk(tree):
                        modules = [item.name for item in node.names] if isinstance(node, ast.Import) else [node.module or ''] if isinstance(node, ast.ImportFrom) else []
                        for module in modules:
                            if module not in PYTHON_IMPORTS.get(relative, set()):
                                errors.append(f'{relative}: nonapproved Python import {module}')
                except SyntaxError as error:
                    errors.append(f'{relative}: invalid Python: {error.msg}')
    preview = root / 'tools/serve_frontend.py'
    if preview.is_file():
        text = preview.read_text(encoding='utf-8')
        if 'partial(SimpleHTTPRequestHandler, directory=str(directory))' not in text or re.search(r'\bdef\s+(?:do_\w+|handle\w*|get|post|put|patch|delete)\s*\(', text):
            errors.append('tools/serve_frontend.py: only the standard static-file handler is permitted')
    return {'files': files, 'errors': errors, 'local_review_logs_excluded': local_review_logs}


def check_document_links(root):
    errors = []
    for path in root.glob('*.md'):
        text = re.sub(r'```.*?```', '', path.read_text(encoding='utf-8'), flags=re.S)
        references = re.findall(r'!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)', text)
        references += re.findall(r'<img\b[^>]*\bsrc="([^"]+)"', text)
        for reference in references:
            value = unquote(reference.strip('<>'))
            if re.match(r'^(?:https?:|mailto:|data:)', value):
                continue
            local, _, anchor = value.partition('#')
            target = (path.parent / local.split('?', 1)[0]).resolve() if local else path
            if not target.is_relative_to(root) or not target.exists():
                errors.append(f'{path.name}: broken local link {value}')
            elif anchor and target.suffix == '.md':
                headings = re.findall(r'^#{1,6}\s+(.+?)\s*#*$', target.read_text(encoding='utf-8'), re.M)
                if anchor not in {re.sub(r'[^\w\- ]', '', heading.lower()).replace(' ', '-') for heading in headings}:
                    errors.append(f'{path.name}: missing heading {value}')
    return errors


class ViewChecker(HTMLParser):
    def __init__(self, root, path, errors):
        super().__init__(convert_charrefs=True)
        self.root, self.path, self.errors = root, path, errors

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        def fail(message):
            self.errors.append(f'{self.path.relative_to(self.root)}: {message}')
        for name, value in pairs:
            if name.lower().startswith('on') or value and value.strip().lower().startswith('javascript:'):
                fail('executable inline event/URL')
            if name.lower() == 'formaction':
                fail('form submission overrides are prohibited')
        if tag in {'iframe', 'object', 'embed'}:
            fail('embedded external applications are prohibited')
        if tag == 'form' and (attrs.get('action') or attrs.get('method', 'get').lower() not in {'get', 'dialog'}):
            fail('application form submissions are prohibited')
        reference = attrs.get('src') if tag in {'img', 'script'} else attrs.get('href') if tag == 'link' else None
        if reference and not reference.startswith(('data:', 'blob:')):
            if reference.startswith(('http:', 'https:', '//')) or not (self.root / 'frontend-mockup' / reference.split('?', 1)[0]).is_file():
                fail(f'nonlocal or missing asset {reference}')
        if tag == 'a' and attrs.get('href', '').startswith('#/'):
            route = attrs['href'][2:].split('?', 1)[0]
            if route and route not in SCREENS:
                fail(f'unknown frontend route {route}')


def check_frontend(root):
    errors = []
    frontend = root / 'frontend-mockup'
    for required in ['README.md', 'USER_WORKFLOWS.md', 'LICENSE', 'start-frontend.cmd',
                     'source/styles.css', *TOOLS, 'frontend-mockup/index.html',
                     *[f'frontend-mockup/views/{screen}.html' for screen in SCREENS],
                     *[f'frontend-mockup/{module}.js' for module in MODULES],
                     *[f'frontend-mockup/{notice}' for notice in LEGAL]]:
        if not (root / required).is_file():
            errors.append(f'missing required file {required}')
    for path in frontend.rglob('*'):
        if not path.is_file() or path.suffix not in {'.html', '.css', '.svg', '.js'}:
            continue
        text = path.read_text(encoding='utf-8')
        if re.search(r'first[\s_-]*signs', text, re.I):
            errors.append(f'{path.relative_to(root)}: obsolete product branding')
        if path.suffix == '.html':
            ViewChecker(root, path, errors).feed(text)
        if path.suffix == '.css':
            for reference in re.findall(r'url\([\'"]?([^\)\'\"]+)', text):
                if not reference.startswith('data:') and not (path.parent / reference).is_file():
                    errors.append(f'{path.relative_to(root)}: missing CSS asset {reference}')
        if path.suffix == '.svg':
            try:
                for element in ET.fromstring(text).iter():
                    if element.tag.split('}')[-1].lower() in {'script', 'foreignobject', 'image'} or any(name.lower().startswith('on') for name in element.attrib):
                        errors.append(f'{path.relative_to(root)}: executable or embedded SVG content')
            except ET.ParseError:
                errors.append(f'{path.relative_to(root)}: invalid SVG')
    logo = frontend / 'assets/brand/abhash-logo.png'
    if logo.is_file() and sha256(logo.read_bytes()).hexdigest() != 'acfecbcb02b2a640753bc255664c4d28094d38b99769ef359f57916231e9f14a':
        errors.append('project logo differs from the supplied original')
    return errors


def check_package(root, files):
    package = root / 'Abhash-Judges.zip'
    if not package.is_file():
        return []
    errors = []
    expected = {'Abhash/' + file for file in files if file not in {'.gitignore', 'Abhash-Judges.zip'}}
    try:
        with ZipFile(package) as archive:
            names = archive.namelist()
            if len(names) != len(set(names)) or set(names) != expected:
                errors.append('judge ZIP inventory differs from the clean frontend submission')
            for name in set(names) & expected:
                if archive.read(name) != (root / name.removeprefix('Abhash/')).read_bytes():
                    errors.append(f'judge ZIP has stale content: {name}')
    except Exception as error:
        errors.append(f'judge ZIP could not be verified: {error}')
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--json', action='store_true')
    args = parser.parse_args()
    report = audit_repository(ROOT)
    report['errors'] += check_document_links(ROOT) + check_frontend(ROOT) + check_package(ROOT, report['files'])
    report['screens'] = len(SCREENS)
    report['package_checked'] = (ROOT / 'Abhash-Judges.zip').is_file()
    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    elif report['errors']:
        print('\n'.join(report['errors']))
    else:
        print(f'PASS: {len(report["files"])} files; 17 screens; local modules/assets; required licenses and original logo; documentation links.')
        print('No backend/database/AI implementation, service transport, credentials file, dependency stack or model artifact found in the approved submission source.')
        if report['package_checked']:
            print('Judge ZIP matches the verified files exactly; Git metadata and local configuration are excluded.')
        if report['local_review_logs_excluded']:
            print('One locked local preview log is excluded from the submission and judge ZIP.')
    return bool(report['errors'])


if __name__ == '__main__':
    sys.exit(main())
