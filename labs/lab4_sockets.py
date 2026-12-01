"""
Lab 4 — Real network sockets (a tiny TCP echo server + client).

The browser has no raw sockets. In a Codespace you get the real network stack:
here we start an uppercasing echo server on a thread and talk to it over TCP.
"""
import socket
import threading


def start_echo_server():
    """Start a one-shot uppercasing TCP echo server on a free localhost port."""
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0))
    srv.listen(1)
    port = srv.getsockname()[1]

    def serve():
        conn, _ = srv.accept()
        with conn:
            data = conn.recv(1024)
            conn.sendall(data.upper())
        srv.close()

    threading.Thread(target=serve, daemon=True).start()
    return port


def echo_client(port, message):
    """Connect over TCP, send a message, return the server's reply."""
    with socket.create_connection(("127.0.0.1", port), timeout=2) as sock:
        sock.sendall(message.encode())
        return sock.recv(1024).decode()


if __name__ == "__main__":
    port = start_echo_server()
    print("server said ->", echo_client(port, "hello from the client"))
