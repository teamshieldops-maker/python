"""
Lab 4 — Real network sockets (a tiny TCP echo server + client).   ✏️  PRACTICE

The browser has no raw sockets. In a Codespace you get the real network stack.
Here you implement an UPPERCASING echo server's per-connection handler and the
TCP client that talks to it. The socket/thread setup is provided.

YOUR TASK
---------
  _handle(conn):
    - Read up to 1024 bytes from the connected socket.
    - Send back the UPPERCASE of what you received.

  echo_client(port, message):
    - Open a TCP connection to 127.0.0.1:<port> (use socket.create_connection,
      timeout=2).
    - Send `message` (encoded to bytes), then read and return the reply (decoded).

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/lab4_sockets.py
"""
import socket
import threading


def _handle(conn):
    """Server side: read a request and reply with its uppercase form."""
    # TODO: data = conn.recv(1024); conn.sendall(data.upper())
    raise NotImplementedError("Implement _handle() — see the TASK in this file's docstring.")


def start_echo_server():
    """Start a one-shot uppercasing TCP echo server on a free localhost port.

    (Provided — this wires up the socket + thread and calls your _handle().)
    """
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0))
    srv.listen(1)
    port = srv.getsockname()[1]

    def serve():
        conn, _ = srv.accept()
        with conn:
            _handle(conn)
        srv.close()

    threading.Thread(target=serve, daemon=True).start()
    return port


def echo_client(port, message):
    """Connect over TCP, send a message, return the server's reply."""
    # TODO: with socket.create_connection(("127.0.0.1", port), timeout=2) as sock:
    #           sock.sendall(message.encode()); return sock.recv(1024).decode()
    raise NotImplementedError("Implement echo_client() — see the TASK in this file's docstring.")


if __name__ == "__main__":
    port = start_echo_server()
    print("server said ->", echo_client(port, "hello from the client"))
