"""Negative policy fixtures are temporary text; no prohibited service is run."""
import json
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from check_repository import audit_repository, check_document_links, check_readme_screenshots


class RepositoryPolicyTests(unittest.TestCase):
    def setUp(self):
        self.workspace = tempfile.TemporaryDirectory()
        self.addCleanup(self.workspace.cleanup)
        self.root = Path(self.workspace.name)

    def put(self, name, value=''):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(value, encoding='utf-8')

    def errors(self):
        return '\n'.join(audit_repository(self.root)['errors'])

    def test_frontend_fixtures_and_markdown_concepts_are_allowed(self):
        self.put('frontend-mockup/core.js', 'const state = {}; fetch(`./views/${name}.html`);')
        self.put('docs/concepts.md', '# Future only\nDatabase and AI are unimplemented concepts.')
        self.assertEqual(self.errors(), '')

    def test_backend_is_rejected_outside_served_frontend_too(self):
        self.put('backend/handler.js', '// Non-executing negative fixture.')
        self.assertIn('prohibited', self.errors())
        self.assertIn('outside the approved', self.errors())

    def test_database_and_model_artifacts_are_rejected_even_in_docs(self):
        for name in ['docs/design.sql', 'docs/snapshot.sqlite', 'docs/model.onnx']:
            with self.subTest(name=name):
                self.put(name)
                self.assertIn('prohibited', self.errors())
                (self.root / name).unlink()

    def test_environment_files_are_rejected(self):
        self.put('.env.example', 'PLACEHOLDER=unused')
        self.assertIn('prohibited environment', self.errors())

    def test_runtime_dependencies_and_ai_sdks_are_rejected(self):
        for package in [{'dependencies': {'express': '0'}}, {'devDependencies': {'openai': '0'}}]:
            with self.subTest(package=package):
                self.put('package.json', json.dumps(package))
                self.assertIn('prohibited' if 'dependencies' in package else 'nonapproved', self.errors())

    def test_external_and_same_origin_service_fetches_are_rejected(self):
        for source in ["fetch('/api/care')", "fetch('https://service.invalid/v1/chat')", 'fetch(variable)']:
            with self.subTest(source=source):
                self.put('frontend-mockup/core.js', source)
                self.assertIn('only the fixed local view-template fetch', self.errors())

    def test_database_inference_and_transport_primitives_are_rejected(self):
        for source in ['indexedDB.open()', 'new WebSocket(url)', 'model.generateContent(input)', 'client.chat.completions.create(input)']:
            with self.subTest(source=source):
                self.put('frontend-mockup/media.js', source)
                self.assertIn('prohibited service, database or inference', self.errors())

    def test_custom_preview_submission_handler_is_rejected(self):
        self.put('tools/serve_frontend.py', 'def do_POST(self):\n    pass\n')
        self.assertIn('custom application request handlers', self.errors())

    def test_nonapproved_python_service_import_is_rejected(self):
        self.put('tools/check_frontend.py', 'import fastapi\n')
        self.assertIn('nonapproved Python import', self.errors())

    def test_code_disguised_as_documentation_is_rejected(self):
        self.put('docs/explanation.js', '// Negative fixture, never executed.')
        self.assertIn('outside the approved', self.errors())

    def test_ignored_local_dependencies_are_reported_but_not_audited_as_source(self):
        self.put('node_modules/vendor/server/example.sql')
        report = audit_repository(self.root)
        self.assertEqual(report['files'], [])
        self.assertIn('node_modules', report['excluded_local_directories'])

    def test_missing_screenshot_link_is_rejected(self):
        self.put('README.md', '![Home](docs/screenshots/missing.png)')
        self.assertIn('broken local documentation link', '\n'.join(check_document_links(self.root)))
        self.put('docs/screenshots/missing.png')
        self.assertEqual(check_document_links(self.root), [])

    def test_standard_library_database_is_also_prohibited(self):
        self.put('tools/check_frontend.py', 'import sqlite3\n')
        self.assertIn('prohibited Python database/service', self.errors())

    def test_arbitrary_shell_tool_is_rejected(self):
        self.put('tools/hidden.sh', '# Non-executing negative fixture')
        self.assertIn('unapproved tool file', self.errors())

    def test_nested_vendor_named_folder_cannot_hide_code(self):
        self.put('docs/node_modules/handler.js', '// Non-executing negative fixture')
        self.assertIn('outside the approved', self.errors())

    def test_workflow_heading_links_must_exist(self):
        self.put('README.md', '[Workflow](USER_WORKFLOWS.md#patient)')
        self.put('USER_WORKFLOWS.md', '# Staff\n')
        self.assertIn('missing Markdown heading', '\n'.join(check_document_links(self.root)))
        self.put('USER_WORKFLOWS.md', '# Patient\n')
        self.assertEqual(check_document_links(self.root), [])

    def test_readme_embeds_every_manifest_screenshot_once(self):
        self.put('docs/screenshots/manifest.json', json.dumps({'captures': [{'file': 'home.png'}, {'file': 'care.png'}]}))
        self.put('README.md', '![Home](docs/screenshots/home.png)\n[Full gallery](docs/SCREENSHOTS.md)')
        self.assertIn('not embedded: care.png', '\n'.join(check_readme_screenshots(self.root)))
        self.put('README.md', '![Home](docs/screenshots/home.png)\n![Care](docs/screenshots/care.png)')
        self.assertEqual(check_readme_screenshots(self.root), [])
        self.put('README.md', '![Home](docs/screenshots/home.png)\n![Home again](docs/screenshots/home.png)\n![Care](docs/screenshots/care.png)')
        self.assertIn('more than once: home.png', '\n'.join(check_readme_screenshots(self.root)))


if __name__ == '__main__':
    unittest.main()
