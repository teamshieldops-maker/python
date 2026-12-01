"""
🎯 TARGET — "LinkPreview" service (DELIBERATELY VULNERABLE).  advanced web room.

Two high-impact bugs:
  • /fetch?url=   Server-Side Request Forgery — fetches ANY url server-side,
                  so an attacker reaches the internal metadata service.
  • /load         Insecure deserialization — pickle.loads() on attacker bytes
                  = remote code execution.

    python app/vulnerable_app.py        # LAB_PORT (default 8010)

⚠️ Runs attacker input on purpose — Codespace/localhost only.
PHASE 2 (defend): patch THIS file until `python grade.py defend` reports both blocked.
"""
import os
import base64
import pickle

import requests
from flask import Flask, request, jsonify, Response

APP_DIR = os.path.dirname(os.path.abspath(__file__))
FLAG_DESER = "FLAG{p1ckl3_d3s3r_rc3}"

app = Flask(__name__)


@app.get("/")
def index():
    return jsonify(service="LinkPreview", endpoints=["/fetch?url=", "/load (POST base64 pickle)"])


# SSRF — fetches any URL the attacker supplies, no destination filtering.
@app.get("/fetch")
def fetch():
    url = request.args.get("url", "")
    try:
        r = requests.get(url, timeout=3)
        return Response(r.text, mimetype="text/plain")
    except Exception as e:
        return jsonify(error=str(e)), 400


# INSECURE DESERIALIZATION — unpickles untrusted input (RCE).
@app.post("/load")
def load():
    try:
        raw = base64.b64decode(request.get_data())
        obj = pickle.loads(raw)          # ☠️ arbitrary code execution
        return Response(str(obj), mimetype="text/plain")
    except Exception as e:
        return jsonify(error=str(e)), 400


if __name__ == "__main__":
    # write the deser flag file next to the app (what the RCE payload will read)
    with open(os.path.join(APP_DIR, "secret_deser.txt"), "w") as f:
        f.write(FLAG_DESER + "\n")
    port = int(os.environ.get("LAB_PORT", "8010"))
    app.run(host="127.0.0.1", port=port, debug=False)
