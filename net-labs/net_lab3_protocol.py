"""
Net Lab 3 — A length-prefixed TCP protocol (real sockets).   ✏️  PRACTICE

TCP is a byte STREAM, not messages: one recv() may return half a message or two
at once. The fix is framing — prefix each message with its length so the reader
knows exactly how many bytes to read. A browser can't exercise this; a Codespace
can.

YOUR TASK
---------
Use a 4-byte big-endian length prefix (struct format "!I") on both sides.
The `_recv_exact(conn, n)` helper (reads exactly n bytes) is written for you.

  _handle_framed(conn):   (server side)
    - Read the 4-byte length, then read exactly that many bytes = the message.
    - Reply with the UPPERCASE message, itself length-prefixed.

  send(port, message):    (client side)
    - Connect to 127.0.0.1:<port>, send the length-prefixed message,
      then read the length-prefixed reply and return it decoded.

Hints: struct.pack("!I", n) / struct.unpack("!I", _recv_exact(conn, 4))[0]

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/net_lab3_protocol.py
"""
import socket
import threading
import struct  # noqa: F401  (you'll use this)


def _recv_exact(conn, n):
    """Read exactly n bytes (TCP may deliver them in pieces). (Provided.)"""
    buf = b""
    while len(buf) < n:
        chunk = conn.recv(n - len(buf))
        if not chunk:
            break
        buf += chunk
    return buf


def _handle_framed(conn):
    """Server side: read one length-prefixed message, reply uppercased + framed."""
    # TODO:
    #   length = struct.unpack("!I", _recv_exact(conn, 4))[0]
    #   msg = _recv_exact(conn, length).decode()
    #   reply = msg.upper().encode()
    #   conn.sendall(struct.pack("!I", len(reply)) + reply)
    raise NotImplementedError("Implement _handle_framed() — see the TASK in this file's docstring.")


def start_server():
    """Start a one-shot framed echo server on a free localhost port. (Provided.)"""
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0))
    srv.listen(1)
    port = srv.getsockname()[1]

    def serve():
        conn, _ = srv.accept()
        with conn:
            _handle_framed(conn)
        srv.close()

    threading.Thread(target=serve, daemon=True).start()
    return port


def send(port, message):
    """Send one length-prefixed message and read the length-prefixed reply."""
    # TODO:
    #   with socket.create_connection(("127.0.0.1", port), timeout=2) as s:
    #       data = message.encode()
    #       s.sendall(struct.pack("!I", len(data)) + data)
    #       length = struct.unpack("!I", _recv_exact(s, 4))[0]
    #       return _recv_exact(s, length).decode()
    raise NotImplementedError("Implement send() — see the TASK in this file's docstring.")


if __name__ == "__main__":
    port = start_server()
    print("reply:", send(port, "hello protocol"))
