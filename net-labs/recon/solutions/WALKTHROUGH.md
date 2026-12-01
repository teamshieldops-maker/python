# Walkthrough — Map the Host (spoilers)

## 1. Port scan
A TCP connect scan is just: try to open a socket to each port; if `connect`
succeeds, it's open; if it refuses or times out, it's closed. Keep a short
timeout so closed ports don't stall you. Return the sorted open list. (This is
nmap's `-sT` connect scan; nmap also does a stealth `-sS` SYN scan with raw
packets — see the scapy packet lab.)

## 2. Banner grab
Many services announce themselves the instant you connect (SSH sends
`SSH-2.0-...`, an HTTP server replies with `Server:` headers, SMTP/FTP send a
`220` greeting). Connect, `recv` a few hundred bytes, decode. That string is
your fingerprint.

## 3. The leaked flag
One service's banner over-shares: `220 AdminConsole ready; token=FLAG{...}`.
Scan, grab each banner, regex `FLAG\{[^}]+\}`. Lesson: banners leak software,
versions (→ known CVEs), and sometimes secrets — minimise them.

## Defender takeaways
- Expose only the ports you must; everything else default-deny (the firewall lab).
- Strip/standardise banners so you don't advertise versions or tokens.
- Watch for sequential connects across many ports — that's a scan (w6).
