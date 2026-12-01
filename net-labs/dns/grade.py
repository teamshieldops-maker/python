"""
Grader for the DNS Spoofing room.

    python grade.py        # runs YOUR analyze.py against dns_capture.pcap
"""
import os
import sys
import hashlib
import importlib.util

from scapy.all import rdpcap

HERE = os.path.dirname(os.path.abspath(__file__))
TRUSTED = "10.0.0.53"
EXPECTED = {
    "spoofed_domain": "99bd6361e925077ee4bdac273cb650bc603e6a014403bb2f97fceb98b035043c",
    "rogue_ip":       "9a4e43b110d8437e229661c0972b45ad21f011ad82ca72c1d36258cac2558469",
}


def _sha(s):
    return hashlib.sha256(str(s).strip().encode()).hexdigest()


def main():
    spec = importlib.util.spec_from_file_location("analyze", os.path.join(HERE, "analyze.py"))
    a = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(a)
    pkts = rdpcap(os.path.join(HERE, "dns_capture.pcap"))
    passed = 0

    print("\n== Detect the poisoned domain ==")
    try:
        d = a.detect_spoofed_domain(pkts)
        ok = d is not None and _sha(d) == EXPECTED["spoofed_domain"]
        print(f"  {'✅' if ok else '❌'} {d}"); passed += ok
    except NotImplementedError:
        print("  ⏳ TODO — implement detect_spoofed_domain()")

    print("\n== Identify the rogue answer IP ==")
    try:
        ip = a.find_rogue_answer(pkts, TRUSTED)
        ok = ip is not None and _sha(ip) == EXPECTED["rogue_ip"]
        print(f"  {'✅' if ok else '❌'} {ip}"); passed += ok
    except NotImplementedError:
        print("  ⏳ TODO — implement find_rogue_answer()")

    print(f"\n{'='*48}\nObjectives: {passed}/2")
    print("🏁 Cache poisoning caught: one name, two answers — trust only the resolver." if passed == 2
          else "Implement the ⏳ TODO functions, then re-run.")
    return 0 if passed == 2 else 1


if __name__ == "__main__":
    sys.exit(main())
