"""
Grader for the BGP Hijack / RPKI room.

    python grade.py        # runs YOUR bgp.py over the announcements + ROAs
"""
import os
import sys
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import routes

EXPECTED_STATES = {
    ("203.0.113.0/24", 64500): "valid",
    ("198.51.100.0/24", 64501): "valid",
    ("203.0.113.0/24", 64666): "invalid",
    ("192.0.2.0/24", 64502): "unknown",
}
HIJACK_PREFIX_SHA = "94c6699ed4d8ee6840d76f5a3dbf8764c9b1b9c03762f59a51061b947893560d"
HIJACK_ASN_SHA = "50d3760768a1d02d52c5e6f7940af6217e15dab9551c191d29b90bfb90080633"


def _sha(s):
    return hashlib.sha256(str(s).strip().encode()).hexdigest()


def main():
    spec = importlib.util.spec_from_file_location("bgp", os.path.join(HERE, "bgp.py"))
    b = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(b)
    passed = 0

    print("\n== RPKI validation states ==")
    try:
        all_ok = True
        for (prefix, origin), want in EXPECTED_STATES.items():
            got = b.rpki_state(prefix, origin, routes.ROAS)
            mark = "✅" if got == want else "❌"
            print(f"  {mark} {prefix} origin AS{origin}: {got} (want {want})")
            all_ok = all_ok and (got == want)
        passed += all_ok
    except NotImplementedError:
        print("  ⏳ TODO — implement rpki_state()")

    print("\n== Pinpoint the hijack ==")
    try:
        h = b.find_hijack(routes.ANNOUNCEMENTS, routes.ROAS)
        ok = bool(h) and _sha(h.get("prefix")) == HIJACK_PREFIX_SHA and _sha(h.get("origin")) == HIJACK_ASN_SHA
        print(f"  {'✅' if ok else '❌'} {h}")
        passed += ok
    except NotImplementedError:
        print("  ⏳ TODO — implement find_hijack()")

    print(f"\n{'='*48}\nObjectives: {passed}/2")
    print("🏁 RPKI validation works — the bogus-origin announcement is flagged invalid." if passed == 2
          else "Implement the ⏳ TODO functions, then re-run.")
    return 0 if passed == 2 else 1


if __name__ == "__main__":
    sys.exit(main())
