"""
Practice check-runner for the real-OS labs.

Usage (in a Codespace or any Linux/macOS terminal):
    cd labs && python check.py

Edit the lab files (lab1_threads.py ... lab4_sockets.py) to complete each TODO,
then re-run this. Unfinished labs show "⏳ TODO"; finished ones show PASS/FAIL.
Prefer pytest? `pytest -q` runs the same checks (see test_labs.py).
Stuck on one? Open the matching file under solutions/.
"""
import sys
import time
import hashlib
import traceback

import lab1_threads
import lab2_multiprocessing
import lab3_subprocess
import lab4_sockets

_done = 0
_total = 0


def _ok(name, cond, detail=""):
    print(("  [PASS] " if cond else "  [FAIL] ") + name + (f"  -> {detail}" if (detail and not cond) else ""))
    if not cond:
        raise AssertionError(name)


def _check_lab1():
    hosts = [f"10.0.0.{i}" for i in range(16)]
    t = time.time()
    out = lab1_threads.scan(hosts)
    elapsed = time.time() - t
    _ok("every host probed", len(out) == 16 and out["10.0.0.0"] == "10.0.0.0:open")
    _ok("ran concurrently (faster than sequential)",
        elapsed < 0.1 * len(hosts) * 0.6, f"took {elapsed:.2f}s")


def _check_lab2():
    secret = "s3cr3t-42"
    target = hashlib.sha256(secret.encode()).hexdigest()
    candidates = [f"guess-{i}" for i in range(50_000)] + [secret]
    _ok("cracked across processes",
        lab2_multiprocessing.crack(target, candidates) == secret)


def _check_lab3():
    _ok("shell metachars are inert (one argument)",
        lab3_subprocess.run_echo("a; rm -rf /") == "a; rm -rf /")
    _ok("launched a real process",
        lab3_subprocess.python_version().lower().startswith("python"))


def _check_lab4():
    port = lab4_sockets.start_echo_server()
    _ok("real TCP round-trip",
        lab4_sockets.echo_client(port, "hello") == "HELLO")


LABS = [
    ("lab1_threads", "lab1_threads.py", _check_lab1),
    ("lab2_multiprocessing", "lab2_multiprocessing.py", _check_lab2),
    ("lab3_subprocess", "lab3_subprocess.py", _check_lab3),
    ("lab4_sockets", "lab4_sockets.py", _check_lab4),
]


def main():
    global _done, _total
    failed = 0
    for name, filename, fn in LABS:
        _total += 1
        print(f"\n== {name} ==")
        try:
            fn()
            print(f"  ✅ {name} complete")
            _done += 1
        except NotImplementedError as e:
            print(f"  ⏳ TODO — open {filename} and complete it.  ({e})")
        except AssertionError:
            print(f"  ❌ not passing yet — keep going in {filename}.")
            failed += 1
        except Exception:
            print(f"  ❌ error running {filename}:")
            print("     " + "     ".join(traceback.format_exc().splitlines(True)))
            failed += 1

    print(f"\n{'='*40}\nProgress: {_done}/{_total} labs complete.")
    if _done == _total:
        print("🎉 All real-OS labs done. Try the extensions in TASKS.md.")
    else:
        print("Finish the ⏳ TODO labs above, then re-run:  python check.py")
    # Exit non-zero only on a real failure, not on unfinished TODOs,
    # so your first run isn't a wall of red.
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
