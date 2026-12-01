"""
Grader for the Email Authentication room.

    python grade.py        # runs YOUR auth.py against a legit and a spoofed message
"""
import os
import re
import sys
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import messages as m

FLAG_SHA = "ee2992a2174a71fcae7e75825a0715f02b1b4d8b567958c4d9d574e3944521a6"


def _load():
    spec = importlib.util.spec_from_file_location("auth", os.path.join(HERE, "auth.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    a = _load()
    passed = 0

    print("\n== SPF (authorize the sending IP) ==")
    try:
        ok = a.check_spf(m.LEGIT["sending_ip"], m.DNS["spf"]) == "pass" and \
             a.check_spf(m.FORGED["sending_ip"], m.DNS["spf"]) == "fail"
        print(f"  {'✅' if ok else '❌'} legit IP passes, forged IP fails"); passed += ok
    except NotImplementedError:
        print("  ⏳ TODO — implement check_spf()")

    print("\n== DKIM (verify the signature) ==")
    try:
        ok = a.verify_dkim(m.LEGIT, m.DNS["dkim_pub"]) is True and \
             a.verify_dkim(m.FORGED, m.DNS["dkim_pub"]) is False
        print(f"  {'✅' if ok else '❌'} legit signature valid, tampered one rejected"); passed += ok
    except NotImplementedError:
        print("  ⏳ TODO — implement verify_dkim()")

    print("\n== DMARC (final verdict) ==")
    flag_ok = False
    try:
        legit_v = a.dmarc_verdict(m.LEGIT, m.DNS)
        forged_v = a.dmarc_verdict(m.FORGED, m.DNS)
        ok = legit_v == "pass" and forged_v == "fail"
        print(f"  {'✅' if ok else '❌'} legit=pass ({legit_v}), forged=fail ({forged_v})"); passed += ok
        if legit_v == "pass":
            mch = re.search(r"FLAG\{[^}]+\}", m.LEGIT["body"])
            flag_ok = bool(mch) and hashlib.sha256(mch.group(0).encode()).hexdigest() == FLAG_SHA
    except NotImplementedError:
        print("  ⏳ TODO — implement dmarc_verdict()")

    print("\n== Trust the authenticated message ==")
    if flag_ok:
        print(f"  ✅ message authenticated — flag trusted: {re.search(r'FLAG{[^}]+}', m.LEGIT['body']).group(0)}")
        passed += 1
    else:
        print("  ❌ only trust the flag once DMARC passes on the legit message")

    print(f"\n{'='*48}\nChecks: {passed}/4")
    print("🏁 SPF + DKIM + DMARC implemented — the spoofed CEO email is rejected." if passed == 4
          else "Implement the ⏳ TODO functions, then re-run.")
    return 0 if passed == 4 else 1


if __name__ == "__main__":
    sys.exit(main())
