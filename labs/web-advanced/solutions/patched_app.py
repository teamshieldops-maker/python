"""
Reference SECURE version of LinkPreview — both bugs fixed.

Copy over app/vulnerable_app.py (or port the fixes) and `grade.py defend`
reports both blocked.
"""
import os
import json
import socket
import ipaddress
from urllib.parse import urlparse

import requests
from flask import Flask, request, jsonify, Response

APP_DIR = os.path.dirname(os.path.abspath(__file__))
FLAG_DESER = "FLAG{p1ckl3_d3s3r_rc3}"

app = Flask(__name__)


def _is_safe_url(url):
    """Allow only http(s) to PUBLIC IPs — blocks SSRF to internal/metadata."""
    p = urlparse(url)
    if p.scheme not in ("http", "https") or not p.hostname:
        return False
    try:
        infos = socket.getaddrinfo(p.hostname, p.port or 80)
    except Exception:
        return False
    for *_, sockaddr in infos:
        ip = ipaddress.ip_address(sockaddr[0])
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast:
            return False
    return True


# FIX (SSRF): resolve + reject private/loopback/link-local (169.254.*) targets.
@app.get("/fetch")
def fetch():
    url = request.args.get("url", "")
    if not _is_safe_url(url):
        return jsonify(error="destination not allowed"), 403
    try:
        r = requests.get(url, timeout=3)
        return Response(r.text, mimetype="text/plain")
    except Exception as e:
        return jsonify(error=str(e)), 400


# FIX (deserialization): never unpickle untrusted input — accept JSON only.
@app.post("/load")
def load():
    try:
        obj = json.loads(request.get_data())
        return Response(str(obj), mimetype="text/plain")
    except Exception:
        return jsonify(error="invalid JSON"), 400


if __name__ == "__main__":
    with open(os.path.join(APP_DIR, "secret_deser.txt"), "w") as f:
        f.write(FLAG_DESER + "\n")
    port = int(os.environ.get("LAB_PORT", "8010"))
    app.run(host="127.0.0.1", port=port, debug=False)
