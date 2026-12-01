"""
Generates arp_capture.pcap for the ARP/L2 room (deterministic, no network).

    PYTHONPATH=<scapy> python make_pcap.py
"""
import os
from scapy.all import Ether, ARP, wrpcap

HERE = os.path.dirname(os.path.abspath(__file__))

GW_IP = "192.168.1.1"
GW_MAC = "aa:aa:aa:aa:aa:01"
ATT_MAC = "bb:bb:bb:bb:bb:bb"

pkts = []


def reply(psrc, hwsrc, pdst="192.168.1.10", hwdst="aa:aa:aa:aa:aa:10"):
    return Ether(src=hwsrc, dst=hwdst) / ARP(op=2, psrc=psrc, hwsrc=hwsrc, pdst=pdst, hwdst=hwdst)


def request(psrc, hwsrc, pdst):
    return Ether(src=hwsrc, dst="ff:ff:ff:ff:ff:ff") / ARP(op=1, psrc=psrc, hwsrc=hwsrc, pdst=pdst)


# legitimate traffic
pkts.append(request("192.168.1.10", "aa:aa:aa:aa:aa:10", GW_IP))
pkts.append(reply(GW_IP, GW_MAC))                       # the REAL gateway answers once
pkts.append(reply("192.168.1.11", "aa:aa:aa:aa:aa:11")) # another host
pkts.append(request("192.168.1.12", "aa:aa:aa:aa:aa:12", "192.168.1.11"))

# the attack: attacker floods gratuitous ARP replies claiming to BE the gateway
for _ in range(5):
    pkts.append(reply(GW_IP, ATT_MAC))

wrpcap(os.path.join(HERE, "arp_capture.pcap"), pkts)
print(f"wrote arp_capture.pcap: {len(pkts)} packets; spoofed={GW_IP} attacker={ATT_MAC}")
