"""Servidor local do Medical Study Studio (Python 3, sem dependências).
Executar: python server.py  ->  http://127.0.0.1:8000
Serve o site e guarda o teu progresso (notas, flashcards, resultados, idioma)
em progress.json, para não o perderes ao limpar o browser nem ao mudar de browser.
API: GET /api/progress  |  POST /api/progress  |  GET /api/health
"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import json, os, tempfile, threading

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "progress.json"
MAX_BYTES = 2_000_000
LOCK = threading.Lock()
os.chdir(ROOT)

def load():
    try:
        d = json.loads(DATA.read_text(encoding="utf-8"))
        return d if isinstance(d, dict) else {}
    except (OSError, ValueError):
        return {}

def save(data):
    fd, tmp = tempfile.mkstemp(dir=ROOT, suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, DATA)  # escrita atómica

class StudyHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/progress":
            with LOCK:
                return self._json(load())
        if self.path == "/api/health":
            return self._json({"ok": True})
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/progress":
            return self._json({"error": "not found"}, 404)
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > MAX_BYTES:
            return self._json({"error": "invalid size"}, 413)
        try:
            incoming = json.loads(self.rfile.read(n))
            assert isinstance(incoming, dict)
        except (ValueError, AssertionError):
            return self._json({"error": "invalid json"}, 400)
        clean = {k: v for k, v in incoming.items()
                 if isinstance(k, str) and k.startswith("mss-") and isinstance(v, str)}
        with LOCK:
            data = load(); data.update(clean); save(data)
        self._json({"ok": True, "keys": len(clean)})

if __name__ == "__main__":
    addr = ("127.0.0.1", 8000)
    print(f"Medical Study Studio: http://{addr[0]}:{addr[1]}")
    print("Progresso guardado em progress.json. Ctrl+C para parar.")
    ThreadingHTTPServer(addr, StudyHandler).serve_forever()
