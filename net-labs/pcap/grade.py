"""
Grader for the Packet Capture Analysis room.

    python grade.py        # runs YOUR analyze.py against capture.pcap and scores it
"""
import os
import sys
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))

EXPECTED = {
    "creds": "64947e77d65b8edbbd92f396f14c63f9ecc0ab2dca462427a6dda73205fb011f",
    "c2":    "dfcbeb84f6dc9a917c94c108a203978bf2cba092893dac3289d4142a3be00a3b",
    "flag":  "7c296c46a9fe8ef6bc7ecbecf81fc10055324696d81f129f5ed9ac15e9c5bd2a",
}
TASKS = {
    "creds": ("find_credentials", "Leaked HTTP credentials"),
    "c2":    ("find_c2_domain", "C2 beacon domain"),
    "flag":  ("extract_exfil", "DNS-exfiltrated flag"),
}


def _sha(s):
    return hashlib.sha256(s.strip().encode()).hexdigest()


def main():
    spec = importlib.util.spec_from_file_location("analyze", os.path.join(HERE, "analyze.py"))
    a = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(a)
    pkts = a.load()
    solved = 0
    for key, (fn_name, title) in TASKS.items():
        fn = getattr(a, fn_name)
        print(f"\n== {title} ({fn_name}) ==")
        try:
            ans = fn(pkts)
        except NotImplementedError:
            print(f"  ⏳ TODO — implement {fn_name}() in analyze.py")
            continue
        except Exception as e:
            print(f"  ❌ errored: {e!r}")
            continue
        if ans and _sha(str(ans)) == EXPECTED[key]:
            print(f"  ✅ {ans}")
            solved += 1
        else:
            print(f"  ❌ not correct (got {ans!r})")
    print(f"\n{'='*48}\nFindings: {solved}/{len(TASKS)}")
    if solved == len(TASKS):
        print("🏁 Full triage complete — creds, C2, and the exfil channel all found.")
    else:
        print("Keep analysing — implement the ⏳ TODO functions, then re-run.")
    return 0 if solved == len(TASKS) else 1


if __name__ == "__main__":
    sys.exit(main())
