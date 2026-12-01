"""
Net Lab 1 — Concurrent TCP connect scanner (real sockets + threads).  ✏️ PRACTICE

A browser can't open sockets or spawn threads; a Codespace can. A listener is
brought up for you on localhost — you write the concurrent connect-scan that
finds it.

YOUR TASK
---------
Implement `scan(host, ports, workers=50, timeout=0.4)`:

  - For each port, try to open a TCP connection to (host, port).
  - A successful connect  -> that port is "open".
    A refused / timed-out connect (any exception) -> "closed".
  - Do the probes CONCURRENTLY with a ThreadPoolExecutor(max_workers=workers),
    and give each socket `settimeout(timeout)`.
  - Return a dict {port: "open" | "closed"}.

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/net_lab1_portscan.py
"""
import socket
import threading
from concurrent.futures import ThreadPoolExecutor  # noqa: F401  (you'll use this)


def open_listener():
    """Start a background TCP listener on a free localhost port; return (srv, port).

    (Provided — this is the target your scanner should find as 'open'.)
    """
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
    # TODO: define probe(p) that connects with a timeout and returns (p, "open"/"closed"),
    #       then run it across a ThreadPoolExecutor and return dict(pool.map(probe, ports)).
    raise NotImplementedError("Implement scan() — see the TASK in this file's docstring.")


if __name__ == "__main__":
    srv, port = open_listener()
    results = scan("127.0.0.1", [port, port + 1, port + 2])
    print("open ports:", [p for p, s in results.items() if s == "open"])
