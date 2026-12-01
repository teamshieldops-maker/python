"""
Lab 2 — Real processes (CPU-bound parallelism, bypassing the GIL).

Threads don't speed up CPU-bound work in CPython (the GIL serialises them).
multiprocessing runs separate interpreters on separate cores — true parallelism.
This can't happen in the browser; it does in a Codespace.

Example: brute-force a salted-ish SHA-256 "password" across worker processes.
"""
import time
import hashlib
from multiprocessing import Pool


def _try(args):
    target_hex, candidate = args
    if hashlib.sha256(candidate.encode()).hexdigest() == target_hex:
        return candidate
    return None


def crack(target_hex, candidates, procs=4):
    """Search candidates across `procs` worker processes; return the match or None."""
    with Pool(procs) as pool:
        for found in pool.imap_unordered(_try, ((target_hex, c) for c in candidates), chunksize=256):
            if found is not None:
                pool.terminate()
                return found
    return None


if __name__ == "__main__":
    secret = "s3cr3t-42"
    target = hashlib.sha256(secret.encode()).hexdigest()
    candidates = [f"guess-{i}" for i in range(200_000)] + [secret]
    start = time.time()
    found = crack(target, candidates)
    print(f"Cracked: {found!r} in {time.time() - start:.2f}s across worker processes")
