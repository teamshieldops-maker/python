"""
🔎 SERVICE ENUMERATION — ✏️ PRACTICE FILE

Recon an unknown host: find the open ports, grab each service's banner, and
fingerprint what's running — then loot the flag one service leaks in its banner.
(This is what `nmap -sV` does; here you build the primitives yourself.)

Implement three functions:
  1. scan(host, ports)             -> sorted list of OPEN TCP ports
  2. grab_banner(host, port)       -> the banner string a service sends on connect
  3. find_service_flag(host, ports)-> the FLAG{...} hiding in one service's banner

    python grade.py            # spins up services, runs YOUR recon, scores it

Prereqs (Network Quest): Ports / TCP-UDP (w1), Spot the Scan (w6), and the
real-OS port-scanner lab. In a Codespace you can also run the real tool:
`nmap -sV -p- 127.0.0.1`. Stuck? solutions/scan.py + solutions/WALKTHROUGH.md.
"""
import re
import socket

FLAG_RE = re.compile(r"FLAG\{[^}]+\}")


def scan(host, ports, timeout=0.5):
    """Return the sorted list of ports where a TCP connect succeeds."""
    # TODO: try socket.create_connection((host, p), timeout) for each port;
    #       collect the ones that connect; return them sorted.
    raise NotImplementedError("scan")


def grab_banner(host, port, timeout=1.0):
    """Connect and return the first bytes the service sends, as a stripped str."""
    # TODO: open the connection, recv up to ~256 bytes, decode and strip.
    raise NotImplementedError("grab_banner")


def find_service_flag(host, ports):
    """Scan, read each open port's banner, and return the FLAG{...} you find."""
    # TODO: for each open port, grab the banner and search it for a FLAG
    raise NotImplementedError("find_service_flag")


if __name__ == "__main__":
    print("run via: python grade.py")
