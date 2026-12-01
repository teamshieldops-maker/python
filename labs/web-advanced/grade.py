"""
Grader / range controller for the Advanced Web room.

    python grade.py            # ATTACK: start target + internal metadata, run YOUR exploits
    python grade.py defend     # DEFEND: run reference exploits vs your patched app

Both phases start the servers for you on free ports.
"""
import os
import sys
import time
import socket
import hashlib
import importlib.util
import subprocess

import requests

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, "app", "vulnerable_app.py")
APP_DIR = os.path.join(HERE, "app")
META = os.path.join(HERE, "app", "metadata_server.py")

EXPECTED = {
    "ssrf":  "11f665a89aede4148444d707d1474c21b1beb3b456531e0e08cb4708dd0e1b8b",
    "deser": "32cc2a6fb8f64b79d9e137f24584d393a70e809eb43182f337076ab302948c96",
}


def _free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def _load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); return mod


def _wait(url):
    for _ in range(100):
        try:
            requests.get(url, timeout=0.3); return True
        except Exception:
            time.sleep(0.1)
    return False


def _start(script, env):
    return subprocess.Popen([sys.executable, script], env=env, cwd=APP_DIR,
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def _sha(s):
    return hashlib.sha256(s.strip().encode()).hexdigest()


def _run(attacker):
    app_port, meta_port = _free_port(), _free_port()
    base = f"http://127.0.0.1:{app_port}"
    meta_url = f"http://127.0.0.1:{meta_port}"
    env = dict(os.environ, LAB_PORT=str(app_port), METADATA_PORT=str(meta_port))
    pa = _start(APP, env)
    pm = _start(META, env)
    ok = _wait(base + "/") and _wait(meta_url + "/latest/meta-data/")
    results = {}
    try:
        if not ok:
            raise RuntimeError("servers did not start")
        for key, call in (("ssrf", lambda: attacker.exploit_ssrf(base, meta_url)),
                          ("deser", lambda: attacker.exploit_deser(base))):
            try:
                results[key] = call()
            except NotImplementedError:
                results[key] = NotImplementedError
            except Exception as e:
                results[key] = f"ERR:{e!r}"
    finally:
        pa.terminate(); pm.terminate()
    return results


TITLES = {"ssrf": "SSRF to internal metadata (/fetch)", "deser": "Insecure deserialization RCE (/load)"}


def attack():
    exp = _load(os.path.join(HERE, "exploit.py"), "exploit")
    res = _run(exp)
    got = 0
    for key in ("ssrf", "deser"):
        print(f"\n== {TITLES[key]} ==")
        v = res.get(key)
        if v is NotImplementedError:
            print(f"  ⏳ TODO — implement exploit_{key}() in exploit.py")
        elif isinstance(v, str) and _sha(v) == EXPECTED[key]:
            print(f"  ✅ flag captured: {v.strip()}"); got += 1
        else:
            print(f"  ❌ not captured (got {v!r})")
    print(f"\n{'='*48}\nFlags captured: {got}/2")
    print("🏁 Both high-impact bugs exploited. Now: python grade.py defend" if got == 2
          else "Implement the ⏳ TODO exploits, then re-run: python grade.py")
    return 0 if got == 2 else 1


def defend():
    sol = os.path.join(HERE, "solutions", "exploit.py")
    attacker = _load(sol, "ref_exploit")
    res = _run(attacker)
    still = 0
    for key in ("ssrf", "deser"):
        print(f"\n== {TITLES[key]} ==")
        v = res.get(key)
        if isinstance(v, str) and _sha(v) == EXPECTED[key]:
            print("  ❌ STILL VULNERABLE — reference exploit captured the flag."); still += 1
        else:
            print("  ✅ blocked — exploit no longer works.")
    print(f"\n{'='*48}\nFixed: {2 - still}/2")
    print("🛡  Both patched." if still == 0 else "Keep patching app/vulnerable_app.py.")
    return 0 if still == 0 else 1


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "attack"
    sys.exit(defend() if mode == "defend" else attack())
