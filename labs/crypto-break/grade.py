"""
Grader for the Breaking Weak Crypto room.

    python grade.py        # runs YOUR break.py and checks both recovered flags
"""
import os
import sys
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))

EXPECTED = {
    "two_time_pad": "d3d99e28e97eae47fe049d71bcb7934bdc1f9cf7af47631760f1449e7406a6f7",
    "ecb":          "395b747a2b4446e922999e78160e7b11fb58caca3805372b01834d4524588645",
}


def _load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _sha(s):
    return hashlib.sha256(s.strip().encode()).hexdigest()


def main():
    sys.path.insert(0, HERE)
    import challenges
    b = _load(os.path.join(HERE, "break.py"), "brk")
    got = 0

    print("\n== Stage 1: two-time pad (keystream reuse) ==")
    try:
        f1 = b.recover_two_time_pad()
        if f1 and _sha(f1) == EXPECTED["two_time_pad"]:
            print(f"  ✅ recovered: {f1.strip()}"); got += 1
        else:
            print(f"  ❌ not correct (got {f1!r})")
    except NotImplementedError:
        print("  ⏳ TODO — implement recover_two_time_pad()")

    print("\n== Stage 2: AES-ECB byte-at-a-time ==")
    try:
        f2 = b.break_ecb(challenges.ecb_oracle)
        if f2 and _sha(f2) == EXPECTED["ecb"]:
            print(f"  ✅ recovered: {f2.strip()}"); got += 1
        else:
            print(f"  ❌ not correct (got {f2!r})")
    except NotImplementedError:
        print("  ⏳ TODO — implement break_ecb()")

    print(f"\n{'='*48}\nBreaks: {got}/2")
    if got == 2:
        print("🏁 Both weak schemes broken — keystream reuse and ECB. Use AEAD with unique nonces.")
    else:
        print("Keep going — implement the ⏳ TODO breaks, then re-run.")
    return 0 if got == 2 else 1


if __name__ == "__main__":
    sys.exit(main())
