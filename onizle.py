"""Siteyi kendi bilgisayarında açar. Çalıştır: python3 onizle.py
Sonra tarayıcıda http://localhost:8027 adresine git. Kapatmak için Ctrl+C."""
import http.server, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))


class Sunucu(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # /vizyon adresi vizyon.html dosyasını açar (yayındaki sunucu da böyle yapar)
        yol = super().translate_path(path)
        if not os.path.exists(yol) and os.path.exists(yol.rstrip("/") + ".html"):
            return yol.rstrip("/") + ".html"
        return yol

    def send_error(self, code, message=None, explain=None):
        if code == 404 and os.path.exists("404.html"):
            govde = open("404.html", "rb").read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(govde)))
            self.end_headers()
            self.wfile.write(govde)
            return
        super().send_error(code, message, explain)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


print("Site hazır: http://localhost:8027")
http.server.ThreadingHTTPServer(("127.0.0.1", 8027), Sunucu).serve_forever()
