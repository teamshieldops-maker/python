"""Reference secure password storage — salted + stretched (scrypt)."""
import os
import base64
import hashlib


def hash_password(password):
    """Return 'scrypt$<salt_b64>$<hash_b64>' with a fresh random salt."""
    salt = os.urandom(16)
    dk = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)
    return "scrypt$" + base64.b64encode(salt).decode() + "$" + base64.b64encode(dk).decode()


def verify_password(password, record):
    """Constant-time check of password against a stored record."""
    try:
        algo, salt_b64, hash_b64 = record.split("$")
        if algo != "scrypt":
            return False
        salt = base64.b64decode(salt_b64)
        expected = base64.b64decode(hash_b64)
        dk = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)
        import hmac
        return hmac.compare_digest(dk, expected)
    except Exception:
        return False
