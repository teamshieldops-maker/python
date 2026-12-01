"""
Lab 1 — Real OS threads (I/O-bound concurrency).   ✏️  PRACTICE FILE

The browser Python (Pyodide) CANNOT spawn OS threads. A Codespace can.
A ThreadPoolExecutor overlaps *blocking* I/O (network, disk) across real
threads, so N slow calls take ~1x the time of one, not Nx.

YOUR TASK
---------
Implement `scan()` so it probes every host CONCURRENTLY on a real thread pool.

  - Use `concurrent.futures.ThreadPoolExecutor(max_workers=workers)`.
  - Call `probe(host)` once per host (it's written for you below).
  - Return a dict mapping {host: result-string}, e.g. {"10.0.0.0": "10.0.0.0:open"}.
  - Order of the returned dict should match the input `hosts` order.

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/lab1_threads.py
"""
import time
from concurrent.futures import ThreadPoolExecutor  # noqa: F401  (you'll use this)


def probe(host):
    """Simulate a blocking network probe (a real socket call would block here)."""
    time.sleep(0.1)
    return f"{host}:open"


def scan(hosts, workers=8):
    """Probe every host concurrently on a real thread pool; return {host: result}."""
    # TODO: replace this stub.
    #   1. open a ThreadPoolExecutor with max_workers=workers
    #   2. map probe() over hosts concurrently
    #   3. return dict(zip(hosts, results))
    raise NotImplementedError("Implement scan() — see the TASK in this file's docstring.")


if __name__ == "__main__":
    hosts = [f"10.0.0.{i}" for i in range(16)]
    start = time.time()
    out = scan(hosts)
    elapsed = time.time() - start
    print(f"Probed {len(out)} hosts in {elapsed:.2f}s "
          f"(sequential would be ~{0.1 * len(hosts):.1f}s)")
