"""
Internal cloud-metadata service (stands in for 169.254.169.254). It binds to
localhost and is meant to be reachable ONLY from the server — never directly by
clients. The SSRF in /fetch is what lets an attacker reach it anyway.
"""
import os
from flask import Flask, Response

FLAG_SSRF = "FLAG{ssrf_t0_1nt3rn4l_m3t4}"
app = Flask(__name__)


@app.get("/latest/meta-data/flag")
def meta_flag():
    return Response(FLAG_SSRF, mimetype="text/plain")


@app.get("/latest/meta-data/")
def meta_index():
    return Response("flag\niam/\nhostname\n", mimetype="text/plain")


if __name__ == "__main__":
    port = int(os.environ.get("METADATA_PORT", "8011"))
    app.run(host="127.0.0.1", port=port, debug=False)
