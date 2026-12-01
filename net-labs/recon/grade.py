"""
Grader for the Service Enumeration room. Spins up three local services on free
ports (plus two closed ports), then runs YOUR scan.py against them.

    python grade.py
"""
import os
import sys
import socket
import threading
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
FLAG_SHA = "0fd82b518e764721cf554e0642c3a6f8c01a9d41096885767db3850f796dc5a1"

BANNERS = {
    "ssh":   b"SSH-2.0-OpenSSH_8.9p1 Ubuntu\r\n",
    "http":  b"HTTP/1.1 200 OK\r\nServer: nginx/1.24.0\r\n\r\n",
    "admin": b"220 AdminConsole ready; token=FLAG{b4nn3r_gr4b_r3con}\r\n",
}


def _free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def _serve(port, banner):
    srv = socket.socket(); srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", port)); srv.listen(8)

    def loop():
        while True:
            try:
                conn, _ = srv.accept()
            except OSError:
                break
            try:
                conn.sendall(banner)
            except Exception:
                pass
            conn.close()
    threading.Thread(target=loop, daemon=True).start()
    return srv


def main():
    spec = importlib.util.spec_from_file_location("scan", os.path.join(HERE, "scan.py"))
    sc = importlib.util.module_from_spec(spec); spec.loader.exec_module(sc)

    ssh_p, http_p, admin_p = _free_port(), _free_port(), _free_port()
    closed1, closed2 = _free_port(), _free_port()   # nothing listens here
    servers = [_serve(ssh_p, BANNERS["ssh"]), _serve(http_p, BANNERS["http"]), _serve(admin_p, BANNERS["admin"])]
    candidates = sorted([ssh_p, http_p, admin_p, closed1, closed2])
    open_expected = sorted([ssh_p, http_p, admin_p])

    passed = 0
    try:
        # 1. port scan
        print("\n== Port scan ==")
        try:
            found = sc.scan("127.0.0.1", candidates)
            if sorted(found) == open_expected:
                print(f"  ✅ found open ports {sorted(found)} (ignored the closed ones)"); passed += 1
            else:
                print(f"  ❌ expected {open_expected}, got {found}")
        except NotImplementedError:
            print("  ⏳ TODO — implement scan()")

        # 2. banner grab + fingerprint
        print("\n== Banner grab (HTTP service) ==")
        try:
            b = sc.grab_banner("127.0.0.1", http_p)
            if "nginx" in (b or ""):
                print(f"  ✅ banner: {b!r}"); passed += 1
            else:
                print(f"  ❌ expected an nginx banner, got {b!r}")
        except NotImplementedError:
            print("  ⏳ TODO — implement grab_banner()")

        # 3. loot the flag from a banner
        print("\n== Flag in a service banner ==")
        try:
            flag = sc.find_service_flag("127.0.0.1", candidates)
            if flag and hashlib.sha256(flag.strip().encode()).hexdigest() == FLAG_SHA:
                print(f"  ✅ {flag.strip()}"); passed += 1
            else:
                print(f"  ❌ not correct (got {flag!r})")
        except NotImplementedError:
            print("  ⏳ TODO — implement find_service_flag()")
    finally:
        for s in servers:
            s.close()

    print(f"\n{'='*48}\nRecon objectives: {passed}/3")
    print("🏁 Host enumerated: open ports, service banners, and the leaked flag." if passed == 3
          else "Implement the ⏳ TODO functions, then re-run.")
    return 0 if passed == 3 else 1


if __name__ == "__main__":
    sys.exit(main())
