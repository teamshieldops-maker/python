# Extension challenges (network labs)

Once a lab reports **✅ complete**, extend it and keep `check.py` / `pytest` green.

## Lab 1 — port scanner
- Add a timeout tier: classify `open` / `closed` / `filtered` (no response vs refused).
- Grab a banner: after connect, read the first bytes the service sends.
- Compare threads vs `asyncio` for 1,000 ports; note which wins for I/O-bound work.

## Lab 2 — packets (scapy)
- Build a UDP/DNS query packet and parse the qname back out.
- Craft an Ether/IP/TCP stack and print `.summary()` and `.show()`.
- Read a `.pcap` with `rdpcap()` and tally packets per protocol.

## Lab 3 — protocol
- Make the server handle many clients (thread per connection).
- Add a header with a type byte + length; route on the type.
- Wrap the socket in TLS with the `ssl` module and a self-signed cert.
