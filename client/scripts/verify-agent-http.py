"""Exercise the actual production client Nginx config against a synthetic build.
Usage: python3 scripts/verify-agent-http.py /path/to/nginx /path/to/mime.types
No database, production, patient records or Docker are required.
"""
import json
from pathlib import Path
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

client = Path(__file__).resolve().parents[1]
with socket.socket() as sock:
    sock.bind(('127.0.0.1', 0))
    port = sock.getsockname()[1]
with tempfile.TemporaryDirectory(prefix='analysis-agent-http-') as tmp:
    runtime = Path(tmp)
    (runtime / "logs").mkdir()
    conf = (client / 'nginx/client.conf').read_text().replace('listen 80;', f'listen 127.0.0.1:{port};').replace('/usr/share/nginx/html', str(client / 'dist'))
    full = f'pid {tmp}/nginx.pid;\nerror_log {tmp}/error.log;\nevents {{}}\nhttp {{\naccess_log off;\ninclude {sys.argv[2]};\n{conf}\n}}\n'
    (runtime / 'nginx.conf').write_text(full)
    cmd = [sys.argv[1], '-p', tmp + '/', '-c', str(runtime / 'nginx.conf')]
    checked = subprocess.run(cmd + ['-t'], capture_output=True, text=True)
    if checked.returncode:
        raise RuntimeError(checked.stderr)
    proc = subprocess.Popen(cmd + ['-g', 'daemon off;'], stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    def get(path, accept=None):
        req = urllib.request.Request(f'http://127.0.0.1:{port}{path}', headers={'Accept': accept or 'text/html'})
        try:
            response = urllib.request.urlopen(req, timeout=3)
        except urllib.error.HTTPError as error:
            response = error
        return response.status, response.headers, response.read().decode()
    try:
        for _ in range(50):
            try:
                get('/')
                break
            except urllib.error.URLError:
                time.sleep(.1)
        status, headers, body = get('/')
        assert status == 200 and 'text/html' in headers['Content-Type']
        assert 'rel="api-catalog"' in headers['Link'] and 'Accept' in headers['Vary']
        assert '<h1' in body
        for path in ['/', '/about', '/articles', '/pokazateli/synthetic-marker/', '/analizy/synthetic-group/']:
            status, headers, body = get(path, 'text/markdown')
            assert status == 200, (path, status)
            assert 'text/markdown' in headers['Content-Type'], (path, headers['Content-Type'])
            assert 'Accept' in headers['Vary'] and 'rel="api-catalog"' in headers['Link']
            assert body.startswith('Source: https://proanalize.ru/') and '# ' in body
            assert '<script' not in body and '<form' not in body
        for accept in ['*/*', 'text/html', 'text/markdown;q=0', 'text/html,text/markdown;q=0.0']:
            assert 'text/html' in get('/', accept)[1]['Content-Type'], accept
        for path in ['/missing', '/pokazateli/missing/', '/.well-known/missing', '/_markdown/index.md', '/_pages/about.html', '/_spa.html']:
            assert get(path, 'text/markdown')[0] == 404, path
        for path in ['/result/synthetic', '/test', '/admin/units']:
            status, headers, body = get(path, 'text/markdown')
            assert status == 200 and 'text/html' in headers['Content-Type'], path
            assert headers['X-Robots-Tag'] == 'noindex' and 'Link' not in headers
        for path, mime in [('/.well-known/api-catalog', 'application/linkset+json'), ('/.well-known/ai-catalog.json', 'application/json'), ('/.well-known/mcp/server-card.json', 'application/json'), ('/.well-known/agent-skills/index.json', 'application/json'), ('/docs/openapi.json', 'application/vnd.oai.openapi+json')]:
            status, headers, body = get(path)
            assert status == 200 and mime in headers['Content-Type'], path
            assert headers['Access-Control-Allow-Origin'] == '*', path
            json.loads(body)
        assert 'text/markdown' in get('/.well-known/agent-skills/browse-lab-catalog/SKILL.md')[1]['Content-Type']
        assert 'Content-Signal: search=yes, ai-input=yes, ai-train=no' in get('/robots.txt')[2]
        print('Nginx HTTP checks passed: HTML/Markdown, q=0, Vary/Link, MIME/CORS, public articles, private noindex and 404.')
    finally:
        proc.terminate()
        proc.wait(timeout=5)
