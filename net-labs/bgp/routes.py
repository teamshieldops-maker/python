"""
Lab data for the BGP Hijack / RPKI room — you don't edit this.

ROAs (Route Origin Authorizations) say "this prefix, up to this length, may be
originated by this AS". Announcements are the routes seen in BGP.
"""

ROAS = [
    {"prefix": "203.0.113.0/24", "maxlen": 24, "asn": 64500},
    {"prefix": "198.51.100.0/24", "maxlen": 24, "asn": 64501},
]

ANNOUNCEMENTS = [
    {"prefix": "203.0.113.0/24", "origin": 64500, "as_path": [64520, 64500]},   # valid
    {"prefix": "198.51.100.0/24", "origin": 64501, "as_path": [64530, 64501]},  # valid
    {"prefix": "203.0.113.0/24", "origin": 64666, "as_path": [64666]},          # HIJACK (wrong origin)
    {"prefix": "192.0.2.0/24",    "origin": 64502, "as_path": [64540, 64502]},  # unknown (no ROA)
]
