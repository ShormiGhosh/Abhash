"""Read-only repository boundary and documentation checks; no service implementation."""
import argparse
import ast
from collections import Counter
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
IGNORED = {'.git', 'node_modules', '.agents', '.artifacts', '.playwright', '.playwright-cli',
           'playwright-report', 'test-results', '__pycache__'}
FORBIDDEN_DIRS = {'backend', 'server', 'api', 'database', 'migrations', 'supabase', 'prisma',
                  'hear-service', 'models', 'checkpoints', 'llm', 'rag', 'ai', 'functions'}
FORBIDDEN_EXTENSIONS = {'.sql', '.prisma', '.db', '.sqlite', '.sqlite3', '.ipynb', '.onnx',
                        '.pt', '.pth', '.pkl', '.pickle', '.h5', '.hdf5', '.safetensors',
                        '.ckpt', '.tflite', '.gguf', '.bin', '.ts', '.tsx', '.jsx', '.php',
                        '.go', '.rs', '.java', '.cs', '.rb', '.r'}
DEV_DEPENDENCIES = {'@tailwindcss/cli', 'tailwindcss', 'daisyui', '@playwright/test', '@axe-core/playwright'}
ROOT_FILES = {'AGENTS.md', 'README.md', 'USER_WORKFLOWS.md', 'PRODUCT.md', 'DESIGN.md',
              'CHANGELOG.md', 'LICENSE', '.gitignore',
              'package.json', 'package-lock.json', 'playwright.config.js', 'start-frontend.cmd', 'Abhash-Judges.zip'}
TOOLS = {'tools/check_frontend.py', 'tools/check_repository.py', 'tools/serve_frontend.py',
         'tools/start_frontend.ps1', 'tools/capture_screenshots.mjs',
         'tools/tests/frontend.spec.js', 'tools/tests/roles.spec.js',
         'tools/tests/test_repository_policy.py', 'tools/ui/styles.css',
         'tools/ui/prepare_care_scenes.py', 'tools/ui/prepare_paper_texture.py',
         'tools/ui/prepare_drawkit_archive.py'}
BROWSER_MODULES = {'app.js', 'bangladesh-map.js', 'browse.js', 'care.js', 'content.js',
                   'core.js', 'government-data.js', 'government.js', 'home-cover.js',
                   'illustrations.js', 'media.js', 'medicines-data.js', 'pages.js',
                   'places.js', 'portals.js', 'qr-code.js', 'roles.js', 'screening.js',
                   'site-config.js', 'walkthrough-data.js'}
SERVICE_MARKERS = re.compile(
    r'\b(?:XMLHttpRequest|WebSocket|EventSource|sendBeacon|indexedDB|createServer|createConnection|createPool)\b'
    r'|\bnavigator\s*\.\s*serviceWorker\b|\bnew\s+(?:SharedWorker|Worker)\s*\('
    r'|\b(?:supabase|firebase|mongoose|sequelize|typeorm|prisma|onnxruntime|tensorflow|webllm)\s*\.'
    r'|\b(?:generateContent|embedContent|loadGraphModel|loadLayersModel)\s*\('
    r'|\bchat\s*\.\s*completions\b|\bInferenceSession\b'
    r'|\b(?:CREATE\s+TABLE|ALTER\s+TABLE|INSERT\s+INTO|SELECT\s+\*\s+FROM)\b', re.I)
FORBIDDEN_PYTHON_MODULES = {'sqlite3', 'dbm', 'shelve', 'wsgiref', 'xmlrpc', 'http.client',
                            'socket', 'subprocess', 'multiprocessing'}


def audit_repository(root):
    root = Path(root).resolve()
    errors, files = [], []
    counts = Counter()

    def fail(path, message):
        errors.append(f'{path.relative_to(root).as_posix()}: {message}')

    for directory, dirs, names in os.walk(root, followlinks=False):
        directory = Path(directory)
        dirs[:] = sorted(d for d in dirs if not (d == '__pycache__' or directory == root and d in IGNORED))
        for name in dirs:
            path = directory / name
            if path.is_symlink():
                fail(path, 'source-directory symlinks are not allowed')
            if name.lower() in FORBIDDEN_DIRS:
                fail(path, 'backend, database, or AI directory is prohibited')
        for name in sorted(names):
            path = directory / name
            relative = path.relative_to(root).as_posix()
            files.append(relative)
            counts[path.suffix.lower() or '(no extension)'] += 1
            if path.is_symlink():
                fail(path, 'source-file symlinks are not allowed')
                continue
            if name.startswith('.env') or path.suffix.lower() in FORBIDDEN_EXTENSIONS:
                fail(path, 'prohibited environment, backend/database source, or model artifact')
            if path.parent == root and name not in ROOT_FILES:
                fail(path, 'unexpected root file; place permitted documentation or assets in their designated directories')
            parts = Path(relative).parts
            if len(parts) > 1 and parts[0] not in {'frontend-mockup', 'docs', 'tools', '.impeccable', '.github'}:
                fail(path, 'unexpected top-level directory')
            if parts[0] == 'tools' and relative not in TOOLS:
                fail(path, 'unapproved tool file; frontend tooling inventory must be reviewed explicitly')
            if parts[0] == '.impeccable' and path.suffix.lower() not in {'.md', '.json', '.png'}:
                fail(path, 'design metadata must not contain executable implementation')
            if parts[0] == '.github' and path.suffix.lower() not in {'.md', '.yml', '.yaml'}:
                fail(path, 'unexpected repository automation artifact')
            if path.suffix.lower() in {'.js', '.mjs', '.py', '.ps1', '.cmd', '.html', '.css'}:
                approved_browser = parts[0] == 'frontend-mockup' and (
                    len(parts) == 2 and name in BROWSER_MODULES or
                    relative == 'frontend-mockup/index.html' or
                    relative.startswith('frontend-mockup/views/') and path.suffix == '.html' or
                    relative in {'frontend-mockup/assets/design.css', 'frontend-mockup/assets/interaction.css'})
                if not (approved_browser or relative in TOOLS or relative in {'playwright.config.js', 'start-frontend.cmd'}):
                    fail(path, 'executable source outside the approved frontend/tool inventory')
            if name in {'package.json', 'package-lock.json'} and path.parent != root:
                fail(path, 'nested application packages are prohibited')
            if name in {'requirements.txt', 'pyproject.toml', 'Pipfile', 'Dockerfile', 'docker-compose.yml'}:
                fail(path, 'application/service environment is prohibited')
            if parts[0] == 'docs' and path.suffix.lower() not in {'.md', '.png', '.svg', '.json'}:
                fail(path, 'documentation may contain prose, diagrams, screenshots and reference artwork only')
            if path.suffix == '.js' and parts[0] == 'frontend-mockup':
                text = path.read_text(encoding='utf-8')
                if SERVICE_MARKERS.search(text):
                    fail(path, 'prohibited service, database or inference primitive')
                for match in re.finditer(r'\bfetch\s*\(', text):
                    permitted = relative == 'frontend-mockup/core.js' and text[match.start():].startswith('fetch(`./views/${name}.html`)')
                    if not permitted:
                        fail(path, 'only the fixed local view-template fetch is allowed')
                if re.search(r'(?:https?://[^\s\'"`]+/(?:api|v1)/|/api/)', text):
                    fail(path, 'application-service endpoint is prohibited')
            if path.suffix == '.py':
                try:
                    tree = ast.parse(path.read_text(encoding='utf-8'), filename=relative)
                    for node in ast.walk(tree):
                        modules = [a.name for a in node.names] if isinstance(node, ast.Import) else [node.module or ''] if isinstance(node, ast.ImportFrom) else []
                        for module in modules:
                            top = module.split('.')[0]
                            if any(module == banned or module.startswith(banned + '.') for banned in FORBIDDEN_PYTHON_MODULES):
                                fail(path, f'prohibited Python database/service module: {module}')
                            if top not in sys.stdlib_module_names and not (top == 'PIL' and relative == 'tools/ui/prepare_drawkit_archive.py') and top != 'check_repository':
                                fail(path, f'nonapproved Python import: {module}')
                            if module == 'http.server' and relative != 'tools/serve_frontend.py':
                                fail(path, 'HTTP tooling is reserved for the static preview helper')
                            if module == 'urllib.request' and not relative.startswith('tools/ui/prepare_'):
                                fail(path, 'network downloads are reserved for explicit artwork preparation')
                except SyntaxError as exc:
                    fail(path, f'invalid Python source: {exc.msg}')

    package_path = root / 'package.json'
    if package_path.is_file():
        package = json.loads(package_path.read_text(encoding='utf-8'))
        if any(package.get(key) for key in ['dependencies', 'optionalDependencies', 'peerDependencies']):
            fail(package_path, 'application dependencies are prohibited; only approved development dependencies are allowed')
        extras = set(package.get('devDependencies', {})) - DEV_DEPENDENCIES
        if extras:
            fail(package_path, f'nonapproved development dependencies: {", ".join(sorted(extras))}')
        if re.search(r'\b(?:next|vite|nodemon|uvicorn|gunicorn|supabase|prisma|flask|fastapi)\b', json.dumps(package.get('scripts', {})), re.I):
            fail(package_path, 'application/backend commands are prohibited')
    preview = root / 'tools/serve_frontend.py'
    if preview.is_file():
        text = preview.read_text(encoding='utf-8')
        if re.search(r'\bdef\s+(?:do_\w+|handle\w*|get|post|put|patch|delete)\s*\(', text):
            fail(preview, 'custom application request handlers are prohibited')
        if 'partial(SimpleHTTPRequestHandler, directory=str(directory))' not in text:
            fail(preview, 'preview must use the standard static-file handler')
    return {'errors': errors, 'files': files, 'extensions': dict(sorted(counts.items())),
            'excluded_local_directories': sorted(IGNORED)}


def check_document_links(root):
    errors = []
    for path in [*root.glob('*.md'), *root.glob('docs/**/*.md'),
                 *root.glob('frontend-mockup/**/*.md'), *root.glob('.impeccable/**/*.md')]:
        if not path.is_file() or path.relative_to(root).as_posix() == 'docs/reference/README-OLD.md':
            continue
        text = re.sub(r'```.*?```', '', path.read_text(encoding='utf-8'), flags=re.S)
        references = re.findall(r'!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)', text)
        references += re.findall(r'<img\b[^>]*\bsrc="([^"]+)"', text)
        for value in references:
            value = unquote(value.strip('<>'))
            if re.match(r'^(?:https?:|mailto:|data:)', value):
                continue
            local, _, anchor = value.partition('#')
            local = local.split('?', 1)[0]
            target = (path.parent / local).resolve() if local else path
            if not target.is_relative_to(root) or not target.exists():
                errors.append(f'{path.relative_to(root)}: broken local documentation link: {value}')
            elif anchor and target.suffix == '.md':
                headings = re.findall(r'^#{1,6}\s+(.+?)\s*#*$', target.read_text(encoding='utf-8'), re.M)
                slugs = {re.sub(r'[^\w\- ]', '', heading.lower()).replace(' ', '-') for heading in headings}
                if anchor not in slugs:
                    errors.append(f'{path.relative_to(root)}: missing Markdown heading: {value}')
    return errors


def check_readme_screenshots(root):
    manifest = root / 'docs/screenshots/manifest.json'
    readme = root / 'README.md'
    if not manifest.is_file() or not readme.is_file():
        return []
    expected = {capture['file'] for capture in json.loads(manifest.read_text(encoding='utf-8'))['captures']}
    text = re.sub(r'```.*?```', '', readme.read_text(encoding='utf-8'), flags=re.S)
    embedded = re.findall(r'!\[[^\]]*\]\(docs/screenshots/([^\s)]+\.png)\)', text)
    embedded += re.findall(r'<img\b[^>]*\bsrc=[\'"]docs/screenshots/([^\'"]+\.png)[\'"]', text)
    errors = []
    for name in sorted(expected - set(embedded)):
        errors.append(f'README.md: app screenshot is not embedded: {name}')
    for name in sorted(set(embedded) - expected):
        errors.append(f'README.md: app screenshot is absent from the capture manifest: {name}')
    for name, count in Counter(embedded).items():
        if count > 1:
            errors.append(f'README.md: app screenshot embedded more than once: {name}')
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--json', action='store_true', help='print a machine-readable audit')
    args = parser.parse_args()
    report = audit_repository(ROOT)
    report['errors'] += check_document_links(ROOT) + check_readme_screenshots(ROOT)
    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    elif report['errors']:
        print('\n'.join(report['errors']))
    else:
        print(f'PASS: {len(report["files"])} repository files; frontend-only source inventory, development dependencies, Python tools and documentation links.')
        print('Backend, database and AI implementations are prohibited. Markdown concepts are allowed. This static policy check is paired with browser tests and manual review; it is not an obfuscated-code detector.')
    return bool(report['errors'])


if __name__ == '__main__':
    sys.exit(main())
