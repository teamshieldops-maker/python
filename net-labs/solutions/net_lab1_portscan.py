"""
Net Lab 1 — Concurrent TCP connect scanner (real sockets + threads).

A browser can't open sockets or spawn threads; a Codespace can. We bring up a
listener on localhost and connect-scan a set of ports concurrently — the core
of a port scanner.
"""
import socket
import threading
from concurrent.futures import ThreadPoolExecutor


def open_listener():
    """Start a background TCP listener on a free localhost port; return (srv, port)."""
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0))
    srv.listen(8)
    port = srv.getsockname()[1]

    def serve():
        while True:
            try:
                conn, _ = srv.accept()
                conn.close()
            except OSError:
                break

    threading.Thread(target=serve, daemon=True).start()
    return srv, port


def scan(host, ports, workers=50, timeout=0.4):
    """Connect-scan ports concurrently; return {port: 'open' | 'closed'}."""
    def probe(p):
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.settimeout(timeout)
        try:
            s.connect((host, p))
            s.close()
            return p, "open"
        except Exception:
            return p, "closed"

    with ThreadPoolExecutor(max_workers=workers) as pool:
        return dict(pool.map(probe, ports))


if __name__ == "__main__":
    srv, port = open_listener()
    results = scan("127.0.0.1", [port, port + 1, port + 2])
    print("open ports:", [p for p, s in results.items() if s == "open"])
