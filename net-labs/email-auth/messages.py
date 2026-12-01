"""
Lab data for the Email Authentication room — you don't edit this.
Two inbound messages and the DNS records that authenticate them.
"""

# DNS: the sender domain's SPF record and DKIM public key (as published in DNS).
DNS = {
    "spf": "v=spf1 ip4:198.51.100.0/24 ip4:203.0.113.5 -all",
    "dkim_pub": """-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA37LkLXA3KaZzG/hD9jrT
VcXTvVmSYNYx3TTCVtMgBK7MEQc8mAMExhH6ucOlSVjzih8mnFBtsMTU+dTSlhSO
L8QZfz0HHKLHtejwqIQVAQBeRV9EEhiDf/zngt+7n4K5OeyaldhskBdk4Io8p6pk
EiICVzJGD2XWI1U2EmVKuHhKnLRsVpjLG5Rj5DIZJPZReKzFQKdNXbR+wuwQUGav
jvdIb5WyV+1epRa08qeCFT7KGqfnfsMAiYIq/39aZ34C2Sm536zJ6HezCUC18lal
CNgdU8A0Q3gXg+Pclf7tZAaJkZvRqRYpIalx6yI848uVl/y0VExmNSY21EFp6QCw
oQIDAQAB
-----END PUBLIC KEY-----
""",
}

# A legitimate, properly-authenticated message.
LEGIT = {
    "from": "ceo@trusted-corp.com",
    "to": "staff@trusted-corp.com",
    "subject": "Q4 All-Hands",
    "date": "Fri, 13 Nov 2026 09:00:00 +0000",
    "body": "Agenda attached. FLAG{dk1m_s1gn4tur3_v3r1f13d}",
    "sending_ip": "198.51.100.25",   # within the SPF-authorized range
    "from_domain": "trusted-corp.com",
    "dkim_domain": "trusted-corp.com",   # the d= domain
    "dkim_sig": ("Q1V7BE+O0afCS4mhNxltYWdOzY9OXOToFvBAm7IPPhWYrQWLOOP6J5EJE7xl8Q/r"
                 "dnOGHckKoNWBmt3sVqwuoflNcCe2/JbWXaslT+3COBapQKcZsx/07KFzJ3ZskTop8"
                 "DcQLAv1y53VnESNnG5EAGATmJN9OjKio1AqvSl/CsXOETCXDRweTWMG+wOd8dqIZf"
                 "HzoFtCOem3YB4gvI9VMEG6P/jDD3YdUdLppXzx1xSMSPk2l/+xujfAuQscMPMPr0c"
                 "tZwIHIb7nO1b2Hg7eU4sg55/1ZtDzLKytb+yzUtx3ZoSFUNRIUpiC8sx3ZYZDj25I"
                 "zrL6uEnJasubokGigg=="),
}

# A spoofed message: forged sender, unauthorized IP, body tampered after signing.
FORGED = {
    "from": "ceo@trusted-corp.com",       # spoofed display/header
    "to": "staff@trusted-corp.com",
    "subject": "URGENT: approve this wire transfer",   # changed -> breaks DKIM
    "date": "Fri, 13 Nov 2026 09:05:00 +0000",
    "body": "Wire $50,000 to acct 123. FLAG{this_is_not_the_flag}",
    "sending_ip": "6.6.6.6",              # NOT in the SPF range
    "from_domain": "trusted-corp.com",
    "dkim_domain": "trusted-corp.com",
    "dkim_sig": LEGIT["dkim_sig"],        # reused signature won't match tampered headers
}
