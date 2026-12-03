"""Local static-file preview; no application routes, persistence or API services."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class StaticPreviewServer(ThreadingHTTPServer):
    # ES modules, fonts and images arrive together. The stdlib backlog of five
    # can refuse connections on Windows while a browser opens a fresh context.
    request_queue_size = 128
    daemon_threads = True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=3000)
    parser.add_argument('--bind', default='127.0.0.1')
    parser.add_argument('--directory', type=Path, default=Path(__file__).resolve().parents[1] / 'frontend-mockup')
    args = parser.parse_args()
    if not 1024 <= args.port <= 65535:
        parser.error('port must be between 1024 and 65535')
    directory = args.directory.resolve()
    if not (directory / 'index.html').is_file():
        parser.error('directory must contain the frontend index.html')
    handler = partial(SimpleHTTPRequestHandler, directory=str(directory))
    with StaticPreviewServer((args.bind, args.port), handler) as server:
        print(f'Abhash static preview: http://{args.bind}:{args.port}/', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
