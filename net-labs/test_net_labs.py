"""pytest version:  cd net-labs && pytest -q"""
import net_lab1_portscan as l1
import net_lab2_packets as l2
import net_lab3_protocol as l3


def test_portscan_detects_listener():
    srv, port = l1.open_listener()
    res = l1.scan("127.0.0.1", [port, 1])
    assert res.get(port) == "open"


def test_packet_craft_and_parse():
    fields = l2.parse(l2.to_bytes(l2.build_syn("10.0.0.1", "10.0.0.2", 443)))
    assert fields == {"src": "10.0.0.1", "dst": "10.0.0.2", "dport": 443, "is_syn": True}


def test_length_prefixed_protocol():
    port = l3.start_server()
    assert l3.send(port, "hello protocol") == "HELLO PROTOCOL"
