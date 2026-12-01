"""
Net Lab 3 — A length-prefixed TCP protocol (real sockets).

Implements framed request/response so partial reads can't corrupt a message —
a real networking concern (TCP is a byte stream, not messages) that a browser
can't exercise.
"""
import socket
import threading
import struct


def _recv_exact(conn, n):
    """Read exactly n bytes (TCP may deliver them in pieces)."""
    buf = b""
    while len(buf) < n:
        chunk = conn.recv(n - len(buf))
        if not chunk:
            break
        buf += chunk
    return buf


def start_server():
    """Start a one-shot uppercasing server using a 4-byte length prefix."""
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0))
    srv.listen(1)
    port = srv.getsockname()[1]

    def serve():
        conn, _ = srv.accept()
        with conn:
            length = struct.unpack("!I", _recv_exact(conn, 4))[0]
            msg = _recv_exact(conn, length).decode()
            reply = msg.upper().encode()
            conn.sendall(struct.pack("!I", len(reply)) + reply)
        srv.close()

    threading.Thread(target=serve, daemon=True).start()
    return port


def send(port, message):
    """Send one length-prefixed message and read the length-prefixed reply."""
    with socket.create_connection(("127.0.0.1", port), timeout=2) as s:
        data = message.encode()
        s.sendall(struct.pack("!I", len(data)) + data)
        length = struct.unpack("!I", _recv_exact(s, 4))[0]
        return _recv_exact(s, length).decode()


if __name__ == "__main__":
    port = start_server()
    print("reply:", send(port, "hello protocol"))
