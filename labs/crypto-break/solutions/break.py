"""Reference solution — breaking weak crypto."""
import re
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import challenges

FLAG_RE = re.compile(r"FLAG\{[^}]+\}")


def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))


def recover_two_time_pad():
    c1 = bytes.fromhex(challenges.C1_HEX)
    c2 = bytes.fromhex(challenges.C2_HEX)
    m1 = challenges.M1_KNOWN
    m2 = xor(xor(c1, c2), m1)
    m = FLAG_RE.search(m2.decode("latin-1"))
    return m.group(0) if m else None


def break_ecb(oracle):
    bs = 16
    base = len(oracle(b""))
    # secret length: grow input until the ciphertext grows by one block
    secret_len = 0
    for i in range(1, bs + 1):
        if len(oracle(b"A" * i)) > base:
            secret_len = base - i
            break
    known = b""
    for _ in range(secret_len):
        pad = b"A" * (bs - 1 - (len(known) % bs))
        block = len(known) // bs
        sl = slice(block * bs, (block + 1) * bs)
        target = oracle(pad)[sl]
        for b in range(256):
            if oracle(pad + known + bytes([b]))[sl] == target:
                known += bytes([b])
                break
        else:
            break
    return known.decode("latin-1")


if __name__ == "__main__":
    print("stage1:", recover_two_time_pad())
    print("stage2:", break_ecb(challenges.ecb_oracle))
