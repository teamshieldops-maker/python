"""
Zero-dependency check runner for the real-OS labs.

Usage (in a Codespace or any Linux/macOS terminal):
    cd labs && python check.py

Each lab exercises something the browser sandbox cannot do: OS threads,
separate processes, subprocess, and raw sockets. (pytest also works if you
prefer: `pytest -q` — see test_labs.py.)
"""
import sys
import time
import hashlib

import lab1_threads
import lab2_multiprocessing
import lab3_subprocess
import lab4_sockets

_passed = 0
_failed = 0


def ok(name, cond, detail=""):
    global _passed, _failed
    mark = "[PASS]" if cond else "[FAIL]"
    print(f"{mark} {name}" + (f"  -> {detail}" if (detail and not cond) else ""))
    _passed += 1 if cond else 0
    _failed += 0 if cond else 1


def main():
    # Lab 1 — real threads overlap blocking I/O
    hosts = [f"10.0.0.{i}" for i in range(16)]
    t = time.time()
    out = lab1_threads.scan(hosts)
    elapsed = time.time() - t
    ok("lab1 threads: every host probed", len(out) == 16 and out["10.0.0.0"] == "10.0.0.0:open")
    ok("lab1 threads: ran concurrently (faster than sequential)",
       elapsed < 0.1 * len(hosts) * 0.6, f"took {elapsed:.2f}s")

    # Lab 2 — real processes crack a hash in parallel
    secret = "s3cr3t-42"
    target = hashlib.sha256(secret.encode()).hexdigest()
    candidates = [f"guess-{i}" for i in range(50_000)] + [secret]
    ok("lab2 multiprocessing: cracked across processes",
       lab2_multiprocessing.crack(target, candidates) == secret)

    # Lab 3 — real subprocess, injection metacharacters inert
    ok("lab3 subprocess: shell metachars are inert (one argument)",
       lab3_subprocess.run_echo("a; rm -rf /") == "a; rm -rf /")
    ok("lab3 subprocess: launched a real process",
       lab3_subprocess.python_version().lower().startswith("python"))

    # Lab 4 — real TCP sockets
    port = lab4_sockets.start_echo_server()
    ok("lab4 sockets: real TCP round-trip",
       lab4_sockets.echo_client(port, "hello") == "HELLO")

    print(f"\n{_passed} passed, {_failed} failed")
    return 1 if _failed else 0


if __name__ == "__main__":
    sys.exit(main())
