"""
Lab 2 — Real processes (CPU-bound parallelism, bypassing the GIL).   ✏️  PRACTICE

Threads don't speed up CPU-bound work in CPython (the GIL serialises them).
multiprocessing runs separate interpreters on separate cores — true
parallelism. This can't happen in the browser; it does in a Codespace.

YOUR TASK
---------
Implement `crack()`: brute-force a SHA-256 "password" across worker processes.

  - Use `multiprocessing.Pool(procs)`.
  - Test each candidate with the `_try()` helper (written for you below); it
    returns the candidate on a match, else None.
  - Feed work with `pool.imap_unordered(_try, ((target_hex, c) for c in candidates),
    chunksize=256)` so you don't build a giant list.
  - Return the first matching candidate (and stop early), or None if none match.

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/lab2_multiprocessing.py
"""
import time
import hashlib
from multiprocessing import Pool  # noqa: F401  (you'll use this)


def _try(args):
    """Return the candidate if its SHA-256 matches target_hex, else None."""
    target_hex, candidate = args
    if hashlib.sha256(candidate.encode()).hexdigest() == target_hex:
        return candidate
    return None


def crack(target_hex, candidates, procs=4):
    """Search candidates across `procs` worker processes; return the match or None."""
    # TODO: replace this stub.
    #   1. open a multiprocessing.Pool(procs)
    #   2. imap_unordered(_try, ...) over the candidates
    #   3. return the first non-None result (call pool.terminate() to stop early)
    raise NotImplementedError("Implement crack() — see the TASK in this file's docstring.")


if __name__ == "__main__":
    secret = "s3cr3t-42"
    target = hashlib.sha256(secret.encode()).hexdigest()
    candidates = [f"guess-{i}" for i in range(200_000)] + [secret]
    start = time.time()
    found = crack(target, candidates)
    print(f"Cracked: {found!r} in {time.time() - start:.2f}s across worker processes")
