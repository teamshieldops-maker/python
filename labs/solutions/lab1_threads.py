"""
Lab 1 — Real OS threads (I/O-bound concurrency).

The browser Python (Pyodide) CANNOT spawn OS threads. A Codespace can.
ThreadPoolExecutor overlaps *blocking* I/O (network, disk) across real threads,
so N slow calls take ~1x the time of one, not Nx.

Run it:  python check.py   (or:  python lab1_threads.py)
Then open TASKS.md for things to try.
"""
import time
from concurrent.futures import ThreadPoolExecutor


def probe(host):
    """Simulate a blocking network probe (a real socket call would block here)."""
    time.sleep(0.1)
    return f"{host}:open"


def scan(hosts, workers=8):
    """Probe every host concurrently on a real thread pool; return {host: result}."""
    with ThreadPoolExecutor(max_workers=workers) as pool:
        results = list(pool.map(probe, hosts))
    return dict(zip(hosts, results))


if __name__ == "__main__":
    hosts = [f"10.0.0.{i}" for i in range(16)]
    start = time.time()
    out = scan(hosts)
    elapsed = time.time() - start
    print(f"Probed {len(out)} hosts in {elapsed:.2f}s "
          f"(sequential would be ~{0.1 * len(hosts):.1f}s)")
