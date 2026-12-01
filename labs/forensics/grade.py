"""
Grader for the Log Forensics room.

    python grade.py        # runs YOUR investigate.py against the logs, scores 3 findings
"""
import os
import sys
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))

EXPECTED = {
    "bruteforcer": "c2dcc9e65f7f007efc3549da6205a57f7937e3f8601929a1460958bf2a3a94fc",
    "compromised": "c6c6dc4efdd314700252330e1e36db2ef1b1cc2d703b884168c541963336a0c8",
    "exfil":       "119956c31daf1e737d91c8d09eed4f2abd2dfff61e6603a6601f19ca28bf0222",
}
TASKS = [
    ("bruteforcer", "find_bruteforcer", "auth", "Brute-force source IP"),
    ("compromised", "find_compromised_account", "auth", "Compromised account"),
    ("exfil", "find_exfil_path", "access", "Exfiltration URL path"),
]


def _sha(s):
    return hashlib.sha256(str(s).strip().encode()).hexdigest()


def main():
    spec = importlib.util.spec_from_file_location("investigate", os.path.join(HERE, "investigate.py"))
    inv = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(inv)
    auth, access = inv.load_auth(), inv.load_access()
    data = {"auth": auth, "access": access}
    solved = 0
    for key, fn_name, src, title in TASKS:
        print(f"\n== {title} ({fn_name}) ==")
        try:
            ans = getattr(inv, fn_name)(data[src])
        except NotImplementedError:
            print(f"  ⏳ TODO — implement {fn_name}() in investigate.py")
            continue
        except Exception as e:
            print(f"  ❌ errored: {e!r}")
            continue
        if ans is not None and _sha(ans) == EXPECTED[key]:
            print(f"  ✅ {ans}")
            solved += 1
        else:
            print(f"  ❌ not correct (got {ans!r})")
    print(f"\n{'='*48}\nFindings: {solved}/{len(TASKS)}")
    if solved == len(TASKS):
        print("🏁 Intrusion reconstructed: entry (brute force), compromise, and exfiltration.")
    else:
        print("Keep investigating — implement the ⏳ TODO functions, then re-run.")
    return 0 if solved == len(TASKS) else 1


if __name__ == "__main__":
    sys.exit(main())
