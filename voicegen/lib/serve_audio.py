#!/usr/bin/env python3
"""Serve a folder over HTTP with byte-range support, so Safari on iOS can play audio.

`python -m http.server` answers 200 to every request and ignores Range, which is exactly
what Safari needs to stream media: it sends `Range: bytes=0-1`, expects 206 and the
Content-Range back, and otherwise refuses or stutters. This does that, plus the usual
content types, and prints the LAN URL to open on the phone.

  python3 serve_audio.py <folder> [--port 8765] [--bind 0.0.0.0]

Ctrl-C to stop. Nothing leaves the local network.
"""
import argparse, os, re, socket, subprocess, sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

TYPES = {".html": "text/html; charset=utf-8", ".wav": "audio/wav", ".mp3": "audio/mpeg",
         ".m4a": "audio/mp4", ".json": "application/json", ".png": "image/png",
         ".jpg": "image/jpeg", ".css": "text/css", ".js": "text/javascript"}


class RangeHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, **TYPES}

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            index = os.path.join(path, "listen.html")
            if os.path.exists(index):
                body = open(index, "rb").read()
                self.send_response(200)
                self.send_header("Content-Type", TYPES[".html"])
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            return super().do_GET()
        if not os.path.isfile(path):
            return super().do_GET()

        size = os.path.getsize(path)
        ctype = TYPES.get(os.path.splitext(path)[1].lower(), "application/octet-stream")
        rng = self.headers.get("Range")
        start, end = 0, size - 1
        partial = False

        if rng:
            m = re.match(r"bytes=(\d*)-(\d*)", rng.strip())
            if m:
                g1, g2 = m.groups()
                if g1:
                    start = int(g1)
                    if g2:
                        end = min(int(g2), size - 1)
                elif g2:                                    # suffix form: bytes=-5000
                    start = max(0, size - int(g2))
                if start >= size:
                    self.send_response(416)
                    self.send_header("Content-Range", f"bytes */{size}")
                    self.end_headers()
                    return
                partial = True

        length = end - start + 1
        self.send_response(206 if partial else 200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(length))
        if partial:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        with open(path, "rb") as f:
            f.seek(start)
            left = length
            while left > 0:
                chunk = f.read(min(65536, left))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except (BrokenPipeError, ConnectionResetError):
                    return
                left -= len(chunk)

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.address_string(), fmt % args))


def lan_ip():
    try:                                     # no packets sent: this just picks the route
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("1.1.1.1", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return "127.0.0.1"


def main():
    p = argparse.ArgumentParser()
    p.add_argument("folder")
    p.add_argument("--port", type=int, default=8765)
    p.add_argument("--bind", default="0.0.0.0")
    a = p.parse_args()

    os.chdir(os.path.abspath(a.folder))
    srv = ThreadingHTTPServer((a.bind, a.port), RangeHandler)
    ip = lan_ip()
    print(f"serving {os.getcwd()} with byte ranges")
    print(f"  this Mac : http://127.0.0.1:{a.port}/")
    print(f"  iPhone   : http://{ip}:{a.port}/   (same Wi-Fi)")
    print("Ctrl-C to stop")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")


if __name__ == "__main__":
    main()
