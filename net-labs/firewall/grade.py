"""
Grader for the Firewall (iptables) room — REAL iptables, needs root.

    sudo python grade.py
    # (in a Codespace you have sudo; CI runs it as root)

It creates an isolated chain LABFW, points INPUT at it, starts four local
services, runs YOUR rules.sh, tests reachability, then ALWAYS tears the chain
down again so your host firewall is left exactly as it was.

Policy to enforce (in rules.sh):
    ALLOW 18080, 18022   •   BLOCK the 19000-19999 range (19090, 19099 tested)
"""
import os
import sys
import socket
import threading
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
RULES = os.path.join(HERE, "rules.sh")
ALLOW = [18080, 18022]
BLOCK = [19090, 19099]
ALL = ALLOW + BLOCK


def _ipt(*args, check=False):
    return subprocess.run(["iptables", *args], capture_output=True, text=True, check=check)


def _serve(port):
    srv = socket.socket(); srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", port)); srv.listen(8)

    def loop():
        while True:
            try:
                conn, _ = srv.accept(); conn.close()
            except OSError:
                break
    threading.Thread(target=loop, daemon=True).start()
    return srv


def _reachable(port, timeout=2.0):
    try:
        s = socket.create_connection(("127.0.0.1", port), timeout=timeout); s.close(); return True
    except Exception:
        return False


def _setup_chain():
    _ipt("-N", "LABFW")                       # create (ok if exists -> ignored)
    _ipt("-F", "LABFW")                        # ensure empty
    if _ipt("-C", "INPUT", "-j", "LABFW").returncode != 0:
        _ipt("-I", "INPUT", "-j", "LABFW")


def _teardown_chain():
    while _ipt("-C", "INPUT", "-j", "LABFW").returncode == 0:
        _ipt("-D", "INPUT", "-j", "LABFW")
    _ipt("-F", "LABFW")
    _ipt("-X", "LABFW")


def main():
    if os.geteuid() != 0:
        print("This lab needs root for iptables. Run:  sudo python grade.py")
        return 2
    if _ipt("-L").returncode != 0:
        print("iptables not available here."); return 2

    servers = [_serve(p) for p in ALL]
    _teardown_chain()   # clean any leftover from an aborted run
    _setup_chain()
    try:
        r = subprocess.run(["bash", RULES], capture_output=True, text=True)
        if r.returncode != 0:
            print("rules.sh failed:\n" + r.stderr)
        results = {p: _reachable(p) for p in ALL}
    finally:
        _teardown_chain()
        for s in servers:
            s.close()

    ok = 0
    print("\n== Allowed ports (must be REACHABLE) ==")
    for p in ALLOW:
        good = results[p] is True
        print(f"  {'✅' if good else '❌'} {p} reachable={results[p]}"); ok += good
    print("\n== Internal ports (must be BLOCKED) ==")
    for p in BLOCK:
        good = results[p] is False
        print(f"  {'✅' if good else '❌'} {p} reachable={results[p]}"); ok += good

    print(f"\n{'='*48}\nPolicy checks: {ok}/4")
    print("🛡  Firewall policy enforced — allowed open, internal range blocked." if ok == 4
          else "Adjust rules.sh (remember: ACCEPTs before the range DROP), then re-run.")
    return 0 if ok == 4 else 1


if __name__ == "__main__":
    sys.exit(main())
