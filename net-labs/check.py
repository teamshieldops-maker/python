"""
Zero-extra-dependency check runner for the network real-OS labs.

Usage (in a Codespace or any Linux/macOS terminal):
    cd net-labs && python check.py

Each lab exercises something a browser cannot: real sockets, threads, and
packet crafting/dissection with scapy. (pytest works too: `pytest -q`.)
"""
import sys

import net_lab1_portscan as l1
import net_lab2_packets as l2
import net_lab3_protocol as l3

_passed = 0
_failed = 0


def ok(name, cond, detail=""):
    global _passed, _failed
    print(("[PASS] " if cond else "[FAIL] ") + name + (f"  -> {detail}" if (detail and not cond) else ""))
    _passed += 1 if cond else 0
    _failed += 0 if cond else 1


def main():
    srv, port = l1.open_listener()
    res = l1.scan("127.0.0.1", [port, 1])
    ok("lab1 portscan: live listener detected open", res.get(port) == "open", str(res))

    fields = l2.parse(l2.to_bytes(l2.build_syn("10.0.0.1", "10.0.0.2", 443)))
    ok("lab2 packets: SYN crafted, serialized and parsed",
       fields == {"src": "10.0.0.1", "dst": "10.0.0.2", "dport": 443, "is_syn": True}, str(fields))

    p3 = l3.start_server()
    ok("lab3 protocol: length-prefixed TCP round-trip",
       l3.send(p3, "hello protocol") == "HELLO PROTOCOL")

    print(f"\n{_passed} passed, {_failed} failed")
    return 1 if _failed else 0


if __name__ == "__main__":
    sys.exit(main())
