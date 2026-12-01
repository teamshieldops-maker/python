"""
Grader for the ARP Spoofing / Layer 2 room.

    python grade.py            # checks your crafted reply + detection on arp_capture.pcap
"""
import os
import sys
import hashlib
import importlib.util

from scapy.all import ARP, rdpcap

HERE = os.path.dirname(os.path.abspath(__file__))
EXPECTED = {
    "spoofed_ip":   "c5eb5a4cc76a5cdb16e79864b9ccd26c3553f0c396d0a21bafb7be71c1efcd8c",
    "attacker_mac": "b64efb1285db9aeac12614e53c263aa405286a12ff09535488a1c5461fecd43b",
}


def _sha(s):
    return hashlib.sha256(str(s).strip().lower().encode()).hexdigest()


def main():
    spec = importlib.util.spec_from_file_location("detect", os.path.join(HERE, "detect.py"))
    d = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(d)
    pkts = rdpcap(os.path.join(HERE, "arp_capture.pcap"))
    passed = 0

    print("\n== Craft a spoofed ARP reply ==")
    try:
        pkt = d.craft_arp_reply("192.168.1.1", "66:66:66:66:66:66", "192.168.1.10", "aa:aa:aa:aa:aa:10")
        a = pkt.getlayer(ARP)
        good = (a is not None and a.op == 2 and a.psrc == "192.168.1.1"
                and a.hwsrc.lower() == "66:66:66:66:66:66" and a.pdst == "192.168.1.10")
        print(f"  {'✅' if good else '❌'} op=2 reply claiming 192.168.1.1 is-at 66:66:...")
        passed += bool(good)
    except NotImplementedError:
        print("  ⏳ TODO — implement craft_arp_reply()")

    print("\n== Detect the spoofed IP ==")
    try:
        ip = d.detect_spoofed_ip(pkts)
        good = ip is not None and _sha(ip) == EXPECTED["spoofed_ip"]
        print(f"  {'✅' if good else '❌'} spoofed IP: {ip}")
        passed += bool(good)
    except NotImplementedError:
        print("  ⏳ TODO — implement detect_spoofed_ip()")

    print("\n== Identify the attacker MAC ==")
    try:
        mac = d.find_attacker_mac(pkts)
        good = mac is not None and _sha(mac) == EXPECTED["attacker_mac"]
        print(f"  {'✅' if good else '❌'} attacker MAC: {mac}")
        passed += bool(good)
    except NotImplementedError:
        print("  ⏳ TODO — implement find_attacker_mac()")

    print(f"\n{'='*48}\nObjectives: {passed}/3")
    print("🏁 You crafted an ARP spoof and caught one — IP↔MAC conflict is the tell." if passed == 3
          else "Implement the ⏳ TODO functions, then re-run.")
    return 0 if passed == 3 else 1


if __name__ == "__main__":
    sys.exit(main())
