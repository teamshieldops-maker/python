# Walkthrough — Catch the MITM (spoilers)

## Craft a spoofed reply
An ARP reply is `op=2` ("is-at"). To claim you're the gateway:
```python
Ether(src=my_mac, dst=victim_mac) / ARP(op=2, psrc="192.168.1.1", hwsrc=my_mac,
                                         pdst=victim_ip, hwdst=victim_mac)
```
`psrc` is the IP you're claiming; `hwsrc` is the MAC you want traffic sent to.
Flood these and the victim's ARP cache maps the gateway IP to your MAC — you're
now in the middle.

## Detect the attack
Walk the capture's ARP replies and build `IP -> {MACs that claimed it}`. A
healthy LAN has exactly one MAC per IP. Here `192.168.1.1` is claimed by both
`aa:aa:aa:aa:aa:01` (the real gateway, one reply) **and**
`bb:bb:bb:bb:bb:bb` (five unsolicited replies). That conflict is the signature
of ARP poisoning.

## Identify the attacker
Among the replies for the spoofed IP, count senders: the real gateway answered
once; the attacker flooded five times. The MAC with the burst of gratuitous
replies — `bb:bb:bb:bb:bb:bb` — is the poisoner.

## Defence (w21 controls)
- **Dynamic ARP Inspection** + **DHCP snooping** on switches validate ARP against
  a trusted binding table and drop forged replies.
- **Static ARP** entries for critical gateways.
- **Port security** limits MACs per switch port, bounding the blast radius.
