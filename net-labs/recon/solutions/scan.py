"""Reference solution — service enumeration."""
import re
import socket

FLAG_RE = re.compile(r"FLAG\{[^}]+\}")


def scan(host, ports, timeout=0.5):
    open_ports = []
    for p in ports:
        try:
            s = socket.create_connection((host, p), timeout=timeout)
            s.close()
            open_ports.append(p)
        except Exception:
            pass
    return sorted(open_ports)


def grab_banner(host, port, timeout=1.0):
    with socket.create_connection((host, port), timeout=timeout) as s:
        s.settimeout(timeout)
        try:
            data = s.recv(256)
        except Exception:
            data = b""
    return data.decode("latin-1").strip()


def find_service_flag(host, ports):
    for p in scan(host, ports):
        m = FLAG_RE.search(grab_banner(host, p))
        if m:
            return m.group(0)
    return None
