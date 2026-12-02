/* ============================================================
   NETWORK SECURITY QUEST — curriculum
   Lesson kinds:
     "quiz"     -> options[] + answer (index)
     "fill"     -> fields[] each validated against answers[]
     "firewall" -> write rules; evaluated live against flows[]
   ============================================================ */

const WORLDS = [
/* tier: Foundation | Core | Advanced | Expert — drives roadmap grouping & difficulty badge. */
  { id: "w1", name: "Net Foundations",   emoji: "🌐", tier: "Foundation", blurb: "OSI, TCP/UDP, ports & masks — the vocabulary.", prereq: "None — start here.", outcome: "Speak the language: OSI layers, TCP/UDP, ports, and masks." },
  { id: "w2", name: "Subnetting",        emoji: "🧮", tier: "Foundation", blurb: "CIDR math: networks, broadcasts, host counts.", prereq: "World 1", outcome: "Do CIDR math: network, broadcast, host range, membership." },
  { id: "w3", name: "Firewalls & ACLs",  emoji: "🧱", tier: "Foundation", blurb: "Write rules; watch packets pass or drop live.", prereq: "Worlds 1–2", outcome: "Write stateful firewall rules and reason about rule order." },
  { id: "w4", name: "Segmentation",      emoji: "🔀", tier: "Core", blurb: "Zones, zero trust & least-privilege flows.", prereq: "Worlds 1–3", outcome: "Design zones and least-privilege flows; stop lateral movement." },
  { id: "w5", name: "Secure Protocols",  emoji: "🔐", tier: "Core", blurb: "TLS, VPN/IPSec, DNS security, SSH.", prereq: "Worlds 1–3", outcome: "Choose the right secure protocol and know what each protects." },
  { id: "w6", name: "Threat Detection",  emoji: "🛰️", tier: "Core", blurb: "Scans, IDS/IPS, exfiltration & response.", prereq: "Worlds 1–5", outcome: "Spot scans, exfiltration, and decide IDS vs IPS placement." },
  { id: "w7", name: "Boss: Secure It",   emoji: "🏆", tier: "Core", blurb: "Design a full, locked-down enterprise network.", prereq: "Worlds 1–6", outcome: "Combine it all to lock down an enterprise network." },
  { id: "w21", name: "Layer 2 & Access Control", emoji: "🔌", tier: "Core", blurb: "VLAN hopping, ARP/CAM/DHCP attacks, port-security, DAI, 802.1X/NAC.", prereq: "Worlds 1–3", outcome: "Defend the switch fabric: stop VLAN hopping, ARP poisoning, MAC flooding and rogue DHCP; enforce 802.1X/NAC." },
  { id: "w22", name: "Cryptography & PKI", emoji: "🔑", tier: "Core", blurb: "Symmetric vs asymmetric, the TLS handshake, CA chains, revocation, cipher suites & forward secrecy.", prereq: "World 5 (Secure Protocols)", outcome: "Explain the TLS handshake, validate cert chains, choose strong cipher suites, and reason about revocation." },
  { id: "w23", name: "Routing & Device Hardening", emoji: "🧭", tier: "Advanced", blurb: "BGP hijacking/RPKI, routing auth, AAA (TACACS+/RADIUS), SNMPv3/mgmt-plane, IPv6 security.", prereq: "Worlds 1 & 21", outcome: "Secure the control plane: RPKI, routing auth, AAA, hardened management, and IPv6." },
  { id: "w24", name: "Perimeter & Modern Architecture", emoji: "📡", tier: "Advanced", blurb: "Wireless (WPA3/802.1X-EAP), email SPF/DKIM/DMARC, SWG/forward proxy, CASB, SASE/SSE & ZTNA.", prereq: "Worlds 4–5", outcome: "Design the modern edge: secure Wi-Fi, anti-spoofing email, SWG/CASB, and SASE/ZTNA over legacy VPN." },
  { id: "w8", name: "WAF & AppSec",      emoji: "🧯", tier: "Advanced", blurb: "Layer-7 defense: block SQLi, XSS & path traversal live.", prereq: "Worlds 3 & 5", outcome: "Write L7 rules to block SQLi, XSS and path traversal." },
  { id: "w9", name: "API Security",      emoji: "🔑", tier: "Advanced", blurb: "AuthN/Z, RBAC, JWT & the OWASP API Top 10.", prereq: "Worlds 5 & 8", outcome: "Enforce authN/Z, RBAC and JWT checks on APIs." },
  { id: "w10", name: "CI/CD & Supply Chain", emoji: "⚙️", tier: "Advanced", blurb: "Secrets, SAST/DAST/SCA, signing & pipeline hardening.", prereq: "World 9", outcome: "Harden pipelines: secrets, scanning, signing, provenance." },
  { id: "w11", name: "Advanced Networking", emoji: "🛰️", tier: "Advanced", blurb: "mTLS, DDoS, cloud NSG/NACL & DNS tunneling.", prereq: "Worlds 3–6", outcome: "Reason about mTLS, DDoS, cloud NSG/NACL and DNS tunneling." },
  { id: "w12", name: "Cloud Security",   emoji: "☁️", tier: "Advanced", blurb: "IAM least privilege, S3/bucket exposure, KMS & SSRF.", prereq: "Worlds 4–5 & 9", outcome: "Lock down cloud: IAM, bucket exposure, KMS, SSRF." },
  { id: "w13", name: "Container & K8s",  emoji: "🐳", tier: "Advanced", blurb: "NetworkPolicies, pod security, RBAC & admission control.", prereq: "Worlds 4 & 12", outcome: "Secure Kubernetes: NetworkPolicies, pod security, admission." },
  { id: "w14", name: "Detection Eng",   emoji: "🚨", tier: "Advanced", blurb: "SIEM, MITRE ATT&CK, Sigma, UEBA & SOAR.", prereq: "Worlds 6 & 11", outcome: "Build detections and map them to MITRE ATT&CK." },
  { id: "w15", name: "Secrets Mgmt",    emoji: "🔑", tier: "Advanced", blurb: "Vaults, rotation, dynamic secrets & leak response.", prereq: "Worlds 9–10", outcome: "Run secret hygiene: vaults, rotation, dynamic secrets." },
  { id: "w16", name: "Incident Response", emoji: "🧭", tier: "Expert", blurb: "NIST lifecycle, forensics, chain of custody & metrics.", prereq: "Worlds 6 & 14", outcome: "Run the NIST IR lifecycle with sound forensics." },
  { id: "w17", name: "IAM & KMS",       emoji: "🔐", tier: "Expert", blurb: "Roles, SCPs/boundaries, key rotation & key policies.", prereq: "Worlds 9 & 12", outcome: "Design least-privilege IAM and sound key management." },
  { id: "w18", name: "Threat Modeling", emoji: "🧩", tier: "Expert", blurb: "STRIDE, trust boundaries, secure defaults & defense in depth.", prereq: "Worlds 8–9 & 16", outcome: "Threat-model a system with STRIDE and trust boundaries." },
  { id: "w19", name: "Web Exploitation", emoji: "🕷️", tier: "Expert", blurb: "CSRF, IDOR, open redirect, clickjacking & headers.", prereq: "Worlds 8–9 & 18", outcome: "Find and fix CSRF, IDOR, open redirect, clickjacking." },
  { id: "w20", name: "Compliance",      emoji: "📋", tier: "Expert", blurb: "SOC 2, ISO 27001, GDPR, PCI DSS & governance.", prereq: "Worlds 16–18", outcome: "Map controls to SOC 2, ISO 27001, GDPR and PCI DSS." },
];
const TIERS = ["Foundation", "Core", "Advanced", "Expert"];
const TIER_INFO = {
  Foundation: { emoji: "🟢", desc: "The vocabulary and math every control rests on." },
  Core:       { emoji: "🔵", desc: "Design and defend a real enterprise network." },
  Advanced:   { emoji: "🟠", desc: "App, API, cloud, container and detection security." },
  Expert:     { emoji: "🔴", desc: "Architect-level: IR, IAM, threat modeling, compliance." },
};

const LESSONS = [
  /* ================= W1: FOUNDATIONS ================= */
  {
    id: "n1", world: "w1", title: "Where IP Lives", xp: 40, kind: "quiz",
    story: `Every control you design sits on the OSI model. Know where things live.`,
    deepDive: `The OSI model breaks networking into 7 layers so you can reason about where a protocol, a problem, or a <i>control</i> belongs.
<pre>L7 Application  — HTTP, DNS, TLS, SMTP      (data an app understands)
L6 Presentation — encoding, encryption format
L5 Session      — sessions/connections state
L4 Transport    — TCP / UDP, PORTS           (segments)
L3 Network      — IP addresses, ROUTING      (packets)
L2 Data Link    — MAC addresses, switches     (frames)
L1 Physical     — cables, radio, bits</pre>
<p>Data is <b>encapsulated</b> top→down as it's sent (each layer wraps the one above with its own header) and <b>de-encapsulated</b> bottom→up as it's received. A security control can only act on the layers it can see: a plain packet filter sees L3/L4 (IPs and ports); a WAF parses L7 (the actual HTTP request).</p>`,
    examples: [
      `<b>Trace a request to https://bank.com:</b> L7 builds the HTTP request and wraps it in TLS → L4 TCP splits it into segments addressed to port 443 → L3 stamps source/destination IPs and routes it → L2 frames it with the next-hop MAC at each hop → L1 is the bits on the wire.`,
      `<b>Where controls live:</b> switch = L2 · router / IP ACL / IPsec = L3 · stateful firewall & port rules = L4 · WAF / reverse proxy / API gateway = L7.`,
    ],
    pitfalls: [
      `Confusing <b>MAC</b> (L2, only meaningful on the local segment) with <b>IP</b> (L3, routable across networks).`,
      `Calling a port a "layer 3 thing" — ports are <b>L4</b> (TCP/UDP).`,
      `Thinking TLS is its own numbered layer; it sits around L6/L7 and rides on top of TCP.`,
    ],
    why: `OSI is the most common networking interview opener. The real skill is <i>mapping</i>: given an attack or a control, say which layer it operates at (e.g., "a SYN flood is L4", "XSS is L7", "ARP spoofing is L2"). That shows you reason about defenses systematically instead of memorizing tools.`,
    keyPoints: [
      "L2 = MAC/switch, L3 = IP/router, L4 = TCP-UDP/ports, L7 = app (HTTP/DNS/TLS).",
      "Encapsulation adds headers going down the stack; the receiver strips them going up.",
      "A control only sees the layers it can inspect — pick the layer that matches the threat.",
    ],
    references: [
      { title: "Cloudflare — What is the OSI model?", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "Wikipedia — OSI model", url: "https://en.wikipedia.org/wiki/OSI_model" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `The <b>OSI model</b> has 7 layers. Key ones for security:
<ul><li>L2 Data Link — MAC addresses, switches</li>
<li>L3 Network — <b>IP addresses, routers</b></li>
<li>L4 Transport — TCP/UDP, ports</li>
<li>L7 Application — HTTP, DNS, TLS</li></ul>`,
    task: `A switch is flooded with thousands of frames carrying <b>spoofed source MAC addresses</b> to overflow its CAM table, forcing it to flood all traffic out every port so the attacker can sniff it. Which OSI layer is this attack abusing — i.e. where you'd enable <b>port-security</b> to stop it?`,
    options: ["Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)", "Layer 7 (Application)"],
    answer: 0,
    explanation: "MAC addresses and switch forwarding live at Layer 2, so CAM-table / MAC-flooding attacks — and the port-security control that mitigates them — operate at L2. (IP routing is L3, ports are L4, HTTP is L7.) The skill is mapping an attack to its layer, not reciting the layer list.",
    hints: ["What kind of address is the attacker spoofing?", "Which device is being attacked, and which layer does it forward on?"],
    solutionText: "Layer 2 (Data Link)",
  },
  {
    id: "n2", world: "w1", title: "TCP vs UDP", xp: 40, kind: "quiz",
    story: `Firewall rules and attacks both care which transport protocol is in play.`,
    deepDive: `<b>TCP</b> and <b>UDP</b> are the two L4 transport protocols; everything above them (HTTP, DNS, etc.) rides on one of them.
<p><b>TCP</b> is connection-oriented: it opens a session with the <b>3-way handshake</b> (SYN → SYN-ACK → ACK), then guarantees <i>reliable, ordered, error-checked</i> delivery with sequence numbers, acknowledgements, and retransmission. Cost: more overhead and round-trips. Used by HTTP(S), SSH, SMTP, databases.</p>
<p><b>UDP</b> is connectionless: no handshake, no ordering, no delivery guarantee — just fire datagrams and go. Cost: the app must handle loss. Benefit: fast and low-overhead. Used by DNS, DHCP, NTP, VoIP, and QUIC/HTTP3.</p>`,
    examples: [
      `<b>TCP handshake:</b> client sends <code>SYN</code> → server replies <code>SYN-ACK</code> → client sends <code>ACK</code>. Only then does data flow. A half-open flood of SYNs with no final ACK is a classic <b>SYN flood</b> DoS.`,
      `<b>DNS uses both:</b> normal lookups go over UDP/53 (small, fast); large responses or zone transfers fall back to TCP/53.`,
    ],
    pitfalls: [
      `Thinking UDP is "insecure" by nature — it isn't; but being connectionless makes <b>source-IP spoofing</b> and <b>amplification</b> (DNS/NTP reflection) easier.`,
      `Forgetting that scanning differs: TCP scans watch for SYN-ACK; UDP scans are slower and ambiguous (no handshake to confirm).`,
      `Assuming a protocol's port implies its transport — always specify tcp vs udp in firewall rules.`,
    ],
    why: `Firewall rules, DDoS categories, and port scans all branch on TCP vs UDP. Interviewers love "walk me through the TCP handshake" and "why is UDP used for DNS?" — crisp answers signal real fundamentals.`,
    keyPoints: [
      "TCP = connection-oriented, reliable, ordered (handshake first). UDP = connectionless, fast, best-effort.",
      "TCP: HTTP(S), SSH, SMTP, DBs. UDP: DNS, DHCP, NTP, VoIP, QUIC.",
      "UDP's statelessness enables spoofing & amplification attacks.",
    ],
    references: [
      { title: "Cloudflare — TCP/IP", url: "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/" },
      { title: "Cloudflare — UDP", url: "https://www.cloudflare.com/learning/ddos/glossary/user-datagram-protocol-udp/" },
      { title: "Cloudflare — OSI model", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `<b>TCP</b> is connection-oriented (3-way handshake SYN/SYN-ACK/ACK, reliable, ordered). <b>UDP</b> is connectionless (fast, no handshake) — used by DNS, DHCP, VoIP.`,
    task: `Two flows cross your firewall at once: a <b>live VoIP call</b> that needs low latency but can tolerate a few lost packets, and a <b>bank login</b> that must not lose or reorder a single byte. Which transport does each most likely use?`,
    options: [
      "VoIP → TCP,  login → UDP",
      "VoIP → UDP,  login → TCP",
      "Both use TCP",
      "Both use UDP",
    ],
    answer: 1,
    explanation: "Real-time media (VoIP) favors UDP — a dropped packet beats a late one, and there's no time to retransmit. Anything needing guaranteed, ordered delivery (a login over HTTPS) uses TCP. Matching the workload to the transport is the real skill, not reciting definitions.",
    hints: ["Which protocol retransmits lost data and guarantees order — and which just fires and forgets?", "Would you rather a phone call pause to re-send a 200ms-old packet, or drop it and move on?"],
    solutionText: "VoIP → UDP,  login → TCP",
  },
  {
    id: "n3", world: "w1", title: "Know Your Ports", xp: 60, kind: "fill",
    story: `Half of firewall work is knowing the well-known ports cold.`,
    deepDive: `A <b>port</b> is a 16-bit number (0–65535) at L4 that identifies which service a packet is for. The OS multiplexes many connections using the 5-tuple: <code>(src IP, src port, dst IP, dst port, protocol)</code>.
<p>Port ranges:</p>
<pre>0–1023      Well-known  (HTTP 80, HTTPS 443, SSH 22, DNS 53 …)
1024–49151  Registered  (app-assigned, e.g. MySQL 3306, RDP 3389)
49152–65535 Ephemeral   (temporary client-side source ports)</pre>
<p>When your laptop connects to a web server, the destination port is 443 but your <i>source</i> port is a random ephemeral one — that's how the OS tells concurrent connections apart.</p>`,
    examples: [
      `<b>Common ports to memorize:</b> 20/21 FTP · 22 SSH · 23 Telnet · 25 SMTP · 53 DNS · 80 HTTP · 110 POP3 · 143 IMAP · 389 LDAP · 443 HTTPS · 445 SMB · 3306 MySQL · 3389 RDP · 5432 Postgres.`,
      `<b>Same number, different transport:</b> DNS listens on <code>udp/53</code> and <code>tcp/53</code> — they're distinct rules on a firewall.`,
    ],
    pitfalls: [
      `Assuming an open port proves the service — attackers run SSH on 443 or malware C2 on 53 to blend in. Verify with the actual protocol, not just the number.`,
      `Writing ACLs by port alone; pair with source/destination and protocol for real control.`,
      `Forgetting ephemeral return ports when using a <b>stateless</b> ACL (you must allow them explicitly).`,
    ],
    why: `Every firewall rule, scan result, and traffic log is read through ports. Interviewers rapid-fire "what port is X?" — knowing the top ~15 cold is table stakes.`,
    keyPoints: [
      "Port = 16-bit L4 service identifier; connections are tracked by the 5-tuple.",
      "0–1023 well-known, 1024–49151 registered, 49152+ ephemeral.",
      "An open port ≠ a trusted/known service — confirm the protocol.",
    ],
    references: [
      { title: "IANA — Service Name and Port Number Registry", url: "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml" },
      { title: "Wikipedia — List of TCP and UDP port numbers", url: "https://en.wikipedia.org/wiki/List_of_TCP_and_UDP_port_numbers" },
      { title: "Cloudflare — OSI model", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `Common ports: HTTP <b>80</b>, HTTPS <b>443</b>, SSH <b>22</b>, DNS <b>53</b>, RDP <b>3389</b>, SMTP <b>25</b>, MySQL <b>3306</b>.`,
    task: `Fill in the default port numbers.`,
    fields: [
      { id: "https", label: "HTTPS", placeholder: "number", answers: ["443"] },
      { id: "ssh", label: "SSH", placeholder: "number", answers: ["22"] },
      { id: "dns", label: "DNS", placeholder: "number", answers: ["53"] },
    ],
    hints: ["HTTPS is HTTP + TLS (443).", "SSH is 22, DNS is 53."],
    solutionText: "HTTPS=443, SSH=22, DNS=53",
  },
  {
    id: "n4", world: "w1", title: "The /24 Mask", xp: 60, kind: "fill",
    story: `CIDR prefixes map to subnet masks. Start with the everyday one.`,
    deepDive: `An IPv4 address is 32 bits, written as four 8-bit <b>octets</b>. The <b>prefix</b> (the <code>/N</code> in CIDR) says how many leading bits are the <i>network</i> portion; the rest identify <i>hosts</i>. The subnet <b>mask</b> is just those network bits written as 1s.
<pre>/24 = 11111111.11111111.11111111.00000000 = 255.255.255.0
/25 = 11111111.11111111.11111111.10000000 = 255.255.255.128
/26 = ...11000000 = 255.255.255.192
/27 = ...11100000 = 255.255.255.224</pre>
<p>Each extra bit in the mask <b>halves</b> the subnet (and doubles the number of subnets). The last non-zero octet value is <code>256 − block size</code>.</p>`,
    examples: [
      `<b>Prefix → mask quick table:</b> /8 = 255.0.0.0 · /16 = 255.255.0.0 · /24 = 255.255.255.0 · /26 = 255.255.255.192 · /30 = 255.255.255.252.`,
      `<b>Why /24 is everyday:</b> it's exactly 3 octets of network + 1 octet of host = 256 addresses (254 usable) — a tidy "one office LAN" size.`,
    ],
    pitfalls: [
      `Mixing up the <b>mask</b> (which bits are network) with the <b>network address</b> (the first address of the block).`,
      `Off-by-one on the last octet: /25 is .128 not .127, /26 is .192 not .191.`,
      `Assuming bigger prefix = bigger subnet — it's the opposite (/24 is far larger than /30).`,
    ],
    why: `Masks underlie every ACL, route, and segmentation decision. "Convert /26 to a mask" and "how many subnets does borrowing 2 bits create?" are standard interview warm-ups.`,
    keyPoints: [
      "Prefix = count of network bits; mask = those bits as 1s.",
      "Each +1 to the prefix halves the subnet size.",
      "Last octet value = 256 − block size (e.g. /27 → 256−32 = 224).",
    ],
    references: [
      { title: "Wikipedia — CIDR", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "RFC 1918 — Private address space", url: "https://datatracker.ietf.org/doc/html/rfc1918" },
      { title: "Cloudflare — OSI model", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `A <code>/24</code> means the first 24 bits are the network. That's 3 full octets of 1s:
<pre>/24  = 11111111.11111111.11111111.00000000 = 255.255.255.0</pre>`,
    task: `Enter the subnet mask for a /24 network (dotted decimal).`,
    fields: [{ id: "mask", label: "/24 mask", placeholder: "255.x.x.x", answers: ["255.255.255.0"] }],
    hints: ["24 bits = 3 octets of 255.", "Last octet is 0."],
    solutionText: "255.255.255.0",
  },
  {
    id: "n5", world: "w1", title: "Hosts in a /27", xp: 70, kind: "fill",
    story: `Subnet sizing decides how many devices fit — and how tight your segments are.`,
    deepDive: `Every subnet reserves two addresses that can't be assigned to hosts: the <b>network address</b> (all host bits 0) and the <b>broadcast address</b> (all host bits 1). So:
<pre>usable hosts = 2^(32 − prefix) − 2</pre>
<p>The exponent is the number of <i>host</i> bits. Two special cases (RFC 3021 / routing): a <code>/31</code> gives 2 usable addresses (point-to-point links, no broadcast needed) and a <code>/32</code> is a single host (a loopback or one-address route).</p>`,
    examples: [
      `<b>Sizing table:</b> /24 → 254 · /25 → 126 · /26 → 62 · /27 → 30 · /28 → 14 · /29 → 6 · /30 → 2 usable.`,
      `<b>Right-sizing:</b> need 50 hosts? /26 (62) fits with headroom; /27 (30) is too small. Picking the smallest that fits is "least exposure" for address space.`,
    ],
    pitfalls: [
      `Forgetting the <b>−2</b> for network + broadcast (a /27 has 32 addresses but only 30 usable).`,
      `Applying −2 to a <b>/31</b> — point-to-point links use both addresses (RFC 3021).`,
      `Confusing "total addresses" with "usable hosts" in capacity planning.`,
    ],
    why: `Subnet sizing shows up in network design questions and in security (smaller segments = tighter blast radius, cleaner ACLs). "How many hosts in a /27?" is a guaranteed subnetting question.`,
    keyPoints: [
      "usable hosts = 2^(32 − prefix) − 2.",
      "Network and broadcast addresses are always reserved.",
      "/31 = 2 (point-to-point), /32 = single host are the exceptions.",
    ],
    references: [
      { title: "RFC 3021 — Using /31 on point-to-point links", url: "https://datatracker.ietf.org/doc/html/rfc3021" },
      { title: "Wikipedia — Subnetwork", url: "https://en.wikipedia.org/wiki/Subnetwork" },
      { title: "Cloudflare — OSI model", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `Usable hosts = 2^(32−prefix) − 2 (subtract network + broadcast).
<pre>/27 -> 2^(32-27) - 2 = 32 - 2 = 30</pre>`,
    task: `How many usable host addresses are in a /27 subnet?`,
    fields: [{ id: "hosts", label: "usable hosts in /27", placeholder: "number", answers: ["30"] }],
    hints: ["2^(32-27) = 32 total addresses.", "Subtract 2 for network + broadcast."],
    solutionText: "30",
  },

  {
    id: "nlab1", world: "w1", title: "🖥 Lab: Scan Ports with Sockets", xp: 80, kind: "quiz",
    story: `You know ports and TCP. Now build the tool that finds open ones — a port scanner — in the hands-on Codespaces lab.`,
    deepDive: `A TCP <b>connect scan</b> is the simplest recon: try to open a socket to each port; if the connection succeeds, something is listening.
<pre>import socket
def is_open(host, port, timeout=0.5):
    try:
        s = socket.create_connection((host, port), timeout=timeout)
        s.close(); return True          # port OPEN (a service is listening)
    except Exception:
        return False                    # closed / filtered

# banner grab: many services announce themselves on connect
s = socket.create_connection((host, port)); print(s.recv(256))</pre>
<p>Run many ports concurrently with a thread pool and you have a scanner — exactly what <code>nmap</code> automates. A browser can't open sockets, so you build this in a <b>Codespace lab</b> (open the 🖥 Labs button for the one-click link):</p>
<pre>cd net-labs &amp;&amp; python check.py          # real-OS: sockets, scapy, protocol framing
cd net-labs/recon &amp;&amp; python grade.py    # scan + banner-grab + fingerprint a host</pre>`,
    examples: [
      `<b>What you'll build (net-labs/recon):</b> a TCP connect() to each port — success = open, refused/timeout = closed/filtered — run concurrently on a thread pool. That's exactly nmap's <code>-sT</code> connect scan.`,
      `<b>Banner grab:</b> after connecting, <code>recv()</code> the first bytes — <code>SSH-2.0-OpenSSH_8.9</code> or an HTTP <code>Server:</code> header fingerprints the service and version, which maps to known CVEs.`,
      `<b>Start:</b> 🖥 Labs button → Codespace → <code>cd net-labs/recon &amp;&amp; python grade.py</code>; also <code>cd net-labs &amp;&amp; python check.py</code> for the raw sockets/scapy/protocol set.`,
    ],
    pitfalls: [
      `Timeout too aggressive on a slow path → open ports look "closed". Raise it and add a retry.`,
      `No concurrency limit → thousands of half-open sockets exhaust file descriptors; bound it with a pool/semaphore.`,
      `Only scan hosts you own or are explicitly authorized to test — port scanning third parties can be illegal.`,
    ],
    why: `Interviewers ask "how does a port scanner actually work?" The answer is a TCP connect() per port plus a banner read — and being able to write it in ~10 lines of sockets is the credibility signal.`,
    keyPoints: [
      "A successful TCP connect() means the port is open (service listening).",
      "Banner-grabbing (recv on connect) fingerprints the service/version.",
      "Sockets can't run in a browser — do it in the net-labs Codespace lab.",
    ],
    concept: `A successful TCP connect() means a service is listening; timeout and concurrency decide the scan's accuracy and speed.`,
    task: `Your connect-scanner uses a 0.1s timeout and, over a slow VPN, keeps reporting a service you KNOW is up as "closed" about half the time. What's the real fix?`,
    options: [
      "Raise the timeout and add a retry — 0.1s is too short for a slow path, so late SYN-ACKs get missed and look 'closed'",
      "Switch the scan to UDP — TCP is unreliable for web ports",
      "Accept it — a port genuinely flaps open/closed, so scanning can't be trusted",
      "Open all 65,535 ports at once with no concurrency limit to go faster",
    ],
    answer: 0,
    explanation: "A dropped or late SYN-ACK inside an aggressive timeout looks exactly like 'closed'. On slow links you raise the timeout and retry (and bound concurrency so you don't exhaust sockets). It's a tuning problem, not a protocol one — tune yours in net-labs/recon.",
    solutionText: "Raise the timeout and add a retry — 0.1s is too short for a slow path, so late SYN-ACKs get missed and look 'closed'",
    references: [
      { title: "nmap — port scanning techniques", url: "https://nmap.org/book/man-port-scanning-techniques.html" },
      { title: "Cloudflare — OSI model", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
  },
  {
    id: "cap1", world: "w1", title: "Capstone: Read the 5-Tuple", xp: 150, kind: "fill",
    story: `A laptop browses to an HTTPS site, resolving the name first. Place each piece of that exchange on the right layer, transport and port.`,
    deepDive: `Every control you design keys off the 5-tuple and the OSI layer a protocol lives at: routing is <b>L3</b> (IP), ports are <b>L4</b>, a DNS query normally rides <b>UDP/53</b>, and HTTPS is <b>TCP/443</b>.`,
    why: `Interviewers open with "where does X live?" — mapping routing, transport and ports correctly is the vocabulary everything else is built on.`,
    keyPoints: ["IP routing = Layer 3; ports = Layer 4.", "DNS query = UDP/53; HTTPS = TCP/443.", "The 5-tuple (src/dst IP+port, proto) identifies a flow."],
    references: [
      { title: "Cloudflare — OSI model", url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/" },
      { title: "📺 PowerCert Animated Videos (networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `Fill the OSI layer number for IP routing, the transport for a standard DNS lookup, and the HTTPS destination port.`,
    task: `Complete the three facts for the browse-to-HTTPS exchange.`,
    fields: [
      { id: "layer", label: "OSI layer NUMBER where IP routing happens", placeholder: "e.g. 2", answers: ["3", "l3", "layer 3"] },
      { id: "dns", label: "Transport for a standard DNS query (tcp/udp)", placeholder: "tcp or udp", answers: ["udp"] },
      { id: "https", label: "Destination port for HTTPS", placeholder: "number", answers: ["443"] },
    ],
    hints: [],
    solutionText: "Layer 3 (routing) · DNS over UDP · HTTPS on 443",
  },

  /* ================= W2: SUBNETTING ================= */
  {
    id: "n6", world: "w2", title: "Find the Network", xp: 80, kind: "fill",
    story: `Given any host IP and prefix, you must find its network address — the basis of every ACL.`,
    deepDive: `The <b>network address</b> is the first address of the block a host belongs to. The fast method (no binary needed):
<ol>
<li>Find the <b>block size</b> = 256 − (the mask octet). For /27 the mask is 255.255.255.<b>224</b>, so block size = 256 − 224 = <b>32</b>.</li>
<li>Find the "interesting octet" (the one the prefix lands in). For /27 that's the 4th octet.</li>
<li>The network is the largest multiple of the block size that is ≤ the host's value in that octet.</li>
</ol>
<p>Formally it's a bitwise <b>AND</b> of the IP and the mask, but the block-size trick is what people use under interview pressure.</p>`,
    examples: [
      `<b>192.168.10.37 /27:</b> block size 32 → multiples are .0, .32, .64, .96. 37 falls in the .32–.63 block → <b>network 192.168.10.32</b>, broadcast .63.`,
      `<b>10.0.0.0 /22:</b> the prefix lands in the 3rd octet; block size there = 256 − 252 = 4 → blocks .0–.3, .4–.7 … → network <b>10.0.0.0</b>, broadcast 10.0.3.255.`,
      `<b>172.16.5.0 /28:</b> block size 16 → .0, .16, .32 … → network <b>172.16.5.0</b>, hosts .1–.14, broadcast .15.`,
    ],
    pitfalls: [
      `Working in the wrong octet — a /22 affects the 3rd octet, not the 4th.`,
      `Rounding up instead of down: the network is the multiple <i>at or below</i> the host value.`,
      `Forgetting that the host IP itself is usually inside the block, not the network address.`,
    ],
    why: `Finding the network address is the atomic skill behind writing ACLs, defining routes, and troubleshooting "why can't these two hosts talk?" It appears in nearly every subnetting interview.`,
    keyPoints: [
      "block size = 256 − mask octet.",
      "Network = largest multiple of the block size ≤ host's value in the interesting octet.",
      "Broadcast = next block boundary − 1; it's the mask AND the IP, done fast.",
    ],
    references: [
      { title: "Wikipedia — CIDR (network/broadcast)", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "Cloudflare — What is a subnet?", url: "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/" },
      { title: "📺 PowerCert Animated Videos (subnetting)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `A <code>/27</code> has a block size of 32 in the last octet (networks at .0, .32, .64, .96 …). The host's network is the block it falls into.
<pre>192.168.10.37 /27  -> .37 falls in .32–.63  -> network .32</pre>`,
    task: `What is the network address of <code>192.168.10.37/27</code>?`,
    fields: [{ id: "net", label: "network address", placeholder: "x.x.x.x", answers: ["192.168.10.32"] }],
    hints: ["/27 block size = 256-224 = 32.", "Which multiple of 32 is just below 37? -> 32"],
    solutionText: "192.168.10.32",
  },
  {
    id: "n7", world: "w2", title: "Find the Broadcast", xp: 90, kind: "fill",
    deepDive: `The <b>broadcast address</b> is the last address of a subnet (all host bits set to 1) — traffic to it reaches every host in the subnet. Fast method:
<ol>
<li>Find the block size = 256 − mask octet. For <code>/22</code> the mask is 255.255.<b>252</b>.0 → block size = 256 − 252 = <b>4</b> in the 3rd octet.</li>
<li>The network starts at a multiple of the block size; the broadcast is <b>one less than the next</b> block boundary.</li>
</ol>
<pre>10.0.0.0 /22 -> 3rd-octet blocks 0-3, 4-7 ... -> network 10.0.0.0, broadcast 10.0.3.255</pre>`,
    examples: [
      `<b>10.0.0.0/22:</b> covers 10.0.0.0 – 10.0.3.255; broadcast = 10.0.3.255.`,
      `<b>192.168.1.0/26:</b> block size 64 → broadcast 192.168.1.63.`,
    ],
    pitfalls: [
      `For prefixes like /22, the "interesting octet" is the 3rd, not the 4th — work in the right octet.`,
      `Broadcast is the last address of <i>this</i> block, i.e. next-boundary − 1, not the next network.`,
      `/31 and /32 have no usable broadcast in the normal sense (point-to-point / single host).`,
    ],
    why: `Broadcast boundaries define where a subnet ends — essential for ACLs, DHCP scopes, and spotting overlaps. It's a guaranteed subnetting interview item.`,
    keyPoints: [
      "Broadcast = all host bits 1 = last address of the block.",
      "block size = 256 − mask octet; broadcast = next boundary − 1.",
      "Work in the octet the prefix lands in.",
    ],
    references: [
      { title: "Cloudflare — What is a subnet?", url: "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/" },
      { title: "Wikipedia — Broadcast address", url: "https://en.wikipedia.org/wiki/Broadcast_address" },
      { title: "Wikipedia — CIDR / subnetting", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "📺 PowerCert Animated Videos (subnetting)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `The broadcast address ends a subnet — and a /22 spills across octets.`,
    concept: `A <code>/22</code> borrows into the 3rd octet with a block size of 4 (0–3, 4–7 …).
<pre>10.0.0.0 /22 -> network 10.0.0.0, broadcast 10.0.3.255</pre>`,
    task: `What is the broadcast address of <code>10.0.0.0/22</code>?`,
    fields: [{ id: "bc", label: "broadcast address", placeholder: "x.x.x.x", answers: ["10.0.3.255"] }],
    hints: ["/22 block size in 3rd octet = 256-252 = 4 -> covers .0-.3", "Broadcast = last address = 10.0.3.255"],
    solutionText: "10.0.3.255",
  },
  {
    id: "n8", world: "w2", title: "First & Last Host", xp: 90, kind: "fill",
    deepDive: `Usable host range sits <i>between</i> the reserved network and broadcast addresses:
<pre>first host = network + 1
last host  = broadcast − 1</pre>
<p>For <code>172.16.5.0/28</code> (block size 16): network .0, broadcast .15 → usable hosts .1 through .14.</p>`,
    examples: [
      `<b>172.16.5.0/28:</b> first 172.16.5.1, last 172.16.5.14 (14 usable).`,
      `<b>Gateway convention:</b> teams often assign the first (.1) or last usable address to the router.`,
    ],
    pitfalls: [
      `Don't hand out the network or broadcast address to a host — they're reserved.`,
      `/31 is the exception (RFC 3021): both addresses are usable for point-to-point links.`,
      `Off-by-one: first = network+1, last = broadcast−1 (not network/broadcast themselves).`,
    ],
    why: `Assigning gateways, static IPs, and DHCP ranges all require the usable host boundaries. It's a staple of subnetting questions.`,
    keyPoints: [
      "Usable range = network+1 … broadcast−1.",
      "Network and broadcast are reserved (except /31).",
      "Gateways conventionally take the first or last usable IP.",
    ],
    references: [
      { title: "Wikipedia — Subnetwork", url: "https://en.wikipedia.org/wiki/Subnetwork" },
      { title: "RFC 3021 — /31 point-to-point", url: "https://datatracker.ietf.org/doc/html/rfc3021" },
      { title: "Wikipedia — CIDR / subnetting", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "📺 PowerCert Animated Videos (subnetting)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `Assigning gateways and ranges means knowing the usable host boundaries.`,
    concept: `In <code>172.16.5.0/28</code> (block size 16): network .0, broadcast .15, so usable hosts are .1 … .14.`,
    task: `For <code>172.16.5.0/28</code>, give the first and last usable host.`,
    fields: [
      { id: "first", label: "first host", placeholder: "x.x.x.x", answers: ["172.16.5.1"] },
      { id: "last", label: "last host", placeholder: "x.x.x.x", answers: ["172.16.5.14"] },
    ],
    hints: ["/28 = 16 addresses (.0-.15).", "First = network+1, Last = broadcast-1."],
    solutionText: "first 172.16.5.1, last 172.16.5.14",
  },
  {
    id: "n9", world: "w2", title: "Right-Size It", xp: 100, kind: "fill",
    deepDive: `Pick the <b>smallest</b> subnet that still fits the hosts you need (plus modest growth). Work the host formula backward:
<pre>usable = 2^(32−prefix) − 2
need 50 -> /26 gives 62 (fits), /27 gives 30 (too small)</pre>
<p>Right-sizing is "least privilege" for address space: oversized subnets waste addresses and enlarge a segment's blast radius; undersized ones force painful renumbering.</p>`,
    examples: [
      `<b>50 hosts → /26</b> (62 usable, a little headroom).`,
      `<b>Sizing table:</b> /29→6, /28→14, /27→30, /26→62, /25→126, /24→254.`,
    ],
    pitfalls: [
      `Forgetting the −2 (network+broadcast) when checking if a prefix fits.`,
      `No growth headroom forces re-subnetting later; too much waste bloats segments.`,
      `Smaller prefix number = larger subnet — easy to invert under pressure.`,
    ],
    why: `VLSM / right-sizing is core network design and a frequent "what's the smallest subnet for N hosts?" question. It also ties to segmentation (smaller = tighter blast radius).`,
    keyPoints: [
      "Smallest prefix where 2^(32−prefix)−2 ≥ needed hosts.",
      "Leave modest growth headroom; avoid gross waste.",
      "Right-sizing = least privilege for address space.",
    ],
    references: [
      { title: "Wikipedia — VLSM", url: "https://en.wikipedia.org/wiki/Variable-length_subnet_masking" },
      { title: "Cloudflare — What is a subnet?", url: "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/" },
      { title: "Wikipedia — CIDR / subnetting", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "📺 PowerCert Animated Videos (subnetting)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `Least privilege applies to subnets too — don't hand out a /16 for 50 hosts.`,
    concept: `Pick the <b>smallest</b> subnet that still fits the hosts:
<pre>/26 -> 62 usable   (fits 50)
/27 -> 30 usable   (too small)</pre>`,
    task: `You need to fit <b>50 hosts</b>. What is the smallest prefix (e.g. /26) that works?`,
    fields: [{ id: "prefix", label: "smallest prefix", placeholder: "/26", answers: ["/26", "26"] }],
    hints: ["/27 gives 30 (too small).", "/26 gives 62 — just enough."],
    solutionText: "/26",
  },
  {
    id: "n10", world: "w2", title: "Is It In Range?", xp: 90, kind: "quiz",
    deepDive: `"Does IP X fall in subnet Y?" is constant ACL/troubleshooting work. Find the block the subnet starts at and whether X lands inside it:
<pre>/26 -> block size 64 -> blocks .0-.63, .64-.127, .128-.191, .192-.255
192.168.1.128/26 covers .128 - .191  -> is .130 inside? yes</pre>
<p>Formally it's <code>(IP AND mask) == (network AND mask)</code>; the block-size method is the fast mental version.</p>`,
    examples: [
      `<b>192.168.1.130 in 192.168.1.128/26?</b> block .128–.191 → yes.`,
      `<b>192.168.1.200 in 192.168.1.128/26?</b> .200 is in the .192–.255 block → no.`,
    ],
    pitfalls: [
      `Using the wrong block size (mis-reading the prefix) puts the boundaries in the wrong place.`,
      `Boundary values: .128 and .191 are in the block; .127 and .192 are not.`,
      `Overlapping/typo'd subnets cause silent routing/ACL bugs — double-check boundaries.`,
    ],
    why: `Determining membership underlies writing ACLs, debugging "why can't these talk?", and spotting subnet overlaps — a daily network/security task.`,
    keyPoints: [
      "Membership = IP falls within the subnet's block.",
      "Compute block size, find the block, check boundaries.",
      "Equivalent to (IP AND mask) == network.",
    ],
    references: [
      { title: "Wikipedia — CIDR", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "RFC 4632 — CIDR", url: "https://datatracker.ietf.org/doc/html/rfc4632" },
      { title: "📺 PowerCert Animated Videos (subnetting)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `ACL troubleshooting is constant "does this IP fall in that block?" work.`,
    concept: `A <code>/26</code> has block size 64 (.0–.63, .64–.127, .128–.191, .192–.255).`,
    task: `Your ACL permits <code>10.20.30.128/26</code> to reach the database, but host <code>10.20.30.200</code> keeps getting denied. Is that host actually inside the range your ACL allows?`,
    options: ["No — .200 falls in the .192–.255 block, outside .128/26", "Yes — a /26 covers .128 through .255", "Yes — .200 is inside the .128–.191 block", "Only if the mask were changed to /24"],
    answer: 0,
    explanation: "A /26 has block size 64, so 10.20.30.128/26 covers .128–.191 only. .200 sits in the next block (.192–.255), so it's outside the ACL — that's the denial. Widening to /25 (.128–.255) would include it.",
    hints: ["/26 block size is 64 — where does the .128 block end?", "Which block holds .200: .128–.191 or .192–.255?"],
    solutionText: "No — .200 falls in the .192–.255 block, outside .128/26",
  },

  {
    id: "cap2", world: "w2", title: "Capstone: Subnet the Branch", xp: 170, kind: "fill",
    story: `A branch office is assigned <code>10.20.30.0/26</code>. Work out the whole block the way you would on an interview whiteboard.`,
    deepDive: `A <code>/26</code> has block size 64, so the ranges step .0, .64, .128, .192. For <code>10.20.30.0/26</code>: network <code>.0</code>, broadcast <code>.63</code>, usable hosts <code>62</code> (2^6 − 2), first host <code>.1</code>, last host <code>.62</code>.`,
    why: `"Here's a CIDR — give me the network, broadcast, and host range" is the classic subnetting drill. Doing it fast and correctly is table stakes for a network role.`,
    keyPoints: ["/26 → block size 64; usable = 2^6 − 2 = 62.", "Network = first address; broadcast = last.", "First/last host sit just inside the boundaries."],
    references: [
      { title: "Wikipedia — CIDR", url: "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing" },
      { title: "📺 PowerCert Animated Videos (subnetting)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `For <code>10.20.30.0/26</code> compute network, broadcast, usable host count, first and last host.`,
    task: `Fill in the five values for <code>10.20.30.0/26</code>.`,
    fields: [
      { id: "net", label: "Network address", placeholder: "x.x.x.x", answers: ["10.20.30.0"] },
      { id: "bc", label: "Broadcast address", placeholder: "x.x.x.x", answers: ["10.20.30.63"] },
      { id: "hosts", label: "Usable host count", placeholder: "number", answers: ["62"] },
      { id: "first", label: "First usable host", placeholder: "x.x.x.x", answers: ["10.20.30.1"] },
      { id: "last", label: "Last usable host", placeholder: "x.x.x.x", answers: ["10.20.30.62"] },
    ],
    hints: [],
    solutionText: "net 10.20.30.0 · bc 10.20.30.63 · 62 hosts · .1–.62",
  },

  /* ================= W3: FIREWALLS & ACLS ================= */
  {
    id: "n11", world: "w3", title: "Your First Rule", xp: 90, kind: "firewall",
    deepDive: `A firewall rule (ACL entry) matches traffic by <b>action, protocol, source, destination, and port</b>, and either permits or drops it. Rules are evaluated <b>top-down, first match wins</b>, and anything unmatched hits the implicit <b>default deny</b>.
<pre>allow tcp internet dmz 443   # let the world reach the web server on HTTPS
# everything else -> dropped by default deny</pre>
<p>This is a stateless packet-filter view; a stateful firewall additionally tracks connections (next lessons).</p>`,
    examples: [
      `<b>Permit web:</b> one rule allows internet→dmz:443; SSH (22) and internal access stay blocked by default.`,
      `<b>Real syntax parallels:</b> AWS security group inbound rule, iptables <code>-A</code>, Cisco <code>permit tcp ... eq 443</code>.`,
    ],
    pitfalls: [
      `Being too broad (allowing a whole zone or <code>any</code> port) opens far more than intended — be specific.`,
      `Forgetting that the default is deny — you only need to permit what's required.`,
      `Order matters once you have several rules (covered next).`,
    ],
    why: `Writing precise allow rules over an implicit default-deny is the foundation of every firewall/ACL/security-group. Interviewers expect "default deny, permit only what's needed".`,
    keyPoints: [
      "Rules match action/proto/src/dst/port; first match wins.",
      "Default deny — explicitly permit only what's needed.",
      "Be specific: avoid broad zone/any-port allows.",
    ],
    references: [
      { title: "AWS — Security groups", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html" },
      { title: "NIST SP 800-41r1 — Firewalls", url: "https://csrc.nist.gov/pubs/sp/800/41/r1/final" },
      { title: "Cloudflare — What is a firewall?", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/" },
      { title: "Wikipedia — Firewall (computing)", url: "https://en.wikipedia.org/wiki/Firewall_(computing)" },
    ],
    story: `🧱 The simulator is live. Write firewall rules below; every run evaluates them against real traffic flows and shows pass/drop in the topology.`,
    concept: `Rule syntax — one per line:
<pre>action proto src dst [port]</pre>
<ul><li><b>action</b>: allow / deny</li>
<li><b>proto</b>: tcp / udp / icmp / any</li>
<li><b>src / dst</b>: a zone (internet, dmz, internal, db…) or any</li>
<li><b>port</b>: a number or any (optional)</li></ul>
Rules are read <b>top-down, first match wins</b>, and anything not matched is <b>denied by default</b>.`,
    task: `Let web users reach the DMZ web server: allow TCP from <code>internet</code> to <code>dmz</code> on port <code>443</code>. Everything else should stay blocked.`,
    starter: `# action proto src dst port\n# your rule here:\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "Web user → HTTPS", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "dmz", port: 22, desc: "Internet → SSH on web", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "internal", port: 443, desc: "Internet → internal app", expect: "deny" },
    ],
    hints: ["One line: allow tcp internet dmz 443", "Default deny handles the other two for you."],
    solution: `allow tcp internet dmz 443`,
    solutionText: `allow tcp internet dmz 443`,
  },
  {
    id: "n12", world: "w3", title: "Default Deny", xp: 100, kind: "firewall",
    deepDive: `<b>Default deny</b> (allowlist) is the single most important firewall principle: block everything, then permit only the specific flows the business needs. The opposite (default allow + blocklist) is a losing game — you can't enumerate every bad thing.
<pre>allow tcp internet dmz 80
allow tcp internet dmz 443
# NO broad allow -> 22, 3389, everything else is denied</pre>`,
    examples: [
      `<b>Open only web:</b> permit 80 and 443 to the DMZ; SSH/RDP and all else are implicitly dropped.`,
      `<b>Positive security model:</b> same idea as a WAF allowlist or zero-trust "never trust, verify explicitly".`,
    ],
    pitfalls: [
      `Adding a broad "allow any" to "make it work" silently reopens everything — never do this to debug.`,
      `Missing a legitimately-needed flow breaks the app; enumerate required flows carefully.`,
      `Leaving temporary permit rules in place after troubleshooting.`,
    ],
    why: `"Default deny vs default allow" is a fundamental security-design question. Allowlisting is the expected, defensible answer across firewalls, WAFs, and zero trust.`,
    keyPoints: [
      "Default deny + explicit allowlist of required flows.",
      "You can't blocklist every bad thing — allowlist the good.",
      "Never add broad 'allow any' to force things to work.",
    ],
    references: [
      { title: "NIST — Zero Trust Architecture (SP 800-207)", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
      { title: "OWASP — Positive security model", url: "https://owasp.org/www-community/Positive_security_model" },
      { title: "Cloudflare — What is a firewall?", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/" },
      { title: "Wikipedia — Firewall (computing)", url: "https://en.wikipedia.org/wiki/Firewall_(computing)" },
    ],
    story: `A hardened firewall allows only what's needed and drops the rest. Open just web.`,
    concept: `List each permitted flow explicitly; the implicit default-deny blocks the rest. Don't add broad allows.`,
    task: `Allow TCP <code>internet → dmz</code> on <code>80</code> and <code>443</code> only. SSH (22) and RDP (3389) must be denied.`,
    starter: `# allow only web to the DMZ\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "HTTPS", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "dmz", port: 80, desc: "HTTP", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "dmz", port: 22, desc: "SSH", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "dmz", port: 3389, desc: "RDP", expect: "deny" },
    ],
    hints: ["Two allow lines — one per port.", "Do NOT add 'allow ... any' — that would open 22 and 3389."],
    solution: `allow tcp internet dmz 443\nallow tcp internet dmz 80`,
    solutionText: `allow tcp internet dmz 443\nallow tcp internet dmz 80`,
  },
  {
    id: "n13", world: "w3", title: "Order Matters", xp: 120, kind: "firewall",
    deepDive: `Because evaluation is <b>first match wins</b>, rule order changes behavior. A specific <code>deny</code> placed <i>after</i> a broad <code>allow</code> never fires — the allow already matched.
<pre># WRONG: telnet is allowed because the broad allow matches first
allow tcp internal internet any
deny  tcp internal internet 23

# RIGHT: specific deny first
deny  tcp internal internet 23
allow tcp internal internet any</pre>`,
    examples: [
      `<b>Exceptions before generals:</b> put narrow deny/allow rules above broad ones.`,
      `<b>Real impact:</b> misordered ACLs are a top cause of "the rule exists but traffic still passes/blocks".`,
    ],
    pitfalls: [
      `A shadowed rule (unreachable because an earlier rule always matches) is a silent misconfiguration.`,
      `Appending new rules to the bottom can place them after a catch-all — check position, not just existence.`,
      `Large ACLs drift into shadowing over time; audit with analyzers.`,
    ],
    why: `Rule ordering/shadowing is a classic real-world firewall bug and a favorite interview gotcha. "First match wins, so specific-before-broad" is the key insight.`,
    keyPoints: [
      "First match wins — order is behavior.",
      "Place specific exceptions above broad rules.",
      "Watch for shadowed (unreachable) rules.",
    ],
    references: [
      { title: "Cisco — ACL order of operations", url: "https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html" },
      { title: "NIST SP 800-41r1 — Firewall policy", url: "https://csrc.nist.gov/pubs/sp/800/41/r1/final" },
      { title: "Cloudflare — What is a firewall?", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/" },
      { title: "Wikipedia — Firewall (computing)", url: "https://en.wikipedia.org/wiki/Firewall_(computing)" },
    ],
    story: `First match wins. A specific deny placed AFTER a broad allow never fires — a classic real-world bug. Fix the order.`,
    concept: `These rules are in the wrong order. Because the broad <code>allow</code> is first, the Telnet <code>deny</code> below it is dead. Reorder so Telnet (23) is blocked while other outbound web still works.`,
    task: `Make it so <code>internal → internet</code> is allowed, EXCEPT TCP port <code>23</code> (Telnet), which must be denied.`,
    starter: `allow tcp internal internet any\ndeny tcp internal internet 23\n`,
    flows: [
      { proto: "tcp", src: "internal", dst: "internet", port: 443, desc: "Outbound HTTPS", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "internet", port: 23, desc: "Outbound Telnet", expect: "deny" },
      { proto: "tcp", src: "internal", dst: "internet", port: 80, desc: "Outbound HTTP", expect: "allow" },
    ],
    hints: ["Put the specific deny ABOVE the broad allow.", "deny tcp internal internet 23\\nallow tcp internal internet any"],
    solution: `deny tcp internal internet 23\nallow tcp internal internet any`,
    solutionText: `deny tcp internal internet 23\nallow tcp internal internet any`,
  },
  {
    id: "n14", world: "w3", title: "Outbound ≠ Inbound", xp: 120, kind: "firewall",
    deepDive: `A <b>stateful</b> firewall tracks connections in a state table. When an internal host <i>initiates</i> an outbound connection, the firewall automatically permits the <b>return</b> traffic for that established session — you do <b>not</b> open an inbound rule for it.
<pre>allow tcp internal internet 443   # outbound web; replies auto-allowed
# the internet still CANNOT initiate inbound to internal (default deny)</pre>
<p>This is why a stateful firewall needs only the initiating-direction rule; unsolicited inbound stays blocked.</p>`,
    examples: [
      `<b>Browsing works, inbound doesn't:</b> internal→internet:443 allowed; internet→internal:anything stays denied.`,
      `<b>Contrast NACLs:</b> stateless filters (AWS NACLs) require you to allow the return/ephemeral ports explicitly.`,
    ],
    pitfalls: [
      `Confusing stateful with stateless — on a stateless ACL you MUST add return-traffic rules (ephemeral ports).`,
      `Opening an inbound rule "so replies work" on a stateful firewall needlessly exposes the host.`,
      `Allowing broad outbound can still enable exfil/C2 — pair with egress filtering (next lesson).`,
    ],
    why: `Stateful vs stateless and "why don't I need an inbound rule for replies?" are standard firewall interview questions. Understanding the state table is the differentiator.`,
    keyPoints: [
      "Stateful firewalls auto-allow established return traffic.",
      "Only permit the initiating direction; inbound stays denied.",
      "Stateless ACLs need explicit return-traffic rules.",
    ],
    references: [
      { title: "Cloudflare — Stateful vs stateless firewall", url: "https://www.cloudflare.com/learning/security/what-is-stateful-inspection/" },
      { title: "AWS — Security groups (stateful) vs NACLs (stateless)", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html" },
      { title: "Cloudflare — What is a firewall?", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/" },
      { title: "Wikipedia — Firewall (computing)", url: "https://en.wikipedia.org/wiki/Firewall_(computing)" },
    ],
    story: `On a <b>stateful</b> firewall, allowing an outbound connection automatically allows its return traffic — but it does NOT let the internet start a new inbound connection.`,
    concept: `You only need to permit the connection's <i>initiating</i> direction. Return packets for established sessions are allowed automatically. Unsolicited inbound stays blocked by default.`,
    task: `Allow internal users to browse HTTPS (<code>internal → internet:443</code>). Do NOT allow the internet to initiate connections inbound to internal.`,
    starter: `# permit outbound web only\n`,
    flows: [
      { proto: "tcp", src: "internal", dst: "internet", port: 443, desc: "User browsing out", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "internal", port: 443, desc: "Internet initiating inbound", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "internal", port: 3389, desc: "Internet → RDP inbound", expect: "deny" },
    ],
    hints: ["Just one outbound allow is enough.", "allow tcp internal internet 443 — default deny blocks inbound."],
    solution: `allow tcp internal internet 443`,
    solutionText: `allow tcp internal internet 443`,
  },
  {
    id: "n15", world: "w3", title: "Egress Filtering", xp: 130, kind: "firewall",
    deepDive: `Most firewalls lock down inbound but leave <b>outbound</b> wide open — a gift to malware, which needs egress for <b>C2</b> and <b>data exfiltration</b>. Egress filtering allowlists only sanctioned outbound services.
<pre>allow tcp internal internet 443   # HTTPS
allow udp internal internet 53    # DNS
# SMTP(25), IRC(6667), random high ports -> denied</pre>`,
    examples: [
      `<b>Allow only what's needed out:</b> 443 + 53; block 25 (spam/exfil) and odd C2 ports.`,
      `<b>Force proxying:</b> require outbound web through a filtering proxy so you can inspect/allowlist destinations.`,
    ],
    pitfalls: [
      `DNS (53) and HTTPS (443) are themselves exfil channels (DNS tunneling, HTTPS C2) — egress filtering helps but isn't complete; add inspection/monitoring.`,
      `Over-tight egress breaks legitimate updates/telemetry — enumerate needs first.`,
      `Allowing all outbound "for convenience" defeats the control entirely.`,
    ],
    why: `Egress filtering is an underused, high-value control that breaks the attacker kill chain (exfil/C2). Calling it out — and noting DNS/HTTPS can still tunnel — signals mature defense thinking.`,
    keyPoints: [
      "Allowlist outbound; don't leave egress wide open.",
      "Chokes malware C2 and data exfiltration.",
      "DNS/HTTPS can still tunnel — add inspection/monitoring.",
    ],
    references: [
      { title: "SANS — Egress filtering", url: "https://www.sans.org/white-papers/1059/" },
      { title: "MITRE ATT&CK — Exfiltration", url: "https://attack.mitre.org/tactics/TA0010/" },
      { title: "Cloudflare — What is a firewall?", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/" },
      { title: "Wikipedia — Firewall (computing)", url: "https://en.wikipedia.org/wiki/Firewall_(computing)" },
    ],
    story: `Attackers exfiltrate and call home over odd ports. Lock down what internal hosts may send OUT.`,
    concept: `Egress (outbound) filtering limits internal → internet to only sanctioned services, choking malware C2 and data theft.`,
    task: `Allow <code>internal → internet</code> on TCP <code>443</code> and UDP <code>53</code> (DNS) only. Block SMTP (25) and IRC (6667) used for exfil/C2.`,
    starter: `# allow only sanctioned egress\n`,
    flows: [
      { proto: "tcp", src: "internal", dst: "internet", port: 443, desc: "HTTPS", expect: "allow" },
      { proto: "udp", src: "internal", dst: "internet", port: 53, desc: "DNS", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "internet", port: 25, desc: "SMTP (exfil)", expect: "deny" },
      { proto: "tcp", src: "internal", dst: "internet", port: 6667, desc: "IRC C2", expect: "deny" },
    ],
    hints: ["Mind the protocol: DNS is udp.", "allow tcp internal internet 443\\nallow udp internal internet 53"],
    solution: `allow tcp internal internet 443\nallow udp internal internet 53`,
    solutionText: `allow tcp internal internet 443\nallow udp internal internet 53`,
  },

  {
    id: "cap3", world: "w3", title: "Capstone: Three-Tier Policy", xp: 180, kind: "firewall",
    story: `🏆 Write the firewall policy for a classic three-tier app: users reach web, web reaches app, app reaches db — and nothing skips a tier.`,
    deepDive: `Default-deny plus one allow per required adjacency: <code>internet→dmz:443</code>, <code>dmz→app:8080</code>, <code>app→db:5432</code>. Everything else (internet straight to app or db, web straight to db) is denied by the default.`,
    why: `The three-tier lockdown is the canonical firewall exercise — least-privilege, tier-by-tier, with default-deny doing the heavy lifting.`,
    keyPoints: ["One allow per required adjacency; default-deny the rest.", "No tier-skipping (internet→db, web→db stay blocked).", "Be specific — avoid broad 'any' destinations."],
    references: [
      { title: "NIST SP 800-41r1 — Firewall policy", url: "https://csrc.nist.gov/pubs/sp/800/41/r1/final" },
      { title: "Cloudflare — What is a firewall?", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/" },
      { title: "Wikipedia — Firewall (computing)", url: "https://en.wikipedia.org/wiki/Firewall_(computing)" },
    ],
    concept: `Allow only: internet→dmz:443, dmz→app:8080, app→db:5432. Default-deny blocks the dangerous flows.`,
    task: `Write rules so all six flows below match their expected verdict.`,
    starter: `# action proto src dst port — default-deny blocks the rest\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "User → Web", expect: "allow" },
      { proto: "tcp", src: "dmz", dst: "app", port: 8080, desc: "Web → App", expect: "allow" },
      { proto: "tcp", src: "app", dst: "db", port: 5432, desc: "App → DB", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "db", port: 5432, desc: "Internet → DB (skip tiers)", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "app", port: 8080, desc: "Internet → App (skip web)", expect: "deny" },
      { proto: "tcp", src: "dmz", dst: "db", port: 5432, desc: "Web → DB (skip app)", expect: "deny" },
    ],
    hints: [],
    solution: `allow tcp internet dmz 443\nallow tcp dmz app 8080\nallow tcp app db 5432`,
    solutionText: `allow tcp internet dmz 443\nallow tcp dmz app 8080\nallow tcp app db 5432`,
  },

  /* ================= W4: SEGMENTATION ================= */
  {
    id: "n16", world: "w4", title: "Three-Tier Lockdown", xp: 150, kind: "firewall",
    deepDive: `The classic secure web architecture is three tiers, each only talking to its neighbour:
<pre>internet --443--> [DMZ: web] --8080--> [internal: app] --3306--> [db]</pre>
<p>The database is never reachable from the internet or directly from web — a breach of the web tier still can't touch the DB without going through app. This is <b>segmentation</b>: contain blast radius by allowing only adjacent, required flows.</p>`,
    examples: [
      `<b>Permit the chain:</b> internet→dmz:443, dmz→internal:8080, internal→db:3306 — and nothing else.`,
      `<b>Blocked by design:</b> internet→db, web→db direct, internet→app all denied by default.`,
    ],
    pitfalls: [
      `Allowing the web tier to reach the DB directly (skipping app) defeats the tiering — a common real-world shortcut.`,
      `Over-broad "internal can reach anything" rules collapse the segmentation.`,
      `Forgetting management/backup paths — design those explicitly rather than leaving a broad hole.`,
    ],
    why: `Three-tier segmentation is a canonical design question ("how would you architect a secure web app network?"). Allowing only adjacent required flows is the textbook answer.`,
    keyPoints: [
      "Each tier talks only to its neighbour on the needed port.",
      "DB unreachable from internet or directly from web.",
      "Segmentation contains blast radius.",
    ],
    references: [
      { title: "NIST — Zero Trust Architecture (SP 800-207)", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
      { title: "AWS — Multi-tier VPC design", url: "https://docs.aws.amazon.com/whitepapers/latest/web-application-hosting-best-practices/network-segmentation.html" },
      { title: "Wikipedia — Network segmentation", url: "https://en.wikipedia.org/wiki/Network_segmentation" },
    ],
    story: `🔀 Classic web→app→db architecture. Each tier talks ONLY to its neighbour. The database must never be reachable from the internet or directly from web.`,
    concept: `Zones: <code>internet</code> → <code>dmz</code> (web) → <code>internal</code> (app) → <code>db</code> (database). Permit only the adjacent, required flows.`,
    task: `Allow: users→web (internet→dmz:443), web→app (dmz→internal:8080), app→db (internal→db:3306). Everything else (esp. internet→db, web→db) denied.`,
    starter: `# wire up the three tiers, nothing more\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "User → Web", expect: "allow" },
      { proto: "tcp", src: "dmz", dst: "internal", port: 8080, desc: "Web → App", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "db", port: 3306, desc: "App → DB", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "db", port: 3306, desc: "Internet → DB", expect: "deny" },
      { proto: "tcp", src: "dmz", dst: "db", port: 3306, desc: "Web → DB (skip app)", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "internal", port: 8080, desc: "Internet → App", expect: "deny" },
    ],
    hints: ["Exactly three allow lines, one per tier hop.", "allow tcp internet dmz 443 / allow tcp dmz internal 8080 / allow tcp internal db 3306"],
    solution: `allow tcp internet dmz 443\nallow tcp dmz internal 8080\nallow tcp internal db 3306`,
    solutionText: `allow tcp internet dmz 443\nallow tcp dmz internal 8080\nallow tcp internal db 3306`,
  },
  {
    id: "n17", world: "w4", title: "Microsegmentation", xp: 90, kind: "quiz",
    deepDive: `Traditional segmentation guards the perimeter (north-south). <b>Microsegmentation</b> pushes policy down to the <b>individual workload</b> — often identity/host-based rather than purely IP — to control <b>east-west</b> (lateral) traffic inside a segment.
<p>So even if an attacker lands on one workload, they can't freely pivot to its neighbours. It's a core enabler of zero trust in data centers / Kubernetes.</p>`,
    examples: [
      `<b>Per-workload policy:</b> the web pod may talk to the app pod on 8080 and nothing else — enforced at the workload, not just a zone boundary.`,
      `<b>Implementations:</b> Kubernetes NetworkPolicies, service mesh mTLS, host-based firewalls, NSX/Illumio.`,
    ],
    pitfalls: [
      `IP-based rules drift as workloads move/scale — microsegmentation uses identity/labels to stay correct.`,
      `Too granular too fast is unmanageable — start with high-value segments and expand.`,
      `Without visibility (flow maps) you'll block legitimate east-west traffic.`,
    ],
    why: `Microsegmentation and limiting lateral movement are central to zero-trust discussions. Knowing it's identity-based and targets east-west traffic is the depth interviewers want.`,
    keyPoints: [
      "Policy at the workload level, not just the perimeter.",
      "Limits east-west / lateral movement after a breach.",
      "Identity/label-based; enabler of zero trust.",
    ],
    references: [
      { title: "NIST — Zero Trust Architecture (SP 800-207)", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
      { title: "Kubernetes — Network Policies", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/" },
      { title: "Wikipedia — Network segmentation", url: "https://en.wikipedia.org/wiki/Network_segmentation" },
    ],
    story: `Zero-trust networking pushes controls down to the workload.`,
    concept: `<b>Microsegmentation</b> enforces per-workload policy (often host/identity based), limiting <b>east-west</b> (lateral) movement inside a segment — not just at the perimeter.`,
    task: `Ransomware lands on one web server in a flat internal network and within an hour spreads to 40 more servers. Which control would most directly have contained that spread?`,
    options: [
      "A stronger perimeter firewall at the internet edge",
      "Microsegmentation — per-workload policy limiting east-west traffic",
      "Encrypting data at rest on every disk",
      "More north-south internet bandwidth",
    ],
    answer: 1,
    explanation: "The damage came from unchecked lateral (east-west) movement across a flat network. Microsegmentation enforces per-workload policy so a compromised host can't freely reach its neighbors. A perimeter firewall only guards north-south and does nothing once the attacker is already inside.",
    hints: ["The attacker is already inside — a perimeter won't help.", "What limits traffic BETWEEN internal workloads?"],
    solutionText: "Microsegmentation — per-workload policy limiting east-west traffic",
  },
  {
    id: "n18", world: "w4", title: "East-West vs North-South", xp: 80, kind: "quiz",
    deepDive: `<b>North-south</b> traffic crosses the perimeter (client ↔ data center / internet ↔ app). <b>East-west</b> traffic moves <i>between</i> internal systems (server ↔ server, pod ↔ pod).
<p>Classic defenses (perimeter firewalls) focus north-south; attackers who get inside then move <b>east-west</b> largely unchecked — which is exactly what microsegmentation addresses.</p>`,
    examples: [
      `<b>East-west:</b> app server → database inside the data center.`,
      `<b>North-south:</b> a user on the internet → your web front end.`,
    ],
    pitfalls: [
      `Assuming a strong perimeter is enough — once inside, flat internal networks let attackers roam east-west.`,
      `Monitoring only north-south (the edge) misses lateral movement entirely.`,
      `East-west volume is huge; policy/visibility must scale to it.`,
    ],
    why: `These directions frame nearly every segmentation and zero-trust conversation. Knowing attackers exploit unchecked east-west traffic is the key security point.`,
    keyPoints: [
      "North-south = across the perimeter; east-west = internal/lateral.",
      "Perimeter defenses miss east-west movement.",
      "Microsegmentation + internal monitoring close that gap.",
    ],
    references: [
      { title: "Illumio — East-West vs North-South traffic", url: "https://www.illumio.com/cybersecurity-101/east-west-traffic" },
      { title: "MITRE ATT&CK — Lateral Movement", url: "https://attack.mitre.org/tactics/TA0008/" },
      { title: "Wikipedia — Network segmentation", url: "https://en.wikipedia.org/wiki/Network_segmentation" },
      { title: "NIST SP 800-207 — Zero Trust Architecture", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
    ],
    story: `Design conversations constantly use these two directions.`,
    concept: `<b>North-south</b> = traffic in/out of the data center (client ↔ server across the perimeter). <b>East-west</b> = traffic between internal systems (server ↔ server).`,
    task: `Your SOC only inspects traffic crossing the internet perimeter. An attacker with a foothold pivots from a web server to the database inside the data center — and the SOC sees nothing. What did they miss, and why?`,
    options: ["North-south traffic — it left the data center", "East-west traffic — it never crosses the monitored perimeter", "Broadcast traffic — it isn't routable", "Loopback traffic — it stays on one host"],
    answer: 1,
    explanation: "Server-to-server movement inside the data center is east-west and never crosses the north-south perimeter the SOC watches. Perimeter-only monitoring is blind to lateral movement — which is exactly why internal visibility and microsegmentation matter.",
    hints: ["Both endpoints are internal — does the traffic cross the perimeter?", "Which direction do edge tools NOT see?"],
    solutionText: "East-west traffic — it never crosses the monitored perimeter",
  },
  {
    id: "n19", world: "w4", title: "Jump-Box Only SSH", xp: 130, kind: "firewall",
    deepDive: `Administrative access should funnel through a hardened <b>jump box / bastion</b> in a management zone — never directly from the internet or the DMZ. Restrict SSH (22) to the <code>mgmt</code> source only:
<pre>allow tcp mgmt internal 22
# internet->internal:22 and dmz->internal:22 are denied</pre>
<p>The bastion is monitored, MFA-protected, and logged, giving one controlled, auditable choke point for admin access.</p>`,
    examples: [
      `<b>Scope admin:</b> only mgmt→internal:22 is allowed; all other SSH sources are denied.`,
      `<b>Modern variants:</b> SSM Session Manager / Tailscale / Teleport replace open SSH with brokered, audited access.`,
    ],
    pitfalls: [
      `A bastion exposed to the whole internet on 22 just moves the problem — restrict its own inbound and require MFA.`,
      `Leaving direct SSH paths open "temporarily" becomes permanent and bypasses the control.`,
      `No session logging on the jump box means no audit trail of admin actions.`,
    ],
    why: `Bastion/jump-box design is a standard infrastructure-security question. Funneling admin access through one hardened, logged choke point is the expected pattern.`,
    keyPoints: [
      "Admin access only via a hardened, monitored bastion.",
      "Deny direct SSH from internet/DMZ to internal.",
      "MFA + session logging on the jump box; consider brokered access.",
    ],
    references: [
      { title: "AWS — Linux bastion hosts", url: "https://aws.amazon.com/solutions/implementations/linux-bastion/" },
      { title: "AWS — Systems Manager Session Manager", url: "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html" },
      { title: "Wikipedia — Network segmentation", url: "https://en.wikipedia.org/wiki/Network_segmentation" },
      { title: "NIST SP 800-207 — Zero Trust Architecture", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
    ],
    story: `Admin access should come from a hardened management zone (jump box) — never straight from the internet or the DMZ.`,
    concept: `Restrict SSH (22) to internal servers so it's permitted ONLY from the <code>mgmt</code> zone.`,
    task: `Allow SSH <code>mgmt → internal:22</code>. Deny SSH to internal from <code>internet</code> and from <code>dmz</code>.`,
    starter: `# only the jump box may SSH in\n`,
    flows: [
      { proto: "tcp", src: "mgmt", dst: "internal", port: 22, desc: "Jump box → SSH", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "internal", port: 22, desc: "Internet → SSH", expect: "deny" },
      { proto: "tcp", src: "dmz", dst: "internal", port: 22, desc: "DMZ → SSH", expect: "deny" },
    ],
    hints: ["One allow scoped to the mgmt zone.", "allow tcp mgmt internal 22"],
    solution: `allow tcp mgmt internal 22`,
    solutionText: `allow tcp mgmt internal 22`,
  },

  {
    id: "cap4", world: "w4", title: "Capstone: Segment with a Jump Box", xp: 190, kind: "firewall",
    story: `🏆 Lock down a segmented network: admin only via the management jump box, controlled egress, and no lateral shortcuts.`,
    deepDive: `Zones: internet, dmz, internal (app), db, mgmt. Allow the required flows — user→web, web→app, app→db, jump-box→app SSH, and app→internet for updates — and let default-deny stop internet→app, web→db, and internet→mgmt.`,
    why: `Segmentation + a bastion (jump box) + egress control is exactly how you contain blast radius; designing the ruleset is a staple architecture question.`,
    keyPoints: ["Funnel admin (SSH) only from the mgmt jump box.", "Allow deliberate egress; deny internet→mgmt and tier-skips.", "Default-deny contains lateral movement."],
    references: [
      { title: "NIST — Zero Trust Architecture (SP 800-207)", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
      { title: "Wikipedia — Network segmentation", url: "https://en.wikipedia.org/wiki/Network_segmentation" },
    ],
    concept: `Allow: internet→dmz:443, dmz→internal:8080, internal→db:3306, mgmt→internal:22, internal→internet:443. Deny the rest by default.`,
    task: `Write rules so all seven flows below match their expected verdict.`,
    starter: `# segmented policy — admin via mgmt only, default-deny the rest\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "User → Web", expect: "allow" },
      { proto: "tcp", src: "dmz", dst: "internal", port: 8080, desc: "Web → App", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "db", port: 3306, desc: "App → DB", expect: "allow" },
      { proto: "tcp", src: "mgmt", dst: "internal", port: 22, desc: "Jump box → App SSH", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "internet", port: 443, desc: "App → Updates (egress)", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "internal", port: 8080, desc: "Internet → App direct", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "mgmt", port: 22, desc: "Internet → Jump box", expect: "deny" },
    ],
    hints: [],
    solution: `allow tcp internet dmz 443\nallow tcp dmz internal 8080\nallow tcp internal db 3306\nallow tcp mgmt internal 22\nallow tcp internal internet 443`,
    solutionText: `allow tcp internet dmz 443\nallow tcp dmz internal 8080\nallow tcp internal db 3306\nallow tcp mgmt internal 22\nallow tcp internal internet 443`,
  },

  /* ================= W5: SECURE PROTOCOLS ================= */
  {
    id: "n20", world: "w5", title: "Encryption In Transit", xp: 80, kind: "quiz",
    deepDive: `<b>TLS</b> (the S in HTTPS) protects data on the wire with three guarantees: <b>confidentiality</b> (encryption), <b>integrity</b> (tamper detection), and <b>server authentication</b> (the certificate proves you're talking to the real site). The TLS handshake negotiates a cipher and establishes session keys before any data flows.
<p>Plain HTTP (port 80) offers none of these — anyone on the path can read and modify traffic.</p>`,
    examples: [
      `<b>HTTPS vs HTTP:</b> 443 encrypts + authenticates; 80 is cleartext.`,
      `<b>Modern baseline:</b> TLS 1.2/1.3, strong ciphers, HSTS to force HTTPS, valid CA-issued certs.`,
    ],
    pitfalls: [
      `TLS protects data <i>in transit</i> only — you still need encryption at rest and good key/cert management.`,
      `Expired/self-signed/mismatched certs break the authentication guarantee (and train users to click through warnings).`,
      `Old protocols/ciphers (SSLv3, TLS 1.0, RC4) are broken — disable them.`,
    ],
    why: `"What does TLS actually give you?" (confidentiality + integrity + authentication) is a fundamental question. Naming all three, plus "in transit only", shows real understanding.`,
    keyPoints: [
      "TLS = confidentiality + integrity + server authentication.",
      "HTTP/80 is cleartext; use HTTPS/443 + HSTS.",
      "In-transit only; disable old protocols/ciphers.",
    ],
    references: [
      { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/" },
      { title: "OWASP — TLS Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html" },
      { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/what-is-tls/" },
      { title: "Wikipedia — IPsec", url: "https://en.wikipedia.org/wiki/IPsec" },
    ],
    story: `Protecting data on the wire is table stakes.`,
    concept: `<b>TLS</b> (used by HTTPS) provides confidentiality, integrity, and server authentication for data in transit. Plain HTTP provides none of these.`,
    task: `A user on open café Wi-Fi submits a login form to your site, and an attacker on the same network is capturing every packet. Which measure actually keeps the submitted password unreadable to that attacker?`,
    options: [
      "Serving the login page over plain HTTP on port 80 but requiring a long, random password",
      "Relying on the Wi-Fi access point's MAC-address filtering",
      "Serving the login page over TLS/HTTPS on port 443",
      "Blocking ICMP echo requests on the client",
    ],
    answer: 2,
    explanation: "TLS/HTTPS on 443 encrypts the request end-to-end, so a sniffer on the shared network sees only ciphertext. Over plain HTTP the password travels in cleartext no matter how strong it is; MAC filtering and ICMP blocking don't encrypt the payload at all.",
    hints: ["A strong password still crosses the wire in cleartext over plain HTTP.", "Which option actually encrypts the bytes on the network?"],
    solutionText: "Serving the login page over TLS/HTTPS on port 443",
  },
  {
    id: "n21", world: "w5", title: "Where IPSec Works", xp: 90, kind: "quiz",
    deepDive: `<b>IPSec</b> secures traffic at the <b>Network layer (L3)</b>, so it protects <i>all</i> IP traffic in the tunnel transparently — ideal for site-to-site VPNs. <b>SSL/TLS VPNs</b> operate higher up (around the transport/application), often per-application and clientless via a browser.
<pre>IPSec: IKE negotiates keys (UDP 500 / 4500 for NAT-T), then ESP encrypts packets</pre>`,
    examples: [
      `<b>Site-to-site:</b> IPSec tunnels two offices so every IP packet between them is encrypted.`,
      `<b>Remote access:</b> SSL VPN (or IPSec client) for individual users; WireGuard is a modern, simpler L3 VPN.`,
    ],
    pitfalls: [
      `IPSec + NAT needs NAT-Traversal (UDP 4500) — plain ESP can break through NAT.`,
      `Confusing the layers: IPSec = L3 (all traffic), SSL VPN = higher layer (often per-app).`,
      `VPN encrypts the tunnel, not the endpoints — a compromised client still gets in.`,
    ],
    why: `"At what layer does IPSec work, and how does it differ from an SSL VPN?" is a standard VPN question. L3/transparent vs higher-layer/per-app is the distinction.`,
    keyPoints: [
      "IPSec = L3, protects all IP traffic (great for site-to-site).",
      "SSL/TLS VPN = higher layer, often per-app/clientless.",
      "IKE on UDP 500/4500; VPN secures the tunnel, not endpoints.",
    ],
    references: [
      { title: "Cloudflare — What is IPsec?", url: "https://www.cloudflare.com/learning/network-layer/what-is-ipsec/" },
      { title: "Cloudflare — IPsec vs SSL VPN", url: "https://www.cloudflare.com/learning/network-layer/ipsec-vs-ssl-vpn/" },
      { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/what-is-tls/" },
      { title: "Wikipedia — IPsec", url: "https://en.wikipedia.org/wiki/IPsec" },
    ],
    story: `VPNs secure site-to-site and remote access — but they operate at different layers.`,
    concept: `<b>IPSec</b> secures traffic at the <b>Network layer (L3)</b>, protecting all IP traffic in the tunnel. <b>SSL/TLS VPNs</b> work higher up (around the application/transport).`,
    task: `You need to transparently encrypt <b>every</b> IP packet flowing between two branch offices with a site-to-site VPN — no per-application setup. IPSec can do this because it wraps traffic at the same layer that routes it. Which OSI layer is that?`,
    options: [
      "Layer 2 (Data Link) — it rewrites MAC addresses frame by frame",
      "Layer 7 (Application) — each app opens its own encrypted session",
      "Layer 3 (Network) — the same layer that addresses and routes IP packets",
      "Layer 5 (Session) — it manages per-user login sessions",
    ],
    answer: 2,
    explanation: "IPSec protects traffic at the Network layer (L3), where IP routing happens, so it can encrypt any IP packet in the tunnel transparently with no per-application changes. L2 only forwards frames on the local segment; L7 and L5 options would require per-app or per-session handling, which is exactly what site-to-site IPSec avoids.",
    hints: ["'Transparent to every application' rules out the per-app and per-session layers.", "Which layer handles IP addresses and routing?"],
    solutionText: "Layer 3 (Network) — the same layer that addresses and routes IP packets",
  },
  {
    id: "n22", world: "w5", title: "DNSSEC vs DoH", xp: 100, kind: "quiz",
    deepDive: `DNS has two very different "secure DNS" technologies that solve <i>different</i> problems:
<ul>
<li><b>DNSSEC</b> cryptographically <b>signs</b> DNS records → <b>authenticity/integrity</b> (anti-spoofing/cache-poisoning). It does <b>not</b> encrypt.</li>
<li><b>DoH / DoT</b> (DNS over HTTPS/TLS) <b>encrypts</b> the DNS query → <b>confidentiality/privacy</b> (stops eavesdropping on lookups). It does not prove the answer is authentic.</li>
</ul>`,
    examples: [
      `<b>DNSSEC:</b> a resolver validates signatures so a forged "bank.com → attacker IP" is rejected.`,
      `<b>DoH:</b> your ISP/network can't see which domains you look up.`,
    ],
    pitfalls: [
      `They're complementary, not interchangeable — DNSSEC ≠ privacy; DoH ≠ authenticity.`,
      `DoH can also <i>hinder</i> enterprise security monitoring (hidden lookups) — a real policy trade-off.`,
      `DNSSEC adoption/validation gaps mean spoofing is still possible on unsigned zones.`,
    ],
    why: `"DNSSEC vs DoH" tests whether you separate integrity from confidentiality. Knowing DoH can blind security monitoring is a sharp, practical point.`,
    keyPoints: [
      "DNSSEC = signed records (integrity/authenticity), not encryption.",
      "DoH/DoT = encrypted queries (privacy), not authenticity.",
      "Complementary; DoH can complicate enterprise monitoring.",
    ],
    references: [
      { title: "Cloudflare — DNSSEC", url: "https://www.cloudflare.com/learning/dns/dns-security/" },
      { title: "Cloudflare — DNS over HTTPS (DoH)", url: "https://www.cloudflare.com/learning/dns/dns-over-tls/" },
      { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/what-is-tls/" },
      { title: "Wikipedia — IPsec", url: "https://en.wikipedia.org/wiki/IPsec" },
    ],
    story: `DNS is a favourite attack surface. Two defenses solve different problems.`,
    concept: `<b>DNSSEC</b> signs DNS records to guarantee <b>authenticity/integrity</b> (anti-spoofing) — it does NOT encrypt. <b>DoH/DoT</b> encrypts DNS queries for <b>confidentiality/privacy</b>.`,
    task: `Your resolver was tricked into caching a forged record that sent <code>bank.com</code> to an attacker's IP. A teammate says "just turn on DoH so lookups are encrypted." Why doesn't that fix it, and what actually would?`,
    options: [
      "DoH already fixes it — encrypting the lookup also guarantees the answer is genuine",
      "DoH only hides the query in transit; DNSSEC signs the records so a forged answer fails validation",
      "Switch to a faster caching resolver; poisoning only happens on slow resolvers",
      "Enable DNSSEC because it encrypts the records so the attacker can't read or forge them",
    ],
    answer: 1,
    explanation: "DNSSEC cryptographically signs DNS records, giving authenticity and integrity, so a spoofed \"bank.com → attacker\" answer fails signature validation and is rejected. DoH only encrypts the query in transit (privacy); it never proves an answer is genuine, so it can't stop cache poisoning. DNSSEC does not encrypt records, and resolver speed is irrelevant to forgery.",
    hints: ["Separate 'nobody can read my query' from 'this answer is genuine'.", "Which technology cryptographically signs the records themselves?"],
    solutionText: "DoH only hides the query in transit; DNSSEC signs the records so a forged answer fails validation",
  },
  {
    id: "n23", world: "w5", title: "VPN & Admin Ports", xp: 70, kind: "fill",
    deepDive: `The secure-access and admin ports worth memorizing:
<pre>IPSec IKE   UDP 500   (+ UDP 4500 for NAT-Traversal)
SSH         TCP 22    (secure shell / SFTP)
RDP         TCP 3389  (Windows remote desktop)
OpenVPN     UDP 1194  ·  WireGuard  UDP 51820  ·  HTTPS/SSL-VPN 443</pre>`,
    examples: [
      `<b>IKE:</b> UDP 500 negotiates the IPSec tunnel; 4500 carries it through NAT.`,
      `<b>Admin:</b> SSH 22 (Linux/network gear), RDP 3389 (Windows).`,
    ],
    pitfalls: [
      `Never expose RDP (3389) or SSH (22) straight to the internet — brute-force/RDP worms target them; use a bastion/VPN.`,
      `Blocking UDP 4500 silently breaks IPSec behind NAT.`,
      `Default ports are conventions — services can move, so don't rely on port alone for identification.`,
    ],
    why: `Admin/VPN ports come up constantly in firewall rules and "why can't my VPN connect?" troubleshooting. Internet-exposed 3389/22 is a known breach vector worth flagging.`,
    keyPoints: [
      "IKE UDP 500 (+4500 NAT-T), SSH 22, RDP 3389.",
      "Never expose RDP/SSH directly to the internet.",
      "Ports are conventions; confirm the actual service.",
    ],
    references: [
      { title: "IANA — Port registry", url: "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml" },
      { title: "CISA — Securing RDP", url: "https://www.cisa.gov/news-events/alerts/2012/03/07/microsoft-releases-remote-desktop-protocol-security-advisory" },
      { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/what-is-tls/" },
      { title: "Wikipedia — IPsec", url: "https://en.wikipedia.org/wiki/IPsec" },
    ],
    story: `More ports to keep in muscle memory — the secure-access ones.`,
    concept: `IPSec IKE uses UDP <b>500</b> (and 4500 for NAT-T). SSH is <b>22</b>. RDP is <b>3389</b>.`,
    task: `Fill in the port numbers.`,
    fields: [
      { id: "ike", label: "IPSec IKE (UDP)", placeholder: "number", answers: ["500"] },
      { id: "ssh", label: "SSH", placeholder: "number", answers: ["22"] },
      { id: "rdp", label: "RDP", placeholder: "number", answers: ["3389"] },
    ],
    hints: ["IKE is 500.", "SSH 22, RDP 3389."],
    solutionText: "IKE=500, SSH=22, RDP=3389",
  },

  {
    id: "cap5", world: "w5", title: "Capstone: Choose the Protections", xp: 180, kind: "quiz",
    story: `🏆 Pick the right secure protocol for each job — confidentiality, remote admin, and DNS integrity — all at once.`,
    deepDive: `Match the protection to the need: encrypted authenticated admin access (SSH or a VPN), confidentiality + integrity for web (TLS/HTTPS), and origin authentication for DNS (DNSSEC). Cleartext protocols (Telnet, FTP, HTTP, plain DNS) fail all three.`,
    why: `"Secure these three things" is a standard design question; choosing SSH/VPN + TLS + DNSSEC (and rejecting Telnet/FTP/HTTP and internet-exposed RDP) shows you map protections to needs.`,
    keyPoints: ["Remote admin: SSH or VPN (encrypted + authenticated).", "Web: TLS/HTTPS for confidentiality + integrity.", "DNS integrity/anti-spoofing: DNSSEC."],
    references: [
      { title: "Cloudflare — DNSSEC", url: "https://www.cloudflare.com/dns/dnssec/how-dnssec-works/" },
      { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/what-is-tls/" },
      { title: "Wikipedia — IPsec", url: "https://en.wikipedia.org/wiki/IPsec" },
    ],
    concept: `You must secure remote admin access, public web traffic, and DNS against spoofing.`,
    task: `You must (a) give remote admins encrypted access to internal servers, (b) protect public web traffic, and (c) stop DNS spoofing. Which set fits best?`,
    options: [
      "Telnet for admin, HTTP for web, plain DNS",
      "SSH or VPN for admin, TLS/HTTPS for web, DNSSEC for DNS integrity",
      "FTP for admin, TLS for web, DNS over UDP with no validation",
      "RDP exposed to the internet, HTTP for web, unauthenticated DNS",
    ],
    answer: 1,
    explanation: "SSH (or a VPN) gives encrypted, authenticated admin access; TLS/HTTPS protects web confidentiality and integrity; DNSSEC adds origin authentication and integrity to DNS records (anti-spoofing). Telnet/FTP/HTTP/plain DNS are cleartext, and exposing RDP directly to the internet is a well-known risk.",
    hints: [],
    solutionText: "SSH or VPN for admin, TLS/HTTPS for web, DNSSEC for DNS integrity",
  },

  /* ================= W6: THREAT DETECTION ================= */
  {
    id: "n24", world: "w6", title: "Spot the Scan", xp: 90, kind: "quiz",
    deepDive: `Reconnaissance leaves a signature in traffic before the real attack. A <b>port scan</b> = one source touching many destination ports (or hosts) in a short window.
<pre>SYN scan: send SYN, watch for SYN-ACK (open) vs RST (closed), never finish the handshake
Vertical scan: many ports on one host · Horizontal: one port across many hosts</pre>`,
    examples: [
      `<b>Vertical scan:</b> one host SYNs ports 1–1024 on a server in seconds.`,
      `<b>Tooling:</b> nmap for the attacker; IDS/IPS + flow analytics to detect the pattern.`,
    ],
    pitfalls: [
      `Slow/"low-and-slow" scans spread over hours evade naive rate thresholds — correlate over longer windows.`,
      `Benign scanners exist (vuln scanners, monitoring) — allowlist known-good sources to cut noise.`,
      `A single blocked SYN isn't a scan; it's the <i>pattern</i> (breadth + rate) that matters.`,
    ],
    why: `Recognizing recon early is classic blue-team work. Knowing scan types (vertical/horizontal, SYN) and that low-and-slow evades thresholds is the depth interviewers want.`,
    keyPoints: [
      "Port scan = one source, many ports/hosts, short window.",
      "SYN scans look for SYN-ACK vs RST without finishing.",
      "Low-and-slow evades naive thresholds — correlate over time.",
    ],
    references: [
      { title: "Nmap — Port scanning techniques", url: "https://nmap.org/book/man-port-scanning-techniques.html" },
      { title: "MITRE ATT&CK — Network Service Discovery", url: "https://attack.mitre.org/techniques/T1046/" },
      { title: "Wikipedia — Intrusion detection system", url: "https://en.wikipedia.org/wiki/Intrusion_detection_system" },
      { title: "📺 PowerCert Animated Videos (IDS/IPS, networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `🛰️ Recon shows up in traffic patterns before the real attack.`,
    concept: `A <b>port scan</b> looks like one source hammering many destination ports (often half-open SYNs) in a short window.`,
    task: `Your flow logs show host 10.0.0.50 firing lone SYN packets at ports 1, 2, 3 … up through 1024 on a single server in under two seconds, with no completed handshakes. What are you most likely watching?`,
    options: [
      "A SYN-flood denial-of-service hammering one port to exhaust the server",
      "A reconnaissance port scan mapping which services are open",
      "Normal web browsing opening many tabs at once",
      "A completed TLS handshake negotiating cipher suites",
    ],
    answer: 1,
    explanation: "Touching a thousand different ports once each, with no finished handshakes, is the fingerprint of a vertical port scan during reconnaissance — the attacker is mapping open services. A SYN flood pounds one port repeatedly to exhaust resources rather than sweeping across ports; browsing and a TLS handshake involve a handful of completed connections, not 1024 half-open probes.",
    hints: ["Is the source hitting one port many times, or many ports once each?", "No completed handshakes plus huge breadth of ports means mapping, not using."],
    solutionText: "A reconnaissance port scan mapping which services are open",
  },
  {
    id: "n25", world: "w6", title: "IDS vs IPS", xp: 90, kind: "quiz",
    deepDive: `Both inspect traffic for threats; the difference is placement and power:
<ul>
<li><b>IDS</b> (Intrusion Detection System) is <b>passive</b> — it sits out-of-band (on a tap/SPAN) and <b>alerts</b>. It can't stop traffic.</li>
<li><b>IPS</b> (Intrusion Prevention System) sits <b>inline</b> and can <b>drop/block</b> malicious traffic in real time.</li>
</ul>
<p>Detection methods for both: <b>signature</b> (known-bad patterns) and <b>anomaly</b> (deviation from baseline).</p>`,
    examples: [
      `<b>IDS:</b> Snort/Suricata on a SPAN port raising alerts to the SOC.`,
      `<b>IPS:</b> the same engine inline, actively dropping an exploit attempt.`,
    ],
    pitfalls: [
      `Inline IPS is a potential bottleneck and single point of failure — size it and plan fail-open/closed deliberately.`,
      `Aggressive IPS blocking on false positives causes outages — tune before enabling prevent mode.`,
      `Encrypted traffic limits inspection unless you decrypt (TLS inspection) — a privacy/performance trade-off.`,
    ],
    why: `IDS vs IPS (passive/alert vs inline/block) is a guaranteed question. The "P is for Prevention / inline" mnemonic plus the fail-open/false-positive trade-offs show depth.`,
    keyPoints: [
      "IDS = passive, detect & alert; IPS = inline, can block.",
      "Both use signature + anomaly detection.",
      "IPS adds latency/availability risk — tune and plan failure mode.",
    ],
    references: [
      { title: "Cloudflare — IDS vs IPS", url: "https://www.cloudflare.com/learning/security/what-is-an-intrusion-detection-system/" },
      { title: "Suricata — IDS/IPS engine", url: "https://suricata.io/" },
      { title: "Wikipedia — Intrusion detection system", url: "https://en.wikipedia.org/wiki/Intrusion_detection_system" },
      { title: "📺 PowerCert Animated Videos (IDS/IPS, networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `Both inspect traffic, but one can stop it.`,
    concept: `An <b>IDS</b> is passive — it monitors (often on a span/tap) and <b>alerts</b>. An <b>IPS</b> sits <b>inline</b> and can <b>block/drop</b> malicious traffic in real time.`,
    task: `Your team wants one device that will <b>actively drop</b> an exploit packet in real time, plus a separate sensor on a SPAN/tap port that must never risk dropping legitimate traffic. Which description correctly matches those two roles?`,
    options: [
      "Both must sit inline, and both can drop traffic",
      "The inline IDS drops the exploit; the IPS on the tap only alerts",
      "The inline IPS drops the exploit; the out-of-band IDS can only detect and alert",
      "Both sit on the tap and only alert; neither can block",
    ],
    answer: 2,
    explanation: "An IPS sits inline on the traffic path, so it can drop a malicious packet in real time; an IDS watching a SPAN/tap sees only a copy out of band, so it can detect and alert but never block. The swapped option reverses their roles, and the 'both inline' / 'both tap' options miss that placement is exactly what gives one the power to block and keeps the other safely passive.",
    hints: ["Which placement — inline vs a copy on a tap — lets a device actually stop a packet?", "The 'P' in IPS is for Prevention."],
    solutionText: "The inline IPS drops the exploit; the out-of-band IDS can only detect and alert",
  },
  {
    id: "n26", world: "w6", title: "Find the Exfil", xp: 110, kind: "quiz",
    deepDive: `Data exfiltration hides in outbound traffic. Tell-tale signs: a <b>large outbound transfer</b> from an internal host to an <b>unusual destination/port</b>, often <b>off-hours</b>, far above that host's baseline.
<pre>Red flags: big uploads to unknown IPs, odd ports (4444), beaconing to one host,
           DNS/HTTPS tunneling (many long TXT queries / steady POSTs)</pre>`,
    examples: [
      `<b>Classic exfil:</b> internal host → 185.x.x.x:4444, 2.5 GB upload at 3am.`,
      `<b>Covert channels:</b> DNS tunneling or steady HTTPS beacons to a single C2 domain.`,
    ],
    pitfalls: [
      `Legit big uploads exist (backups, cloud sync) — baseline per host and allowlist known destinations.`,
      `Exfil over 443/53 looks "normal" by port — inspect volume, timing, and destination reputation, not just the port.`,
      `Low-and-slow exfil stays under volume thresholds — watch for persistent beaconing too.`,
    ],
    why: `Spotting exfiltration from flow data is core detection work. Knowing to weigh volume + destination + timing (not just port) and that 443/53 are abused is the senior answer.`,
    keyPoints: [
      "Exfil = large/odd outbound to unusual dest, off-hours, above baseline.",
      "443/53 are abused — judge volume/timing/destination, not just port.",
      "Baseline per host; watch for beaconing and low-and-slow.",
    ],
    references: [
      { title: "MITRE ATT&CK — Exfiltration (TA0010)", url: "https://attack.mitre.org/tactics/TA0010/" },
      { title: "MITRE ATT&CK — Exfiltration Over C2 Channel", url: "https://attack.mitre.org/techniques/T1041/" },
      { title: "Wikipedia — Intrusion detection system", url: "https://en.wikipedia.org/wiki/Intrusion_detection_system" },
      { title: "📺 PowerCert Animated Videos (IDS/IPS, networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `Data theft hides in the flow logs. Pick it out.`,
    concept: `Exfiltration often = a large <b>outbound</b> transfer from an internal host to an <b>unusual destination/port</b>, off-hours, far bigger than normal.`,
    task: `You're triaging four outbound flows from the corporate LAN. Which one most strongly points to data exfiltration rather than ordinary activity?`,
    options: [
      "internal → update.microsoft.com:443, 80 MB download during business hours",
      "internal → 185.22.44.9:4444, 2.5 GB upload at 3am to an IP with no business history",
      "internal → dns-resolver:53, a 40-byte name lookup",
      "internal → backup-svc.company.com:443, scheduled nightly 2 GB upload to a known host",
    ],
    answer: 1,
    explanation: "A multi-gigabyte upload at 3am to an unfamiliar IP on an odd port (4444) combines large outbound volume, an unusual destination, and off-hours timing — the classic exfiltration/C2 signature. A signed vendor download, a tiny DNS lookup, and a scheduled backup to a known internal host are all explainable baseline traffic, even when the byte count is large.",
    hints: ["Large size alone isn't suspicious — weigh destination reputation and timing too.", "Which upload goes to an unknown IP, on an odd port, at an odd hour?"],
    solutionText: "internal → 185.22.44.9:4444, 2.5 GB upload at 3am to an IP with no business history",
  },
  {
    id: "n27", world: "w6", title: "Block the Attacker", xp: 130, kind: "firewall",
    deepDive: `Once you've identified a hostile source, block it <b>above</b> your broad allows (first-match-wins). A deny placed after an <code>allow any</code> never fires:
<pre>deny  tcp attacker dmz any    # specific block first
allow tcp any dmz 443         # then the general service rule</pre>
<p>This combines the order-matters lesson with incident response: contain the bad actor while keeping the service available to everyone else.</p>`,
    examples: [
      `<b>Block + keep serving:</b> deny the attacker zone to the DMZ, still allow internet/partner → dmz:443.`,
      `<b>Real tools:</b> WAF/edge IP deny lists, threat-intel feeds, fail2ban, scrubbing services.`,
    ],
    pitfalls: [
      `Placing the deny after the broad allow = it never triggers (the classic shadowing bug).`,
      `IP blocks are easily evaded (new IPs, botnets) — pair with rate-limiting/behavioral controls.`,
      `Over-broad blocks can take out shared infrastructure (NAT/CDN) that many users sit behind.`,
    ],
    why: `Containing an attacker at the firewall while preserving service, with correct rule order, is a practical IR-meets-networking task interviewers like.`,
    keyPoints: [
      "Put the specific deny ABOVE broad allows (first match wins).",
      "IP blocking alone is evadable — add rate limits/behavior.",
      "Avoid over-broad blocks that hit shared infra.",
    ],
    references: [
      { title: "Cloudflare — IP access rules", url: "https://developers.cloudflare.com/waf/tools/ip-access-rules/" },
      { title: "MITRE ATT&CK — Mitigations", url: "https://attack.mitre.org/mitigations/enterprise/" },
      { title: "Wikipedia — Intrusion detection system", url: "https://en.wikipedia.org/wiki/Intrusion_detection_system" },
      { title: "📺 PowerCert Animated Videos (IDS/IPS, networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    story: `You've identified a hostile source zone. Block it at the top while keeping the web service open to everyone else — order is everything.`,
    concept: `A <b>deny must come before</b> a broad allow, or the allow will let the attacker through first.`,
    task: `Keep <code>internet</code> and <code>partner</code> able to reach <code>dmz:443</code>, but block the <code>attacker</code> zone from the DMZ entirely.`,
    starter: `# block the bad zone first, then allow web\nallow tcp any dmz 443\ndeny tcp attacker dmz any\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "Public user → Web", expect: "allow" },
      { proto: "tcp", src: "partner", dst: "dmz", port: 443, desc: "Partner → Web", expect: "allow" },
      { proto: "tcp", src: "attacker", dst: "dmz", port: 443, desc: "Attacker → Web", expect: "deny" },
    ],
    hints: ["Put the deny ABOVE the broad allow.", "deny tcp attacker dmz any\\nallow tcp any dmz 443"],
    solution: `deny tcp attacker dmz any\nallow tcp any dmz 443`,
    solutionText: `deny tcp attacker dmz any\nallow tcp any dmz 443`,
  },

  {
    id: "nlab2", world: "w6", title: "🖥 Lab: Craft & Read Packets (scapy)", xp: 100, kind: "quiz",
    story: `Detection and analysis mean reading raw packets. scapy lets you craft and dissect any protocol — the skill behind the packet-analysis labs.`,
    deepDive: `<b>scapy</b> builds and parses packets layer by layer:
<pre>from scapy.all import IP, TCP, DNS, DNSQR, rdpcap
pkt = IP(dst="10.0.0.1")/TCP(dport=443, flags="S")   # craft a SYN probe
fields = IP(raw_bytes)                                 # dissect raw bytes back
caps = rdpcap("capture.pcap")                          # read a capture file
for p in caps:
    if p.haslayer(DNSQR):
        print(p[DNSQR].qname)                          # pull out DNS queries</pre>
<p>This is how you analyse captures (find leaked creds, a C2 beacon, DNS exfiltration), craft SYN scans, and detect ARP/DNS spoofing. A browser has no packet stack, so you do it in the <b>Codespace labs</b> (open the 🖥 Labs button):</p>
<pre>cd net-labs/pcap  &amp;&amp; python grade.py   # analyse a real .pcap
cd net-labs/arp   &amp;&amp; python grade.py   # craft + detect ARP spoofing (Layer 2)
cd net-labs/dns   &amp;&amp; python grade.py   # catch DNS cache poisoning</pre>`,
    examples: [
      `<b>Craft (net-labs/arp):</b> <code>IP(dst="10.0.0.1")/TCP(dport=443, flags="S")</code> is a SYN probe; <code>bytes(pkt)</code> serialises it to the wire and <code>IP(raw)</code> parses it back.`,
      `<b>Dissect (net-labs/pcap):</b> <code>rdpcap("x.pcap")</code> then <code>p[DNSQR].qname</code> / <code>p[Raw].load</code> extracts fields — that's how you find leaked creds, a C2 beacon, or DNS exfiltration.`,
      `<b>Start:</b> 🖥 Labs button → Codespace → <code>cd net-labs/pcap &amp;&amp; python grade.py</code> (analysis), <code>net-labs/arp</code> (spoof + detect), <code>net-labs/dns</code> (cache poisoning).`,
    ],
    pitfalls: [
      `<code>rdpcap()</code> loads the WHOLE capture into RAM — stream big ones with <code>PcapReader()</code>.`,
      `Sending crafted packets on a real network needs privilege and authorization; craft/parse in memory for learning.`,
      `Confusing a DNS query (<code>qr=0</code>) with a response (<code>qr=1</code>) when you tally beacons or answers.`,
    ],
    why: `"How would you pull credentials out of a packet capture?" — read it with scapy/tshark, walk the layers, extract the fields. Being able to craft and dissect packets is core to detection engineering and red-team tooling alike.`,
    keyPoints: [
      "scapy stacks layers with '/': IP()/TCP()/… and parses raw bytes back.",
      "rdpcap() reads a .pcap; p.haslayer(X) / p[X].field extract data.",
      "No packet stack in a browser — run the scapy labs in a Codespace.",
    ],
    concept: `rdpcap() loads a whole capture into memory; PcapReader() streams it packet-by-packet — the file size decides which you reach for.`,
    task: `You must find which internal host is beaconing to a C2 domain inside a 2 GB capture. Which approach actually works?`,
    options: [
      "Stream with scapy's PcapReader() and tally DNS query names per source — rdpcap() would try to load all 2 GB into RAM",
      "rdpcap() the whole file, then json.load() the result",
      "Open the .pcap as a text file and grep for the domain",
      "You can't analyse captures in Python — only Wireshark can",
    ],
    answer: 0,
    explanation: "rdpcap() reads the ENTIRE file into memory — fine for small captures, fatal for 2 GB. PcapReader() yields one packet at a time so you can count DNSQR.qname per source and spot the beacon. Practice on a small real capture in net-labs/pcap.",
    solutionText: "Stream with scapy's PcapReader() and tally DNS query names per source — rdpcap() would try to load all 2 GB into RAM",
    references: [
      { title: "scapy documentation", url: "https://scapy.readthedocs.io/" },
      { title: "Wikipedia — Intrusion detection system", url: "https://en.wikipedia.org/wiki/Intrusion_detection_system" },
      { title: "📺 PowerCert Animated Videos (IDS/IPS, networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
  },
  {
    id: "cap6", world: "w6", title: "Capstone: Read the Alert Stream", xp: 180, kind: "quiz",
    story: `🏆 Three overnight events land on your desk. Spot the exfiltration and make the right first move.`,
    deepDive: `Large off-hours outbound transfers to an unusual external IP on a high/odd port are classic exfiltration or C2. Response order: contain first (isolate the host, block the destination) while preserving evidence, then investigate. Routine internal backups and a couple of failed logins are low signal by comparison.`,
    why: `Triage under noise — separating true exfiltration from benign backup traffic and picking a contain-first response — is the core detection-and-response skill.`,
    keyPoints: ["Exfil signature: big off-hours outbound to an odd external IP/port.", "Contain first (isolate + block), preserve evidence, then investigate.", "Internal backups and sparse failed logins are usually low signal."],
    references: [
      { title: "MITRE ATT&CK — Exfiltration", url: "https://attack.mitre.org/tactics/TA0010/" },
      { title: "Wikipedia — Intrusion detection system", url: "https://en.wikipedia.org/wiki/Intrusion_detection_system" },
      { title: "📺 PowerCert Animated Videos (IDS/IPS, networking)", url: "https://www.youtube.com/@powercertanimatedvideos" },
    ],
    concept: `Classify three events and choose the right first action.`,
    task: `Overnight you see: (1) two failed logins then a success for one user; (2) an internal host pushing 10 GB outbound to 185.x.x.x:4444 at 3am; (3) the nightly backup copying to internal storage. Which is most likely exfiltration, and what do you do first?`,
    options: [
      "Event 1 — reset the user's password and close it out",
      "Event 2 — isolate the host and block the destination, then investigate",
      "Event 3 — it's backup traffic; just rate-limit it",
      "None — all three are normal background noise",
    ],
    answer: 1,
    explanation: "A large 3am transfer to an unusual external IP on port 4444 is textbook exfiltration/C2. The right first move is containment — isolate the host and block the destination while preserving volatile evidence — then investigate scope. The internal backup is expected, and two failed logins followed by success is weak signal on its own.",
    hints: [],
    solutionText: "Event 2 — isolate the host and block the destination, then investigate",
  },

  /* ================= W7: BOSS ================= */
  {
    id: "n28", world: "w7", title: "BOSS: Secure the Enterprise", xp: 300, kind: "firewall",
    deepDive: `This capstone combines everything: default-deny, three-tier segmentation, a management choke point, and controlled egress — across internet, DMZ (web), internal (app), db, and mgmt zones. Permit exactly the required flows and let default-deny block the dangerous ones:
<pre>allow internet->dmz:443/80   (users to web)
allow dmz->internal:8080     (web to app)
allow internal->db:3306      (app to db)
allow mgmt->internal:22, mgmt->dmz:22   (bastion admin)
allow internal->internet:443 (outbound updates)
# internet->db, internet->app, dmz->db, internet->mgmt  -> all denied</pre>`,
    examples: [
      `<b>Every flow justified:</b> each allow maps to a real need; nothing broad.`,
      `<b>Blast-radius containment:</b> a breached web server still can't reach the DB directly or the mgmt zone.`,
    ],
    pitfalls: [
      `A single over-broad rule (e.g., <code>allow any dmz any</code>) collapses the whole design — stay specific.`,
      `Forgetting legitimate paths (updates, monitoring, backups) breaks operations — design them in explicitly.`,
      `No logging/review means drift; audit the ruleset over time.`,
    ],
    why: `"Design the firewall policy for a segmented enterprise" is the quintessential network-security interview exercise. Default-deny + least-privilege flows + a bastion is the model answer.`,
    keyPoints: [
      "Default-deny; permit only adjacent, required flows.",
      "Segment tiers; funnel admin through a bastion; filter egress.",
      "Every allow is justified; audit for drift.",
    ],
    references: [
      { title: "NIST — Zero Trust Architecture (SP 800-207)", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
      { title: "NIST SP 800-41r1 — Firewall policy", url: "https://csrc.nist.gov/pubs/sp/800/41/r1/final" },
    ],
    story: `🏆 Final boss. You're handed a full enterprise: internet, DMZ (web), internal (app), db, and a mgmt jump box. Write one ruleset that permits every required flow and denies everything dangerous. The topology below must go all-green.`,
    concept: `Required (allow): users→web (internet→dmz:443, :80), web→app (dmz→internal:8080), app→db (internal→db:3306), jump box→app SSH (mgmt→internal:22), jump box→web SSH (mgmt→dmz:22), and outbound updates (internal→internet:443).
Must be denied: internet→db, internet→app, web→db direct, internet→mgmt.`,
    task: `Write the full ruleset so all 11 flows below match their expected verdict.`,
    starter: `# Build the enterprise policy (default-deny does the blocking).\n# allow proto src dst port — one per required flow\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "dmz", port: 443, desc: "User → Web HTTPS", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "dmz", port: 80, desc: "User → Web HTTP", expect: "allow" },
      { proto: "tcp", src: "dmz", dst: "internal", port: 8080, desc: "Web → App", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "db", port: 3306, desc: "App → DB", expect: "allow" },
      { proto: "tcp", src: "mgmt", dst: "internal", port: 22, desc: "Jump box → App SSH", expect: "allow" },
      { proto: "tcp", src: "mgmt", dst: "dmz", port: 22, desc: "Jump box → Web SSH", expect: "allow" },
      { proto: "tcp", src: "internal", dst: "internet", port: 443, desc: "App → Updates", expect: "allow" },
      { proto: "tcp", src: "internet", dst: "db", port: 3306, desc: "Internet → DB", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "internal", port: 8080, desc: "Internet → App", expect: "deny" },
      { proto: "tcp", src: "dmz", dst: "db", port: 3306, desc: "Web → DB (bypass app)", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "mgmt", port: 22, desc: "Internet → Jump box", expect: "deny" },
    ],
    hints: [
      "Seven allow lines, one per required flow. Default-deny blocks the four dangerous ones.",
      "Don't use broad 'any' dst — be specific so internet→db stays blocked.",
      "allow tcp internet dmz 443 / allow tcp internet dmz 80 / allow tcp dmz internal 8080 / allow tcp internal db 3306 / allow tcp mgmt internal 22 / allow tcp mgmt dmz 22 / allow tcp internal internet 443",
    ],
    solution: `allow tcp internet dmz 443
allow tcp internet dmz 80
allow tcp dmz internal 8080
allow tcp internal db 3306
allow tcp mgmt internal 22
allow tcp mgmt dmz 22
allow tcp internal internet 443`,
    solutionText: `allow tcp internet dmz 443
allow tcp internet dmz 80
allow tcp dmz internal 8080
allow tcp internal db 3306
allow tcp mgmt internal 22
allow tcp mgmt dmz 22
allow tcp internal internet 443`,
  },

  /* ================= W21: LAYER 2 & ACCESS CONTROL ================= */
  {
    id: "la1", world: "w21", title: "VLAN Hopping", xp: 90, kind: "quiz",
    deepDive: `VLANs split one physical switch into isolated Layer-2 broadcast domains — but two attacks escape them, both abusing <b>trunk</b> defaults:
<ul>
<li><b>Switch spoofing:</b> Cisco's Dynamic Trunking Protocol (DTP) lets a port auto-negotiate a trunk. If an access port is left at DTP auto/desirable, the attacker sends DTP frames, forms a trunk, and then receives traffic for <i>every</i> VLAN.</li>
<li><b>Double-tagging:</b> the attacker stacks <b>two</b> 802.1Q tags. The first switch strips the outer tag (it matches the trunk's <b>native</b> VLAN, which is sent untagged) and forwards the still-inner-tagged frame across the trunk into the victim VLAN. It's one-way (no return path) but ideal for injection.</li>
</ul>
<p><b>Defense:</b> hard-set access ports (<code>switchport mode access</code> + <code>switchport nonegotiate</code> to kill DTP), shut unused ports into an unused VLAN, and apply native-VLAN hygiene (never carry data on the native VLAN; tag it / move it to an unused ID). The escape happens below L3, which is why "add an ACL" doesn't help.</p>`,
    why: `"How does an attacker break out of a VLAN, and how do you stop it?" is a staple L2 question — the answer is DTP and native-VLAN hygiene, not an ACL.`,
    keyPoints: ["VLAN hopping = switch spoofing (DTP) or double-tagging.", "Set access ports static, disable DTP (nonegotiate).", "Don't carry data on the native VLAN; tag it."],
    references: [
      { title: "Wikipedia — VLAN hopping", url: "https://en.wikipedia.org/wiki/VLAN_hopping" },
      { title: "📺 PowerCert — VLANs, trunking & native VLAN (video)", url: "https://www.youtube.com/watch?v=MNZa-S4E-To" },
      { title: "Cisco — VLAN security", url: "https://www.cisco.com/c/en/us/support/docs/lan-switching/vlan/" },
    ],
    concept: `VLANs isolate L2 domains; attackers escape via DTP auto-trunking or stacked 802.1Q tags.`,
    task: `Access ports were left at their default (DTP = auto). From one access port, an attacker gets their port to auto-negotiate a <b>trunk</b> and suddenly sees every VLAN. Which single change best stops THIS attack?`,
    options: [
      "Hard-set 'switchport mode access' and 'switchport nonegotiate' so the port can't be coerced into a trunk",
      "Enable DHCP snooping",
      "Enable Dynamic ARP Inspection",
      "Add an ACL permitting only known source IPs",
    ],
    answer: 0,
    explanation: "This is switch-spoofing VLAN hopping: DTP let the attacker's port form a trunk. Disabling DTP (nonegotiate) and pinning access mode removes the negotiation entirely. DHCP snooping, DAI and IP ACLs defend other L2/L3 attacks — not trunk negotiation. (Double-tagging is the OTHER VLAN-hop; its fix is native-VLAN hygiene.)",
    hints: ["Which switch feature let the access port auto-negotiate a trunk?", "You want to remove the negotiation itself, not filter traffic."],
    solutionText: "Hard-set 'switchport mode access' and 'switchport nonegotiate' so the port can't be coerced into a trunk",
  },
  {
    id: "la2", world: "w21", title: "ARP Poisoning", xp: 90, kind: "quiz",
    deepDive: `ARP maps an IP to a MAC on the local segment and is <b>completely unauthenticated</b>: any host can send an unsolicited "ARP reply" (gratuitous ARP) claiming <code>gateway-IP is-at my-MAC</code>. Victims cache it and send the gateway's traffic to the attacker — a silent on-path (MITM) position enabling sniffing, session hijacking and TLS-strip/downgrade attempts.
<p><b>Detection:</b> one IP suddenly mapped to two different MACs, or a burst of unsolicited replies for the gateway — exactly the signal you code against in the ARP lab. <b>Defense (switch-side, scalable):</b> <b>DHCP snooping</b> builds a trusted IP↔MAC↔port binding table from real DHCP exchanges, and <b>Dynamic ARP Inspection (DAI)</b> drops any ARP on an untrusted port that doesn't match it. Order matters — DAI relies on the snooping bindings, so enable snooping first. Static ARP entries also work but don't scale.</p>`,
    why: `ARP spoofing underpins on-path LAN attacks; knowing DAI + DHCP snooping (not host static entries) is the expected answer.`,
    keyPoints: ["ARP is unauthenticated → trivial MITM on a flat LAN.", "DAI validates ARP against DHCP-snooping bindings.", "DAI depends on DHCP snooping being enabled first."],
    references: [
      { title: "Wikipedia — ARP spoofing", url: "https://en.wikipedia.org/wiki/ARP_spoofing" },
      { title: "📺 PowerCert Animated Videos (networking, YouTube)", url: "https://www.youtube.com/@powercertanimatedvideos" },
      { title: "Cloudflare — ARP poisoning", url: "https://www.cloudflare.com/learning/ddos/glossary/arp-spoofing/" },
    ],
    concept: `Unauthenticated ARP lets an attacker impersonate the gateway for MITM; DAI + DHCP snooping stop it.`,
    task: `On a flat LAN an attacker floods ARP replies claiming to be the default gateway, intercepting everyone's traffic. Best switch-side defense?`,
    options: [
      "Static routes on every host",
      "Dynamic ARP Inspection (DAI) backed by the DHCP snooping binding table",
      "Longer DHCP lease times",
      "Disable ICMP on the gateway",
    ],
    answer: 1,
    explanation: "ARP has no built-in authentication, so spoofed replies poison hosts' ARP caches and route their traffic through the attacker. DAI inspects ARP on untrusted ports and drops anything that doesn't match the DHCP snooping bindings — the scalable fix. Static entries don't scale, and lease times or ICMP are irrelevant.",
    hints: ["ARP has no authentication — what validates it on the switch?", "DAI needs a trusted binding table from which feature?"],
    solutionText: "Dynamic ARP Inspection (DAI) backed by the DHCP snooping binding table",
  },
  {
    id: "la3", world: "w21", title: "CAM Overflow & Port Security", xp: 100, kind: "quiz",
    deepDive: `A switch forwards by learning <b>source</b> MAC→port mappings into its <b>CAM</b> (content-addressable memory) table, which is finite. A tool like <code>macof</code> floods thousands of frames with random source MACs, exhausting the CAM; the switch can no longer look up destinations and <b>fails open</b>, flooding every frame out all ports — effectively a hub, so the attacker sniffs everyone's traffic.
<p><b>Defense:</b> <b>port-security</b> caps how many MACs a port may learn and reacts on violation (<code>protect</code> / <code>restrict</code> / <code>shutdown</code>), optionally pinning a "sticky" MAC — bounding the blast radius to a single port. Pair it with 802.1X for real identity: port-security <i>counts</i> MACs, it doesn't <i>authenticate</i> them.</p>`,
    why: `MAC flooding → fail-open sniffing is a classic L2 attack; port-security is the direct control.`,
    keyPoints: ["CAM overflow forces fail-open flooding (hub behavior).", "Port-security limits MACs per port and reacts to violations.", "Combine with 802.1X for identity, not just MAC counts."],
    references: [
      { title: "Wikipedia — MAC flooding", url: "https://en.wikipedia.org/wiki/MAC_flooding" },
      { title: "Cisco — Port Security", url: "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst/" },
    ],
    concept: `Flooding bogus MACs overflows the CAM table and makes the switch flood everywhere; port-security caps MACs per port.`,
    task: `A tool floods a switch with thousands of random source MACs; it starts flooding all frames out every port and the attacker sniffs traffic. What happened, and the fix?`,
    options: [
      "CAM/MAC-table overflow forcing fail-open flooding — enable port-security to cap MACs per port",
      "A broadcast storm — enable Spanning Tree",
      "VLAN hopping — disable DTP",
      "ARP poisoning — enable DAI",
    ],
    answer: 0,
    explanation: "When the CAM table is exhausted the switch can no longer map MACs to ports, so it fails open and floods every frame out all ports — effectively a hub, enabling sniffing. Port-security limits the MAC addresses learned per port and restricts or shuts the port on violation. STP fixes loops, not flooding; DTP/ARP are different attacks.",
    hints: ["What table is being exhausted?", "Which feature limits MACs per port?"],
    solutionText: "CAM/MAC-table overflow forcing fail-open flooding — enable port-security to cap MACs per port",
  },
  {
    id: "la4", world: "w21", title: "802.1X & NAC", xp: 110, kind: "quiz",
    deepDive: `<b>802.1X</b> is port-based network access control (PNAC) with three roles: the <b>supplicant</b> (the device's 802.1X client) authenticates using <b>EAP</b> over LAN (EAPOL) to the <b>authenticator</b> (switch/AP), which relays credentials to a <b>RADIUS</b> server (the authentication server). Until authentication succeeds the port carries <i>only</i> EAPOL — no data gets through. <b>NAC</b> builds on this with posture/health checks (patch level, AV, a valid device certificate) and can drop a failing device into a quarantine/remediation VLAN.
<p>Why not just MACs? MAC allow-lists and port-security only count/limit MAC addresses, which are trivially spoofed; 802.1X ties access to real credentials or device certificates. The common enterprise design is <b>EAP-TLS</b> (certificate-based 802.1X) with a guest/quarantine VLAN fallback.</p>`,
    why: `"Only authenticated, compliant devices on the wire" → 802.1X/NAC with the supplicant/authenticator/RADIUS roles is the model answer.`,
    keyPoints: ["802.1X: supplicant ↔ authenticator ↔ RADIUS; port blocked until auth.", "NAC adds device posture/compliance checks.", "MAC allow-lists are spoofable; 802.1X uses credentials."],
    references: [
      { title: "Wikipedia — IEEE 802.1X", url: "https://en.wikipedia.org/wiki/IEEE_802.1X" },
      { title: "Wikipedia — Network Access Control (NAC)", url: "https://en.wikipedia.org/wiki/Network_Access_Control" },
      { title: "Wikipedia — RADIUS", url: "https://en.wikipedia.org/wiki/RADIUS" },
    ],
    concept: `802.1X authenticates the device at the port via RADIUS before granting access; NAC adds posture.`,
    task: `You must ensure only authenticated, compliant devices get network access at the switch port. Which control, with which roles?`,
    options: [
      "A firewall ACL on the core router",
      "802.1X/NAC — supplicant (device) ↔ authenticator (switch) ↔ RADIUS server; the port stays blocked until authentication succeeds",
      "DHCP reservations keyed to each MAC",
      "Port-security alone (MAC limit per port)",
    ],
    answer: 1,
    explanation: "802.1X enforces authentication at the port itself using the supplicant/authenticator/RADIUS model, and NAC layers on posture checks — exactly 'authenticated and compliant before access.' A core ACL is too coarse and too late, and MAC reservations or port-security rely on spoofable MAC addresses rather than credentials.",
    hints: ["Which standard authenticates a device at the port before it's live?", "Name the three roles in the exchange."],
    solutionText: "802.1X/NAC — supplicant (device) ↔ authenticator (switch) ↔ RADIUS server; the port stays blocked until authentication succeeds",
  },
  {
    id: "la5", world: "w21", title: "Capstone: Harden the Switch", xp: 180, kind: "quiz",
    story: `🏆 A switch is wide open at Layer 2. Choose the bundle that closes every attack from this world at once.`,
    deepDive: `A hardened access layer maps <b>one control to each L2 attack</b>:
<ul>
<li><b>VLAN hopping</b> → disable DTP (<code>nonegotiate</code> + access mode) and native-VLAN hygiene</li>
<li><b>MAC flooding / CAM overflow</b> → port-security (cap MACs + violation action)</li>
<li><b>Rogue DHCP</b> → DHCP snooping (trust only the real server's port)</li>
<li><b>ARP poisoning</b> → Dynamic ARP Inspection (validates ARP against the snooping bindings)</li>
<li><b>Rogue/untrusted devices</b> → 802.1X/NAC (authenticate + posture before the port opens)</li>
</ul>
<p>Dependencies matter: DAI needs DHCP snooping enabled first, and 802.1X needs a RADIUS server. Add <b>BPDU Guard</b> on access ports so a rogue switch can't hijack spanning-tree. No single feature covers them all — defense in depth, each control with a specific job.</p>`,
    why: `Designing layered L2 defense — not one control — is what a network engineer owns for the access layer.`,
    keyPoints: ["Map each control to the attack it stops.", "DAI depends on DHCP snooping; enable both.", "802.1X adds identity on top of the switch-feature defenses."],
    references: [
      { title: "Wikipedia — DHCP snooping", url: "https://en.wikipedia.org/wiki/DHCP_snooping" },
      { title: "📺 PowerCert Animated Videos (networking, YouTube)", url: "https://www.youtube.com/@powercertanimatedvideos" },
      { title: "Cisco — Layer 2 security best practices", url: "https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/" },
    ],
    concept: `Combine DTP/native-VLAN hygiene, port-security, DHCP snooping, DAI and 802.1X/NAC.`,
    task: `A switch has: access ports with DTP auto, no port-security, no DHCP snooping, no DAI, no 802.1X. Which bundle hardens it against VLAN hopping, MAC flooding, rogue DHCP, ARP poisoning and rogue devices?`,
    options: [
      "Just enable Spanning Tree and use longer DHCP leases",
      "Disable DTP + tag/avoid the native VLAN, enable port-security, DHCP snooping, Dynamic ARP Inspection, and 802.1X/NAC",
      "Put every device in one VLAN and firewall only the uplink",
      "Enable SNMPv2c monitoring and a login banner",
    ],
    answer: 1,
    explanation: "Each attack has a specific control: DTP/native-VLAN hygiene stops VLAN hopping, port-security stops MAC flooding, DHCP snooping stops rogue DHCP (and feeds DAI), DAI stops ARP poisoning, and 802.1X/NAC keeps rogue devices off the port. STP, longer leases, flattening VLANs, or SNMP monitoring don't address these L2 attacks.",
    hints: [],
    solutionText: "Disable DTP + tag/avoid the native VLAN, enable port-security, DHCP snooping, Dynamic ARP Inspection, and 802.1X/NAC",
  },

  /* ================= W22: CRYPTOGRAPHY & PKI ================= */
  {
    id: "pk1", world: "w22", title: "Symmetric vs Asymmetric", xp: 90, kind: "quiz",
    deepDive: `<b>Symmetric</b> crypto (AES, ChaCha20) uses ONE shared key to encrypt and decrypt — very fast (often hardware-accelerated, GB/s) but you must first share that key safely. <b>Asymmetric</b> / public-key crypto (RSA, ECC) uses a <b>key pair</b>: the public key encrypts/verifies, the private key decrypts/signs. It solves key distribution and authentication, but is orders of magnitude slower and can only encrypt data smaller than the key.
<p>So real protocols are <b>hybrid</b>: use asymmetric crypto to authenticate and agree a fresh symmetric key, then switch to symmetric for the bulk data. TLS, SSH, PGP and Signal all work this way. (Hashing is a third, keyless tool — one-way, for integrity, not confidentiality.)</p>`,
    why: `"Why does TLS use both kinds of crypto?" — hybrid design — is a fundamental you must articulate.`,
    keyPoints: ["Symmetric (AES) = fast bulk encryption, shared key.", "Asymmetric (RSA/ECC) = key exchange + authentication, slow.", "TLS is hybrid: asymmetric to set up, symmetric to transfer."],
    references: [
      { title: "Cloudflare — What is encryption?", url: "https://www.cloudflare.com/learning/ssl/what-is-encryption/" },
      { title: "Wikipedia — Public-key cryptography", url: "https://en.wikipedia.org/wiki/Public-key_cryptography" },
      { title: "📺 Computerphile (crypto & security explainers, YouTube)", url: "https://www.youtube.com/@Computerphile" },
    ],
    concept: `Asymmetric solves key distribution/auth; symmetric does fast bulk encryption; protocols combine them.`,
    task: `A teammate proposes encrypting ALL of a high-throughput API's traffic with RSA (asymmetric) "because public-key is strongest." What's the flaw, and the correct design?`,
    options: [
      "RSA is far slower and size-limited; use asymmetric ONLY to exchange a key, then AES (symmetric) for the bulk data",
      "No flaw — RSA-for-everything is best practice",
      "RSA can't encrypt data at all; it's only for hashing",
      "Ship a fixed symmetric key inside the client so no exchange is needed",
    ],
    answer: 0,
    explanation: "Asymmetric crypto is orders of magnitude slower than symmetric and can only encrypt tiny amounts (~ the key size), so 'RSA for everything' would crawl and can't even fit large messages. The hybrid design — asymmetric to agree/authenticate a key, then AES for the bulk — is exactly why TLS uses both. A hard-coded client key is trivially extracted.",
    hints: ["Think throughput: RSA vs AES over gigabytes.", "What is asymmetric crypto actually FOR in TLS?"],
    solutionText: "RSA is far slower and size-limited; use asymmetric ONLY to exchange a key, then AES (symmetric) for the bulk data",
  },
  {
    id: "pk2", world: "w22", title: "The TLS Handshake", xp: 110, kind: "quiz",
    deepDive: `Modern TLS (1.2 with ECDHE, and 1.3 by default) derives session keys with <b>ephemeral Diffie-Hellman (ECDHE)</b> — a fresh key agreement per session — giving <b>forward secrecy</b>: an attacker who records traffic today and steals the server's private key tomorrow still can't decrypt it. The certificate is used only to <i>authenticate</i> the server (and sign the key exchange), never to derive the session keys.
<p>TLS 1.3 streamlines the handshake to one round-trip (1-RTT, with 0-RTT resumption), and removes RSA key transport and legacy CBC/RC4 suites entirely, mandating AEAD ciphers (AES-GCM / ChaCha20-Poly1305). Legacy "RSA key transport" encrypted the session key to the server's long-term public key — so stealing that key later decrypts all past traffic — which is exactly why it's deprecated.</p>`,
    why: `Forward secrecy and what the certificate actually does are classic deep-dive questions.`,
    keyPoints: ["ECDHE = per-session ephemeral keys → forward secrecy.", "The cert authenticates identity; it doesn't derive the keys.", "RSA key transport (no PFS) is deprecated."],
    references: [
      { title: "Cloudflare — What happens in a TLS handshake?", url: "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/" },
      { title: "RFC 8446 — TLS 1.3 (spec)", url: "https://www.rfc-editor.org/rfc/rfc8446" },
      { title: "Wikipedia — Forward secrecy", url: "https://en.wikipedia.org/wiki/Forward_secrecy" },
    ],
    concept: `ECDHE gives fresh per-session keys (forward secrecy); the certificate authenticates, it doesn't derive keys.`,
    task: `In a modern TLS handshake, how are session keys established so a server private key stolen <i>later</i> can't decrypt past captured traffic?`,
    options: [
      "RSA key transport using the server's long-term private key",
      "Ephemeral Diffie-Hellman (ECDHE) — fresh per-session keys giving forward secrecy; the certificate only authenticates the server",
      "The client emails a pre-shared key beforehand",
      "A single static DH key reused across all sessions",
    ],
    answer: 1,
    explanation: "ECDHE generates fresh key material per session, so past sessions stay secret even if the server's long-term key is compromised later — that's forward secrecy. The certificate authenticates the server's identity but isn't used to compute the session keys. RSA key transport and static DH both lack forward secrecy.",
    hints: ["Which key-exchange is 'ephemeral'?", "Does the certificate derive the keys, or just prove identity?"],
    solutionText: "Ephemeral Diffie-Hellman (ECDHE) — fresh per-session keys giving forward secrecy; the certificate only authenticates the server",
  },
  {
    id: "pk3", world: "w22", title: "Certificate Chains & Trust", xp: 100, kind: "quiz",
    deepDive: `Trust is a <b>chain</b>: the server's <b>leaf</b> certificate is signed by an <b>intermediate</b> CA, which is signed (directly or via more intermediates) by a <b>root</b> CA whose certificate ships in the client's trust store. To trust the leaf, the client verifies for each link up to a trusted root: the signature, the validity dates, basic constraints (is this allowed to act as a CA?), key usage, and — for the leaf — that the hostname matches a <b>Subject Alternative Name</b> (SAN; modern clients ignore the legacy CN).
<p>A <b>missing intermediate</b> is the most common real breakage: the leaf is valid but the client can't build a path to a root, so it fails — which is why servers must send leaf + all intermediates. Certificate Transparency logs add public auditability on top. You implement exactly this validation (signature + dates + hostname) in the TLS &amp; PKI lab.</p>`,
    why: `"How does your browser decide to trust a cert?" — chain-of-trust validation — is foundational PKI.`,
    keyPoints: ["Leaf ← intermediate(s) ← root (in the trust store).", "Validate signatures, dates, hostname and constraints up the chain.", "Servers must send the full chain (leaf + intermediates)."],
    references: [
      { title: "Let's Encrypt — Chain of trust", url: "https://letsencrypt.org/certificates/" },
      { title: "Wikipedia — Public key infrastructure", url: "https://en.wikipedia.org/wiki/Public_key_infrastructure" },
      { title: "Internet Society — TLS basics", url: "https://www.internetsociety.org/deploy360/tls/basics/" },
    ],
    concept: `A cert is trusted because it chains through intermediates to a trusted root, with each link verified.`,
    task: `A browser trusts a site's certificate. How is that trust actually established?`,
    options: [
      "The site's own certificate is directly in the browser's trust store",
      "The cert chains through one or more intermediate CAs to a root CA in the trust store, and each signature, validity date and hostname is verified",
      "The site is on an allow-list by IP address",
      "A DNS record declares the site trusted",
    ],
    answer: 1,
    explanation: "Clients ship with trusted root CAs; a server's leaf cert is validated by following the signatures up through intermediate CAs to one of those roots, checking each signature, the validity window, the hostname and constraints. Leaf certs aren't in the trust store directly, and trust isn't decided by IP or DNS.",
    hints: ["What sits between the leaf and the root?", "Trust anchors live where on the client?"],
    solutionText: "The cert chains through one or more intermediate CAs to a root CA in the trust store, and each signature, validity date and hostname is verified",
  },
  {
    id: "pk4", world: "w22", title: "Revocation: CRL vs OCSP", xp: 100, kind: "quiz",
    deepDive: `A key compromised <i>before</i> its cert expires must be <b>revoked</b>, or whoever stole it keeps impersonating the site until expiry. Clients learn of revocation two ways: a <b>CRL</b> (a CA-signed list of revoked serial numbers, published periodically — large, cached) or <b>OCSP</b> (a real-time query to the CA for one cert's status). Both have issues: CRLs grow huge; OCSP adds latency and leaks which sites you visit to the CA, and browsers often <b>soft-fail</b> (treat "no answer" as "good"), which an on-path attacker can exploit.
<p><b>OCSP stapling</b> fixes this: the server fetches a recent CA-signed status and attaches ("staples") it to the handshake — fresh revocation info with no extra round-trip and no privacy leak. <b>OCSP Must-Staple</b> (a cert flag) hard-fails if the staple is missing, closing the soft-fail gap. The modern trend is short-lived certificates (≤ 90 days, trending shorter) that simply shrink the revocation window.</p>`,
    why: `Revocation is the part of PKI people forget; CRL vs OCSP (and stapling) shows real depth.`,
    keyPoints: ["Revocation handles compromise before expiry.", "CRL = list; OCSP = live query.", "OCSP stapling = server presents a fresh signed status."],
    references: [
      { title: "Cloudflare — OCSP stapling", url: "https://www.cloudflare.com/learning/ssl/what-is-ocsp-stapling/" },
      { title: "Wikipedia — OCSP", url: "https://en.wikipedia.org/wiki/Online_Certificate_Status_Protocol" },
    ],
    concept: `Revoked certs are flagged via CRLs or OCSP; stapling delivers a fresh signed status efficiently.`,
    task: `A certificate's key is compromised and it's revoked before expiry. How does a client efficiently learn it's no longer valid?`,
    options: [
      "It simply waits for the certificate to expire",
      "Revocation checking — a CRL (list) or OCSP (query), with OCSP stapling letting the server present a fresh signed status",
      "A DNS TXT record marks it revoked",
      "The browser re-downloads the entire CA certificate",
    ],
    answer: 1,
    explanation: "Revocation exists precisely so a compromised cert isn't trusted until it expires. CRLs publish revoked serials; OCSP answers a yes/no status in real time; OCSP stapling has the server attach a recently signed OCSP response, removing the client's extra round-trip and the privacy leak of querying the CA. DNS and re-downloading the CA don't convey revocation.",
    hints: ["Two mechanisms: a published list, or a live query.", "What lets the server present the status for the client?"],
    solutionText: "Revocation checking — a CRL (list) or OCSP (query), with OCSP stapling letting the server present a fresh signed status",
  },
  {
    id: "pk5", world: "w22", title: "Capstone: Diagnose the TLS Failure", xp: 180, kind: "quiz",
    story: `🏆 A site's TLS is misconfigured three ways at once. Pick the set of fixes a senior engineer would apply.`,
    deepDive: `Symptoms: the server sends only the leaf (missing intermediate → broken chain), negotiates an RSA-key-transport CBC suite (no forward secrecy), and OCSP is unreachable. Fixes: serve the full chain, prefer ECDHE+AEAD suites (TLS 1.2+/1.3) for forward secrecy, and enable OCSP stapling.`,
    why: `Reading a TLS config and naming the precise remediations is exactly the architect-level diagnosis asked in interviews.`,
    keyPoints: ["Missing intermediate → serve the full chain.", "RSA/CBC suite → move to ECDHE + AEAD for forward secrecy.", "OCSP unreachable → enable stapling."],
    references: [
      { title: "Mozilla — Server Side TLS guidance", url: "https://wiki.mozilla.org/Security/Server_Side_TLS" },
      { title: "Mozilla — SSL config generator (tool)", url: "https://ssl-config.mozilla.org/" },
      { title: "Qualys SSL Labs — test any site's TLS", url: "https://www.ssllabs.com/ssltest/" },
    ],
    concept: `Combine chain completeness, forward-secret cipher suites and OCSP stapling.`,
    task: `Clients get warnings on a site whose cert is valid. Analysis: the server sends only the leaf cert (no intermediate), negotiates TLS_RSA_WITH_AES_128_CBC_SHA (RSA key transport), and OCSP is unreachable. Which fixes apply?`,
    options: [
      "Nothing fixable — buy a new domain",
      "Serve the full chain (leaf + intermediates), disable RSA-key-transport/CBC suites in favor of ECDHE + AEAD (TLS 1.2+/1.3) for forward secrecy, and enable OCSP stapling",
      "Switch to self-signed certificates",
      "Turn off TLS and require a VPN instead",
    ],
    answer: 1,
    explanation: "The warning comes from the broken chain (missing intermediate), so serve the full chain. The RSA-key-transport CBC suite has no forward secrecy and weak modes — move to ECDHE with AEAD ciphers (TLS 1.2+ or 1.3). OCSP being unreachable is solved by stapling a fresh signed status at the server. Self-signed certs or dropping TLS make things worse.",
    hints: [],
    solutionText: "Serve the full chain (leaf + intermediates), disable RSA-key-transport/CBC suites in favor of ECDHE + AEAD (TLS 1.2+/1.3) for forward secrecy, and enable OCSP stapling",
  },

  /* ================= W23: ROUTING & DEVICE HARDENING ================= */
  {
    id: "rt1", world: "w23", title: "BGP Hijacking & RPKI", xp: 120, kind: "quiz",
    deepDive: `BGP is the Internet's routing protocol and it runs on <b>trust</b>: a router believes whatever prefixes its neighbors announce. So if another AS announces <i>your</i> prefix — by accident (a fat-fingered config, a leaked internal route) or maliciously — traffic to you is diverted globally. Two shapes: a <b>prefix hijack</b> (a wrong AS originates your prefix, often a more-specific /24 to win best-path) and a <b>route leak</b> (a prefix re-advertised in a direction policy forbids). Real incidents have rerouted crypto exchanges, banks and national traffic.
<p><b>RPKI</b> (Resource Public Key Infrastructure) fixes origin trust: the prefix holder publishes a signed <b>ROA</b> (Route Origin Authorization) — "AS X may originate this prefix, up to length Y." Routers doing <b>Route Origin Validation (ROV)</b> mark each announcement <code>valid</code> / <code>invalid</code> / <code>unknown</code> and drop invalids. Layer it with <b>prefix filtering</b>, <b>max-prefix limits</b> and IRR data. RPKI validates only the <i>origin</i>; full path validation (BGPsec) is the harder, barely-deployed next step. You implement the valid/invalid/unknown ROV logic in the BGP lab.</p>`,
    why: `BGP hijacks are headline incidents; RPKI/ROV is the modern control every network architect should name.`,
    keyPoints: ["BGP has no built-in origin authentication.", "RPKI ROAs + ROV validate the originating AS.", "Add prefix filtering and max-prefix limits."],
    references: [
      { title: "Cloudflare — BGP & RPKI", url: "https://www.cloudflare.com/learning/security/glossary/what-is-bgp/" },
    ],
    concept: `BGP trusts announcements; RPKI/ROAs + prefix filtering validate who may originate a prefix.`,
    task: `Another AS suddenly announces your IP prefix and global traffic is diverted to them. What happened, and the modern control?`,
    options: [
      "DNS cache poisoning — enable DNSSEC",
      "A BGP prefix hijack (BGP trusts announcements) — mitigate with RPKI/ROAs (route origin validation) and prefix filtering",
      "ARP poisoning — enable Dynamic ARP Inspection",
      "A volumetric DDoS — add scrubbing capacity",
    ],
    answer: 1,
    explanation: "BGP accepts neighbor announcements without origin authentication, so a bogus prefix announcement reroutes traffic — a hijack or leak. RPKI publishes signed ROAs stating which AS may originate a prefix, and routers performing Route Origin Validation (plus prefix filtering and max-prefix) reject invalid announcements. DNSSEC, DAI and scrubbing solve different problems.",
    hints: ["Which protocol trusts routes it's told about?", "What signs 'this AS may originate this prefix'?"],
    solutionText: "A BGP prefix hijack (BGP trusts announcements) — mitigate with RPKI/ROAs (route origin validation) and prefix filtering",
  },
  {
    id: "rt2", world: "w23", title: "AAA: TACACS+ vs RADIUS", xp: 110, kind: "quiz",
    deepDive: `Local accounts on every router and switch don't scale and can't be centrally audited. <b>AAA</b> — Authentication (who are you), Authorization (what may you do), Accounting (what did you do) — moves all three to a central server.
<p><b>TACACS+</b> (Cisco, TCP/49, encrypts the <i>entire</i> payload, and keeps the three A's separate) supports granular <b>per-command authorization</b> and full command accounting — ideal for <b>device administration</b> (logging who typed <code>conf t</code>). <b>RADIUS</b> (IETF, UDP, encrypts only the password, merges authN+authZ) is the standard for <b>network access</b> — 802.1X, VPN, Wi-Fi. Rule of thumb: <b>TACACS+ to log into the devices, RADIUS to get onto the network.</b> Either way, don't fall back to shared local enable passwords, and reach the AAA server over a protected/out-of-band path.</p>`,
    why: `"TACACS+ or RADIUS, and why?" is a direct network-admin question — match the protocol to device-admin vs network-access.`,
    keyPoints: ["TACACS+: full-payload encryption, per-command authZ → device admin.", "RADIUS: password-only encryption, combined authN/authZ → network access.", "Centralized AAA beats local accounts for audit + revocation."],
    references: [
      { title: "Cisco — TACACS+ vs RADIUS", url: "https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/13838-10.html" },
    ],
    concept: `TACACS+ suits device admin (granular, full encryption); RADIUS suits network access.`,
    task: `You want centralized admin login to switches/routers with per-command authorization and full audit. Which AAA protocol fits best, and why?`,
    options: [
      "RADIUS — it encrypts the whole packet and does per-command authorization",
      "TACACS+ — it separates A/A/A, encrypts the full payload, and supports granular per-command authorization (RADIUS is better suited to network-access auth)",
      "LDAP simple bind only",
      "Local accounts configured on each device",
    ],
    answer: 1,
    explanation: "TACACS+ encrypts the entire payload, cleanly separates authentication/authorization/accounting, and supports per-command authorization and detailed accounting — exactly what device administration needs. RADIUS encrypts only the password and merges authN/authZ, which suits network-access scenarios (802.1X, VPN). Local accounts don't centralize audit or revocation.",
    hints: ["Which protocol does per-command authorization and full-payload encryption?", "RADIUS is typically for which use case?"],
    solutionText: "TACACS+ — it separates A/A/A, encrypts the full payload, and supports granular per-command authorization (RADIUS is better suited to network-access auth)",
  },
  {
    id: "rt3", world: "w23", title: "Management-Plane Hardening", xp: 110, kind: "quiz",
    deepDive: `A router/switch has three planes — <b>data</b> (forwarding traffic), <b>control</b> (routing protocols, ARP, STP) and <b>management</b> (how you administer it). The management plane is a prime target: own the device, own all the traffic through it.
<p>Harden it: <b>SSH, never Telnet</b> (Telnet is cleartext); <b>SNMPv3 authPriv</b>, never v1/v2c (the community string is a cleartext password); restrict admin reach with a <b>VTY ACL</b> or a dedicated <b>out-of-band</b> management network; disable unused services (embedded HTTP server, CDP/LLDP where not needed); centralize <b>logging + NTP + AAA</b>; and apply <b>Control-Plane Policing (CoPP)</b> so a flood of control/management packets can't CPU-starve the box. In practice: <code>transport input ssh</code> on the VTY lines, an ACL restricting who may connect, and <code>snmp-server group ... v3 priv</code>.</p>`,
    why: `"This switch has Telnet and SNMPv2c public — fix it" is a bread-and-butter hardening task.`,
    keyPoints: ["SSH over Telnet; SNMPv3 (authPriv) over v1/v2c.", "Restrict mgmt to ACL/out-of-band; disable unused services.", "Centralize logging + AAA; consider CoPP."],
    references: [
      { title: "NSA — Network device hardening", url: "https://media.defense.gov/2022/Jun/15/2003018261/-1/-1/0/CTR_NSA_NETWORK_INFRASTRUCTURE_SECURITY_GUIDE_20220615.PDF" },
    ],
    concept: `Replace cleartext mgmt (Telnet, SNMPv2c) with SSH + SNMPv3, restrict and audit management access.`,
    task: `A switch is reachable over Telnet and SNMPv2c with a 'public' community string. Pick the hardening set.`,
    options: [
      "Keep Telnet but change the SNMP community to 'private'",
      "Disable Telnet (use SSH), replace SNMPv2c with SNMPv3 (auth+priv), restrict management to an ACL/out-of-band, disable unused services, and centralize logging + AAA",
      "Add a login banner warning intruders",
      "Expose the switch to the internet behind a strong password",
    ],
    answer: 1,
    explanation: "Telnet and SNMPv1/v2c are cleartext, so credentials and data are trivially sniffed — renaming the community to 'private' is still cleartext. Replace them with SSH and SNMPv3 (authPriv), limit management to an ACL or out-of-band network, disable unused services, and centralize logging and AAA. A banner and internet exposure do not harden anything.",
    hints: ["Telnet and SNMPv2c share the same fatal flaw — what is it?", "What are their encrypted replacements?"],
    solutionText: "Disable Telnet (use SSH), replace SNMPv2c with SNMPv3 (auth+priv), restrict management to an ACL/out-of-band, disable unused services, and centralize logging + AAA",
  },
  {
    id: "rt4", world: "w23", title: "IPv6 Security", xp: 110, kind: "quiz",
    deepDive: `Dual-stack quietly runs a <b>second</b> protocol beside IPv4, and controls built only for v4 leave it wide open. The classic gotcha is <b>rogue Router Advertisements</b>: IPv6 hosts auto-configure their default gateway from RAs (SLAAC), so a malicious RA hijacks the gateway exactly like rogue DHCP — enable <b>RA Guard</b> and <b>DHCPv6 Guard</b> on access ports.
<p>More pitfalls: <b>"no NAT" ≠ "no firewall"</b> — every host has a globally routable address, so you must write explicit IPv6 firewall policy rather than assume anything is hidden; filter <b>ICMPv6</b> carefully (block abuse, but not the parts IPv6 needs to work — NDP, PMTUD); and watch for <b>tunnelling</b> (6to4/Teredo/ISATAP) smuggling IPv6 past v4-only inspection. Treat IPv6 as a first-class citizen in every ACL, log source and detection rule.</p>`,
    why: `"We're going dual-stack — what breaks security-wise?" tests whether you treat IPv6 as a first-class attack surface.`,
    keyPoints: ["Rogue RAs hijack the gateway → RA Guard / DHCPv6 Guard.", "No NAT boundary → firewall IPv6 explicitly.", "Huge address space changes scanning, not safety."],
    references: [
      { title: "NIST SP 800-119 — IPv6 security", url: "https://csrc.nist.gov/pubs/sp/800/119/final" },
    ],
    concept: `IPv6 needs its own firewalling and RA/DHCPv6 guards; 'no NAT' does not mean 'no exposure'.`,
    task: `Your network goes dual-stack. Which is a real IPv6 security pitfall and its control?`,
    options: [
      "IPv6 has NAT built in, so it's automatically safe",
      "Rogue Router Advertisements can hijack hosts' default gateway — enable RA Guard (and DHCPv6 Guard) and apply explicit IPv6 firewall policy (no implicit NAT boundary)",
      "IPv6 cannot be firewalled at all",
      "IPv6 addresses are secret, so scanning is impossible",
    ],
    answer: 1,
    explanation: "On dual-stack, IPv6 is a full second attack surface. Rogue RAs redirect hosts' default gateway much like rogue DHCP, so RA Guard and DHCPv6 Guard are needed, and because there's no NAT boundary you must write explicit IPv6 firewall rules. IPv6 has no built-in NAT, is firewall-able, and its size slows but doesn't prevent scanning.",
    hints: ["What's the IPv6 analogue of rogue DHCP?", "Does 'no NAT' mean 'no firewall needed'?"],
    solutionText: "Rogue Router Advertisements can hijack hosts' default gateway — enable RA Guard (and DHCPv6 Guard) and apply explicit IPv6 firewall policy (no implicit NAT boundary)",
  },
  {
    id: "rt5", world: "w23", title: "Capstone: Lock Down the Control Plane", xp: 190, kind: "quiz",
    story: `🏆 An edge router is exposed on every front. Choose the remediation bundle that secures routing, management and IPv6 together.`,
    deepDive: `Audit findings on this device: Telnet enabled, SNMP v2c with community "public", no authentication on routing adjacencies, no RPKI/prefix filtering, and IPv6 up with no RA Guard. Fix <b>every plane</b>:
<ul>
<li><b>Management:</b> replace Telnet with SSH, SNMPv2c with SNMPv3 authPriv, add a VTY/management ACL + AAA, and disable unused services.</li>
<li><b>Control / routing:</b> authenticate routing-protocol adjacencies (OSPF/BGP auth), apply prefix filters + max-prefix limits, and enable RPKI ROV to drop invalid origins.</li>
<li><b>IPv6:</b> enable RA Guard + DHCPv6 Guard and apply an explicit IPv6 firewall policy.</li>
</ul>
<p>No single fix is enough — each plane has its own attack surface, so a senior engineer hardens all three together and verifies with a config audit.</p>`,
    why: `Securing a router means the management AND control planes AND IPv6 — a holistic bundle is the architect answer.`,
    keyPoints: ["Management: SSH, SNMPv3, mgmt ACL, AAA.", "Control: routing auth + prefix filtering + RPKI ROV.", "IPv6: RA Guard + explicit firewall policy."],
    references: [
      { title: "NSA — Network infrastructure security guide", url: "https://media.defense.gov/2022/Jun/15/2003018261/-1/-1/0/CTR_NSA_NETWORK_INFRASTRUCTURE_SECURITY_GUIDE_20220615.PDF" },
    ],
    concept: `Secure management, control/routing and IPv6 planes together.`,
    task: `An edge router has: Telnet enabled, SNMPv2c public, no routing-protocol auth, no RPKI/prefix filtering, and IPv6 up with no RA Guard. Which remediation bundle?`,
    options: [
      "Only change the Telnet password",
      "SSH + SNMPv3 + management ACL/AAA, authenticate routing adjacencies + prefix filtering + RPKI route origin validation, and RA Guard + IPv6 firewalling",
      "Disable IPv6 and ignore BGP entirely",
      "Expose SNMP to the NOC over the public internet",
    ],
    answer: 1,
    explanation: "A router needs all three planes secured: management (SSH, SNMPv3, ACL, AAA), control/routing (authenticated adjacencies, prefix filtering, RPKI ROV to reject hijacks), and IPv6 (RA Guard plus explicit firewall policy). Changing one password, disabling IPv6 blindly, or exposing SNMP all leave major gaps.",
    hints: [],
    solutionText: "SSH + SNMPv3 + management ACL/AAA, authenticate routing adjacencies + prefix filtering + RPKI route origin validation, and RA Guard + IPv6 firewalling",
  },

  /* ================= W24: PERIMETER & MODERN ARCHITECTURE ================= */
  {
    id: "pm1", world: "w24", title: "Wireless Security", xp: 100, kind: "quiz",
    deepDive: `Wi-Fi is an open broadcast medium — anyone in range hears the RF — so authentication and frame protection matter even more than on wire. <b>WPA2/WPA3-Personal (PSK)</b> shares one passphrase: fine for home, but on an enterprise it can't identify users, can't be revoked per person, and is crackable offline from a single captured handshake.
<p>Enterprises use <b>WPA2/WPA3-Enterprise with 802.1X/EAP</b> so each user authenticates to <b>RADIUS</b> (ideally EAP-TLS with certificates). Also enable <b>Protected Management Frames (PMF / 802.11w)</b> to blunt deauth floods and evil-twin/KARMA attacks, and run a <b>WIPS</b> to spot rogue and spoofed APs. Know what is <i>not</i> security: a <b>hidden SSID</b> and <b>MAC filtering</b> are both trivially bypassed. WPA3 adds SAE ("dragonfly"), which resists the offline PSK cracking that broke WPA2-Personal.</p>`,
    why: `Per-user wireless auth and rogue/evil-twin defense is a standard enterprise design question.`,
    keyPoints: ["WPA2/3-Enterprise 802.1X/EAP → per-user auth via RADIUS.", "WPA3 + PMF resist deauth and evil-twin.", "WIPS detects rogue APs; hidden SSID ≠ security."],
    references: [
      { title: "Wi-Fi Alliance — WPA3", url: "https://www.wi-fi.org/discover-wi-fi/security" },
    ],
    concept: `Enterprise 802.1X/EAP gives per-user Wi-Fi auth; WPA3 + PMF and WIPS counter evil-twin/rogue APs.`,
    task: `An enterprise wants Wi-Fi where each user authenticates individually (not a shared password) and rogue/evil-twin APs are detectable. Which design?`,
    options: [
      "WPA2-PSK with a long shared passphrase",
      "WPA2/WPA3-Enterprise with 802.1X/EAP (per-user auth via RADIUS), Protected Management Frames, and a WIPS for rogue-AP detection",
      "An open SSID with only a captive portal",
      "Hide the SSID so attackers can't find it",
    ],
    answer: 1,
    explanation: "Enterprise mode with 802.1X/EAP authenticates each user against RADIUS (individual credentials, easy revocation), WPA3 with Protected Management Frames blunts deauth and evil-twin attacks, and a WIPS flags rogue APs. A shared PSK can't identify users and is crackable, captive portals don't encrypt, and hiding the SSID is trivially defeated.",
    hints: ["What gives per-user Wi-Fi credentials instead of one shared key?", "Which protections counter deauth/evil-twin and rogue APs?"],
    solutionText: "WPA2/WPA3-Enterprise with 802.1X/EAP (per-user auth via RADIUS), Protected Management Frames, and a WIPS for rogue-AP detection",
  },
  {
    id: "pm2", world: "w24", title: "Email: SPF, DKIM & DMARC", xp: 100, kind: "quiz",
    deepDive: `Email's From header is unauthenticated by default, so three DNS-published records layer on sender authentication:
<ul>
<li><b>SPF</b> — a TXT record listing which IPs may send for your domain (checks the envelope sender's IP).</li>
<li><b>DKIM</b> — the sender signs selected headers + body with a private key; receivers verify with the public key in DNS, proving the mail wasn't forged or altered in transit.</li>
<li><b>DMARC</b> — publishes a policy (<code>none</code> / <code>quarantine</code> / <code>reject</code>) plus reporting, and crucially requires SPF or DKIM to <b>align</b> with the visible <i>From</i> domain.</li>
</ul>
<p>Why all three? SPF breaks on forwarding and only checks the envelope; DKIM survives forwarding but says nothing about the visible From; <b>DMARC alignment</b> ties authentication to the header the user actually sees and tells receivers what to do on failure. Roll out at <code>p=none</code> with reporting, read the aggregate reports, then ratchet to <code>reject</code> — the exact pipeline you build in the email-auth lab.</p>`,
    why: `Anti-spoofing email is core perimeter hygiene; the SPF+DKIM+DMARC trio and 'alignment' is the expected answer.`,
    keyPoints: ["SPF = authorized senders; DKIM = signature; DMARC = policy + alignment + reports.", "DMARC aligns SPF/DKIM with the visible From domain.", "Move DMARC to p=reject once reports are clean."],
    references: [
      { title: "dmarc.org — Overview", url: "https://dmarc.org/overview/" },
    ],
    concept: `SPF + DKIM + DMARC together stop From-domain spoofing; DMARC enforces alignment and policy.`,
    task: `Attackers spoof your domain in phishing. Which trio stops it and tells receivers what to do, and what ties it together?`,
    options: [
      "TLS on the mail server only",
      "SPF (authorized senders) + DKIM (signed mail) + DMARC (policy + alignment + reporting) — DMARC requires SPF/DKIM to align with the visible From domain",
      "A spam-filter keyword blocklist",
      "Blocking outbound port 25",
    ],
    answer: 1,
    explanation: "SPF authorizes which servers may send for your domain, DKIM signs messages so tampering/forgery is detectable, and DMARC publishes a policy (none/quarantine/reject) with reporting and — crucially — requires SPF or DKIM to align with the From domain the recipient sees. TLS protects transport, not authenticity, and keyword filters or port blocks don't stop spoofing.",
    hints: ["Name the three DNS-based email-auth mechanisms.", "Which one enforces alignment with the visible From and sets policy?"],
    solutionText: "SPF (authorized senders) + DKIM (signed mail) + DMARC (policy + alignment + reporting) — DMARC requires SPF/DKIM to align with the visible From domain",
  },
  {
    id: "pm3", world: "w24", title: "Forward Proxy & Secure Web Gateway", xp: 110, kind: "quiz",
    deepDive: `To control and inspect users' <b>egress</b> to the web you put a <b>forward proxy / Secure Web Gateway (SWG)</b> in the path: URL and category filtering, malware scanning, DLP, and optional <b>TLS inspection</b> (decrypt → inspect → re-encrypt). Clients are pointed at it via <b>PAC/WPAD</b> or a cloud endpoint agent.
<p>Don't confuse direction: a <b>forward proxy</b> sits in front of your <i>users</i> going out; a <b>WAF / reverse proxy</b> sits in front of your <i>servers</i> taking traffic in. Caveats for TLS inspection — it needs an internally-trusted <b>CA</b> pushed to every client, and it <b>breaks certificate pinning</b> and some privacy-sensitive flows, so you keep bypass lists for banking/health and pinned apps. This is the egress counterpart to the firewall: the firewall decides <i>who</i> may connect, the SWG decides <i>what</i> content is allowed.</p>`,
    why: `Forward vs reverse proxy, and SWG egress control (with the TLS-inspection gotcha), is exactly your proxy/PAC domain.`,
    keyPoints: ["SWG/forward proxy controls outbound web; WAF/reverse proxy protects inbound.", "Delivered via PAC/WPAD or an agent.", "TLS inspection needs an internal CA and breaks pinning."],
    references: [
      { title: "Cloudflare — Secure Web Gateway", url: "https://www.cloudflare.com/learning/access-management/what-is-a-secure-web-gateway/" },
    ],
    concept: `A forward proxy/SWG filters and inspects user egress (PAC/WPAD or agent); a reverse proxy/WAF protects inbound.`,
    task: `You must control and inspect users' web egress, block malware and categories, and apply policy regardless of location. Which control, and a common gotcha?`,
    options: [
      "An inbound WAF in front of your applications",
      "A Secure Web Gateway / forward proxy (via PAC/WPAD or an agent) doing URL/category filtering, malware scanning and TLS inspection — mind that TLS inspection needs an internal CA and breaks certificate pinning",
      "A reverse proxy in the DMZ",
      "A caching DNS resolver only",
    ],
    answer: 1,
    explanation: "Controlling outbound web traffic is the job of a forward proxy / SWG: category and URL filtering, malware scanning, and optional TLS inspection, pushed to clients via PAC/WPAD or an endpoint agent. A WAF or reverse proxy protects inbound traffic to your own apps, and a DNS resolver can't inspect content. The classic caveat is that TLS inspection requires deploying an internal CA and will break certificate-pinned apps.",
    hints: ["Which proxy direction controls user egress vs protecting your apps?", "What does TLS inspection require, and what does it break?"],
    solutionText: "A Secure Web Gateway / forward proxy (via PAC/WPAD or an agent) doing URL/category filtering, malware scanning and TLS inspection — mind that TLS inspection needs an internal CA and breaks certificate pinning",
  },
  {
    id: "pm4", world: "w24", title: "SASE / SSE & ZTNA", xp: 120, kind: "quiz",
    deepDive: `Legacy remote-access VPNs <b>backhaul</b> all traffic to a concentrator and, once connected, grant broad <b>network-level</b> access — a flat, over-trusted tunnel an attacker can pivot from. <b>SASE</b> (Secure Access Service Edge) converges networking + security at the cloud edge; its security half, <b>SSE</b>, bundles <b>SWG + CASB + ZTNA + FWaaS</b>.
<p><b>ZTNA</b> (Zero Trust Network Access) replaces the VPN model: access is brokered <b>per application</b>, continuously checks <b>identity + device posture</b>, and grants <b>least privilege</b> — so a user reaches only the one app they're authorized for, never "the whole network," and the apps stay hidden behind the broker with no inbound exposure. It's zero trust made practical: never trust the network location, always verify the request. (CASB adds visibility/control over SaaS; FWaaS is the firewall delivered from the cloud edge.)</p>`,
    why: `"Modernize our VPN" is a current architecture question; ZTNA-over-VPN and the SASE/SSE bundle is the answer.`,
    keyPoints: ["SASE/SSE = cloud-edge SWG + CASB + ZTNA + FWaaS.", "ZTNA = per-app least-privilege access, not network access.", "Kills backhaul and VPN lateral exposure."],
    references: [
      { title: "Gartner — SASE", url: "https://www.gartner.com/en/information-technology/glossary/secure-access-service-edge-sase" },
    ],
    concept: `SASE/SSE delivers security from the cloud edge; ZTNA gives per-app access instead of broad VPN network access.`,
    task: `Remote staff VPN into the datacenter to reach SaaS and internal apps, backhauling all traffic and getting broad network access. What modern architecture fixes both problems?`,
    options: [
      "A bigger VPN concentrator",
      "SASE/SSE — cloud-delivered SWG + CASB + ZTNA + FWaaS at the edge, with ZTNA granting per-app least-privilege access instead of full network access",
      "Split-tunnel everything with no inspection",
      "Open RDP directly to each laptop",
    ],
    answer: 1,
    explanation: "SASE/SSE moves security to the cloud edge (SWG, CASB, ZTNA, FWaaS) so traffic is inspected close to the user instead of backhauled, and ZTNA replaces network-level VPN access with per-application, identity-aware least privilege — eliminating the lateral exposure a broad VPN grants. A bigger VPN, blind split-tunneling, or exposed RDP don't solve either issue.",
    hints: ["What converges SWG/CASB/ZTNA/FWaaS at the cloud edge?", "What grants access to one app instead of the whole network?"],
    solutionText: "SASE/SSE — cloud-delivered SWG + CASB + ZTNA + FWaaS at the edge, with ZTNA granting per-app least-privilege access instead of full network access",
  },
  {
    id: "pm5", world: "w24", title: "Capstone: Design the Modern Edge", xp: 190, kind: "quiz",
    story: `🏆 A legacy perimeter needs a full redesign. Choose the modern edge that fixes remote access, Wi-Fi, email and egress together.`,
    deepDive: `Legacy posture: full-tunnel VPN for every remote user (broad network access), shared-PSK Wi-Fi, SPF-only email, and unfiltered web egress. Redesign each pillar:
<ul>
<li><b>Remote access:</b> ZTNA (per-app, identity + device posture, least privilege) instead of a broad VPN tunnel.</li>
<li><b>Wi-Fi:</b> WPA3-Enterprise with 802.1X/EAP-TLS (per-user) instead of a shared PSK, plus PMF and WIPS.</li>
<li><b>Email:</b> SPF <b>and</b> DKIM <b>and</b> DMARC at <code>p=reject</code> with alignment, not SPF alone.</li>
<li><b>Egress:</b> an SWG/SASE edge for category filtering, malware scanning and selective TLS inspection.</li>
</ul>
<p>The through-line is zero trust: authenticate the user and device, grant least privilege per resource, and inspect at a converged cloud edge instead of trusting a network perimeter.</p>`,
    why: `Tying together ZTNA, enterprise Wi-Fi, email auth and SWG/SASE is the holistic perimeter-architecture answer.`,
    keyPoints: ["ZTNA replaces broad VPN with per-app access.", "WPA3-Enterprise 802.1X for Wi-Fi; SPF+DKIM+DMARC(reject) for email.", "SWG/SASE for inspected, policy-controlled egress."],
    references: [
      { title: "NIST SP 800-207 — Zero Trust Architecture", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
    ],
    concept: `Combine ZTNA, WPA3-Enterprise, SPF+DKIM+DMARC and SWG/SASE into one modern edge.`,
    task: `Legacy setup: all remote users full-tunnel VPN into HQ; Wi-Fi uses a shared WPA2 passphrase; email has SPF only; web egress is unfiltered. Which redesign?`,
    options: [
      "Add a second VPN concentrator and a longer Wi-Fi passphrase",
      "ZTNA (per-app access) replacing broad VPN, WPA3-Enterprise 802.1X for Wi-Fi, full SPF + DKIM + DMARC (reject) for email, and SWG/SASE for filtered, inspected egress",
      "Publish internal apps straight to the internet behind passwords",
      "Disable email authentication to cut false positives",
    ],
    answer: 1,
    explanation: "Each legacy weakness has a modern fix: ZTNA gives per-application least-privilege access instead of the VPN's broad network reach; WPA3-Enterprise 802.1X replaces the shared crackable PSK with per-user auth; adding DKIM and a DMARC reject policy completes email anti-spoofing; and an SWG/SASE edge filters and inspects egress. More VPNs, internet-exposed apps, or disabling email auth all move backwards.",
    hints: [],
    solutionText: "ZTNA (per-app access) replacing broad VPN, WPA3-Enterprise 802.1X for Wi-Fi, full SPF + DKIM + DMARC (reject) for email, and SWG/SASE for filtered, inspected egress",
  },

  /* ================= W8: WAF & APPSEC (Layer 7) ================= */
  {
    id: "n29", world: "w8", title: "What a WAF Does", xp: 90, kind: "quiz",
    deepDive: `A network firewall sees IPs/ports (L3/L4). A <b>WAF</b> parses the actual <b>HTTP(S)</b> request (L7) — method, path, query, headers, body — and blocks web application attacks: the <b>OWASP Top 10</b> (SQLi, XSS, path traversal, etc.).
<p>It sits in front of the app (reverse proxy / CDN edge / ingress) and complements, not replaces, secure coding and the L3/L4 firewall.</p>`,
    examples: [
      `<b>Catches app attacks:</b> a WAF can block <code>?id=1 OR 1=1</code> that a port-based firewall never sees.`,
      `<b>Deployments:</b> cloud WAF (Cloudflare, AWS WAF), reverse proxy (ModSecurity), or Kubernetes ingress.`,
    ],
    pitfalls: [
      `A WAF is not a substitute for fixing the code — it's defense-in-depth that can be bypassed.`,
      `It needs to see decrypted traffic — TLS terminates at the WAF/edge.`,
      `Poorly tuned rules cause false positives (blocking legit users) or false negatives (missed attacks).`,
    ],
    why: `"What's the difference between a firewall and a WAF?" is a common appsec question. L7/HTTP-aware vs L3/L4, and "defense-in-depth not a code fix," is the answer.`,
    keyPoints: [
      "WAF inspects L7 HTTP to block OWASP-style web attacks.",
      "Sits at reverse proxy/CDN/ingress; needs decrypted traffic.",
      "Complements secure coding — not a replacement.",
    ],
    references: [
      { title: "Cloudflare — What is a WAF?", url: "https://www.cloudflare.com/learning/ddos/glossary/web-application-firewall-waf/" },
      { title: "OWASP — Web Application Firewall", url: "https://owasp.org/www-community/Web_Application_Firewall" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `🧯 A network firewall sees IPs and ports. A <b>WAF</b> reads the HTTP request itself.`,
    concept: `A <b>Web Application Firewall</b> inspects Layer-7 HTTP (method, path, query, headers, body) and blocks application attacks — the <b>OWASP Top 10</b> like SQL injection, XSS, and path traversal. It complements, not replaces, the L3/L4 firewall.`,
    task: `An attacker sends <code>GET /products?id=1 OR 1=1--</code> over HTTPS. Your L3/L4 firewall lets it through because port 443 is open. Which device would actually inspect the request itself and block this payload?`,
    options: [
      "The existing L3/L4 firewall, by tightening its port rules",
      "A VPN concentrator terminating remote-access tunnels",
      "A WAF, which parses the HTTP request and blocks the injection payload",
      "A caching DNS resolver placed in front of the site",
    ],
    answer: 2,
    explanation: "The attack rides inside an allowed HTTPS request on port 443, so an IP/port firewall waves it through — it cannot see the query string. A WAF operates at Layer 7, reading the method, path, query, headers, and body, so it recognizes the SQL-injection pattern and blocks it. A VPN concentrator and a DNS resolver don't inspect application-layer request content at all.",
    hints: ["The port is already allowed — what else is left to inspect?", "Which device reads the actual URL and query string, not just IP and port?"],
    solutionText: "A WAF, which parses the HTTP request and blocks the injection payload",
  },
  {
    id: "n30", world: "w8", title: "Block Path Traversal", xp: 120, kind: "l7", defaultAction: "allow",
    deepDive: `<b>Path (directory) traversal</b> uses <code>../</code> sequences to escape the web root and read files outside it (<code>/etc/passwd</code>, config, keys). In negative-security (blocklist) mode the WAF allows by default and blocks the known-bad signature:
<pre>block when path contains ..</pre>
<p>The real fix is in the app (canonicalize paths, reject <code>..</code>, use safe file APIs); the WAF is a fast compensating control.</p>`,
    examples: [
      `<b>Block traversal:</b> paths containing <code>..</code> (incl. encoded <code>..%2f</code>) are dropped; normal pages pass.`,
      `<b>Target files:</b> attackers aim for <code>../../etc/passwd</code>, app configs, cloud credentials.`,
    ],
    pitfalls: [
      `Encodings bypass naive checks — <code>%2e%2e%2f</code>, <code>..\\</code>, double-encoding — normalize before matching.`,
      `Blocking only <code>../</code> but not its encoded forms leaves gaps.`,
      `WAF rule ≠ fix — also harden the application's file handling.`,
    ],
    why: `Path traversal is a long-standing OWASP issue; writing a WAF rule for it (and knowing encodings evade naive rules) demonstrates practical L7 defense.`,
    keyPoints: [
      "Traversal = ../ to escape the web root and read files.",
      "Block the signature, but normalize encodings first.",
      "Fix the app too (canonicalize, reject .., safe APIs).",
    ],
    references: [
      { title: "OWASP — Path Traversal", url: "https://owasp.org/www-community/attacks/Path_Traversal" },
      { title: "PortSwigger — Directory traversal", url: "https://portswigger.net/web-security/file-path-traversal" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `The WAF simulator is live. Write rules; each HTTP request is evaluated and shown allowed/blocked. Here, WAF runs in <b>negative</b> mode — allow by default, block known-bad.`,
    concept: `L7 rule syntax:
<pre>action when field op value</pre>
<ul><li><b>action</b>: allow / block</li>
<li><b>field</b>: method / path / query / body / token / role / header:Name</li>
<li><b>op</b>: contains / matches / eq / present / missing</li></ul>
Path traversal (<code>../</code>) tries to escape the web root to read files like <code>/etc/passwd</code>.`,
    task: `Block any request whose <code>path</code> contains <code>..</code> (directory traversal). Normal pages must still load.`,
    starter: `# negative model: allow by default, block the bad\n`,
    defaultActionNote: "allow",
    requests: [
      { method: "GET", path: "/index.html", desc: "Normal page", expect: "allow" },
      { method: "GET", path: "/../../etc/passwd", desc: "Path traversal", expect: "block" },
      { method: "GET", path: "/files/..%2f..%2fetc", desc: "Encoded traversal", expect: "block" },
      { method: "GET", path: "/products/item-123", desc: "Normal product", expect: "allow" },
    ],
    hints: ["One rule: block when path contains ..", "Default-allow handles the legit pages."],
    solution: `block when path contains ..`,
    solutionText: `block when path contains ..`,
  },
  {
    id: "n31", world: "w8", title: "Stop SQL Injection", xp: 130, kind: "l7", defaultAction: "allow",
    deepDive: `<b>SQL injection</b> smuggles SQL through user input to read/modify the database or bypass auth. A WAF matches classic signatures in the query/body:
<pre>block when query contains union select
block when query contains or 1=1</pre>
<p>The <b>real</b> fix is <b>parameterized queries</b> (prepared statements) in the app — the WAF is a compensating layer, not the cure.</p>`,
    examples: [
      `<b>Auth bypass:</b> <code>' OR 1=1--</code>; <b>data theft:</b> <code>UNION SELECT password FROM users</code>.`,
      `<b>App fix:</b> <code>cursor.execute("... WHERE id = %s", (id,))</code> — never string-concatenate SQL.`,
    ],
    pitfalls: [
      `Signature WAF rules are evadable (comments, encoding, case) — parameterize in code; don't rely on the WAF alone.`,
      `Over-broad SQLi rules false-positive on legit input containing "select"/"or" — tune carefully.`,
      `Blocklisting keywords is a losing game vs a determined attacker.`,
    ],
    why: `Injection is OWASP #3; "how do you prevent SQLi?" must answer <b>parameterized queries</b> first (WAF second). Knowing the WAF is evadable shows you understand defense-in-depth.`,
    keyPoints: [
      "WAF blocks SQLi signatures (union select, or 1=1).",
      "Real fix = parameterized queries / prepared statements.",
      "Signatures are evadable — WAF is a compensating layer.",
    ],
    references: [
      { title: "OWASP — SQL Injection Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" },
      { title: "OWASP — Injection (Top 10)", url: "https://owasp.org/Top10/A03_2021-Injection/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `SQLi hides in query strings — <code>' OR 1=1--</code> or <code>UNION SELECT</code>. Catch the signatures.`,
    concept: `Match attack patterns in the <code>query</code> field. Use <code>contains</code> for simple substrings (case-insensitive).`,
    task: `Block requests whose <code>query</code> contains <code>union select</code> OR <code>or 1=1</code>. Legitimate searches must pass.`,
    starter: `# block classic SQLi signatures in the query\n`,
    requests: [
      { method: "GET", path: "/search", query: "laptop bag", desc: "Normal search", expect: "allow" },
      { method: "GET", path: "/search", query: "' OR 1=1--", desc: "Auth-bypass SQLi", expect: "block" },
      { method: "GET", path: "/items", query: "id=5 UNION SELECT pass FROM users", desc: "UNION injection", expect: "block" },
      { method: "GET", path: "/search", query: "phone case", desc: "Normal search", expect: "allow" },
    ],
    hints: ["Two block rules, one per signature.", "block when query contains union select  /  block when query contains or 1=1"],
    solution: `block when query contains union select\nblock when query contains or 1=1`,
    solutionText: `block when query contains union select\nblock when query contains or 1=1`,
  },
  {
    id: "n32", world: "w8", title: "Neutralize XSS", xp: 130, kind: "l7", defaultAction: "allow",
    deepDive: `<b>XSS</b> (Cross-Site Scripting) injects attacker JavaScript that runs in victims' browsers — stealing sessions, keylogging, defacing. A WAF blocks injection markers in input:
<pre>block when body contains <script
block when body contains onerror</pre>
<p>The real fixes live in the app: <b>context-aware output encoding</b>, a strong <b>Content-Security-Policy</b>, and framework auto-escaping.</p>`,
    examples: [
      `<b>Stored XSS:</b> <code>&lt;script&gt;steal()&lt;/script&gt;</code> saved in a comment; <b>attribute XSS:</b> <code>onerror=alert(1)</code>.`,
      `<b>App defenses:</b> encode on output, set CSP, use framework escaping (React/Angular auto-escape).`,
    ],
    pitfalls: [
      `WAF signatures miss obfuscated/encoded XSS (HTML entities, event handlers, SVG) — encoding + CSP are the durable fix.`,
      `Blocking <code>&lt;script</code> only is trivial to bypass (many vectors) — don't rely on it alone.`,
      `Reflected/DOM XSS may never hit the server body a WAF inspects.`,
    ],
    why: `XSS is a perennial OWASP risk. "How do you stop XSS?" → output encoding + CSP (WAF as backup) is the answer that shows you know where the real fix lives.`,
    keyPoints: [
      "XSS runs attacker JS in the victim's browser.",
      "Real fix: output encoding + CSP + framework escaping.",
      "WAF signatures help but are evadable (DOM/encoded XSS).",
    ],
    references: [
      { title: "OWASP — XSS Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" },
      { title: "MDN — Content Security Policy (CSP)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `Cross-site scripting arrives in the request body — <code>&lt;script&gt;</code> tags and <code>onerror=</code> handlers.`,
    concept: `Inspect the <code>body</code> for script injection markers. Real comments shouldn't contain them.`,
    task: `Block requests whose <code>body</code> contains <code>&lt;script</code> OR <code>onerror</code>. Normal comments pass.`,
    starter: `# block script injection in the body\n`,
    requests: [
      { method: "POST", path: "/comment", body: "Great article, thanks!", desc: "Normal comment", expect: "allow" },
      { method: "POST", path: "/comment", body: "<script>steal()</script>", desc: "Stored XSS", expect: "block" },
      { method: "POST", path: "/profile", body: "<img src=x onerror=alert(1)>", desc: "XSS via onerror", expect: "block" },
      { method: "POST", path: "/comment", body: "I give it 5 stars", desc: "Normal comment", expect: "allow" },
    ],
    hints: ["block when body contains <script", "block when body contains onerror"],
    solution: `block when body contains <script\nblock when body contains onerror`,
    solutionText: `block when body contains <script\nblock when body contains onerror`,
  },
  {
    id: "n33", world: "w8", title: "Positive vs Negative", xp: 90, kind: "quiz",
    deepDive: `Two WAF models:
<ul>
<li><b>Negative (blocklist):</b> allow by default, block known-bad signatures. Easy to deploy, low false positives — but <b>bypassable</b> by novel/obfuscated payloads.</li>
<li><b>Positive (allowlist):</b> deny by default, permit only known-good input/shapes. Much stronger, but higher effort and more false positives, so it needs tuning (often via learning mode).</li>
</ul>
<p>Mature deployments blend both and run in "detect/log" before "block".</p>`,
    examples: [
      `<b>Negative:</b> OWASP Core Rule Set signatures catching common attacks.`,
      `<b>Positive:</b> a schema that only accepts <code>id</code> as digits and <code>email</code> as an email — anything else blocked.`,
    ],
    pitfalls: [
      `Pure blocklist lulls you into false confidence — determined attackers evade signatures.`,
      `Pure allowlist, rolled out in block mode without tuning, breaks legitimate traffic.`,
      `Skipping a detect-only/learning phase leads to painful false-positive outages.`,
    ],
    why: `Positive vs negative security model is a classic WAF/design question (same idea as default-deny firewalls and input allowlisting). Knowing the trade-offs and "detect before block" is the mature take.`,
    keyPoints: [
      "Negative = blocklist (easy, bypassable); Positive = allowlist (strong, higher effort).",
      "Blend both; favor allowlisting for critical inputs.",
      "Run detect/learning mode before enabling block.",
    ],
    references: [
      { title: "OWASP — Positive security model", url: "https://owasp.org/www-community/Positive_security_model" },
      { title: "OWASP ModSecurity Core Rule Set", url: "https://coreruleset.org/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `How a WAF decides is a design choice with real trade-offs.`,
    concept: `<b>Negative model</b> (blocklist): allow by default, block known-bad signatures — easy to deploy but can be bypassed by novel/obfuscated payloads. <b>Positive model</b> (allowlist): deny by default, permit only known-good input — far stronger but higher effort and more false positives.`,
    task: `Your WAF ships with a blocklist of known SQLi signatures. A pentester still lands a working injection by base64-ing and case-mangling the payload so it matches no signature. Which model is this WAF using, and what does the bypass expose?`,
    options: [
      "Positive (allowlist) model; it blocks all legitimate traffic by default",
      "Negative (blocklist) model; novel or obfuscated payloads can evade the signatures",
      "Positive (allowlist) model; it requires client certificates to function",
      "Negative (blocklist) model; it cannot read HTTP content at all",
    ],
    answer: 1,
    explanation: "Blocking only known-bad signatures is a negative (blocklist) model: it allows by default and relies on recognizing attacks it has already catalogued. That is exactly why an obfuscated or novel payload slips through — it matches no stored signature. A positive (allowlist) model would instead permit only known-good input, and the other options misstate the weakness: a WAF does read HTTP and does not need client certs.",
    hints: ["Does the WAF allow by default and block known-bad, or deny by default?", "If the attacker only has to look different from every stored signature, where's the gap?"],
    solutionText: "Negative (blocklist) model; novel or obfuscated payloads can evade the signatures",
  },

  {
    id: "cap8", world: "w8", title: "Capstone: Harden the Web Edge", xp: 190, kind: "l7", defaultAction: "allow",
    story: `🏆 One WAF ruleset to stop the big three at the edge: path traversal, SQL injection, and reflected XSS — while real traffic flows.`,
    deepDive: `Negative-model WAF: allow by default, block the known-bad signatures. Path traversal shows <code>..</code> in the path; SQLi smuggles a <code>'</code> into the query; reflected XSS carries <code>&lt;script&gt;</code>.`,
    why: `"Write WAF rules to block the OWASP big three" is a core AppSec exercise — and knowing it's a compensating control, not a code fix, shows maturity.`,
    keyPoints: ["Block path contains .. (traversal).", "Block query contains ' (SQLi) and <script (XSS).", "WAF complements secure code; normalize encodings in practice."],
    references: [
      { title: "OWASP — Web Application Firewall", url: "https://owasp.org/www-community/Web_Application_Firewall" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    concept: `L7 syntax: <code>action when field op value</code>. Block the traversal, SQLi and XSS signatures; default-allow the rest.`,
    task: `Write rules so every request below gets its expected verdict.`,
    starter: `# negative model: allow by default, block known-bad\n`,
    requests: [
      { method: "GET", path: "/index.html", query: "", desc: "Normal page", expect: "allow" },
      { method: "GET", path: "/../../etc/passwd", query: "", desc: "Path traversal", expect: "block" },
      { method: "GET", path: "/products", query: "id=1' OR '1'='1", desc: "SQL injection", expect: "block" },
      { method: "GET", path: "/search", query: "q=<script>alert(1)</script>", desc: "Reflected XSS", expect: "block" },
      { method: "GET", path: "/products/item-5", query: "id=5", desc: "Normal query", expect: "allow" },
    ],
    hints: [],
    solution: `block when path contains ..\nblock when query contains '\nblock when query contains <script`,
    solutionText: `block when path contains ..\nblock when query contains '\nblock when query contains <script`,
  },

  /* ================= W9: API SECURITY ================= */
  {
    id: "n34", world: "w9", title: "BOLA — API #1", xp: 100, kind: "quiz",
    deepDive: `<b>BOLA</b> (Broken Object Level Authorization) is the <b>#1</b> API risk. The API authenticates you but doesn't verify you're allowed <i>this specific object</i>, so changing an ID in the URL leaks someone else's data.
<pre>GET /api/orders/123   (yours)   -> OK
GET /api/orders/124   (not yours) -> should be DENIED, but isn't</pre>
<p>Fix: enforce per-object ownership/authorization on the server for every access.</p>`,
    examples: [
      `<b>IDOR/BOLA:</b> incrementing an order/account/document id returns another user's record.`,
      `<b>Fix:</b> <code>if resource.owner != current_user: 403</code> on every object fetch/update/delete.`,
    ],
    pitfalls: [
      `Using UUIDs instead of sequential IDs is <b>not</b> a fix — it's obscurity; still authorize server-side.`,
      `Checking the list endpoint but not detail/update/delete leaves holes.`,
      `Trusting a client-supplied "tenant_id" without verifying it belongs to the caller.`,
    ],
    why: `BOLA tops the OWASP API Top 10 and causes a huge share of real breaches. "Authenticated but not authorized per object" is the exact definition interviewers want.`,
    keyPoints: [
      "BOLA = missing per-object authorization (authn without authz).",
      "Enforce ownership checks server-side on every object op.",
      "Random IDs ≠ access control.",
    ],
    references: [
      { title: "OWASP API1 — Broken Object Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" },
      { title: "OWASP — Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
      { title: "PortSwigger — API testing", url: "https://portswigger.net/web-security/api-testing" },
    ],
    story: `🔑 The #1 API risk isn't exotic — it's missing authorization checks on objects.`,
    concept: `<b>BOLA</b> (Broken Object Level Authorization) = the API authenticates you but doesn't verify you own the object you requested, so changing an ID (<code>/orders/123</code> → <code>/orders/124</code>) leaks someone else's data.`,
    task: `Logged in as a normal user, you change the URL from <code>/api/orders/123</code> (your order) to <code>/api/orders/124</code> and the API happily returns someone else's order. The endpoint required a valid login but never checked who owns order 124. Which OWASP API risk is this?`,
    options: [
      "Broken Authentication — the session token was forged or missing",
      "Injection — untrusted input altered the backend database query",
      "Broken Object Level Authorization (BOLA) — authenticated but no per-object ownership check",
      "Security Misconfiguration — a debug endpoint was left enabled in production",
    ],
    answer: 2,
    explanation: "The caller is properly authenticated (a valid login was required), but the server never verifies that this user owns order 124 — that missing per-object authorization check is BOLA, the top OWASP API risk. It isn't broken authentication (the token is valid), injection (no crafted input changed a query), or a misconfiguration (the endpoint works as coded, just without an ownership check).",
    hints: ["The login worked — so the gap is about permission, not identity.", "What check is missing on the specific object being requested?"],
    solutionText: "Broken Object Level Authorization (BOLA) — authenticated but no per-object ownership check",
  },
  {
    id: "n35", world: "w9", title: "Require Authentication", xp: 120, kind: "l7", defaultAction: "block",
    deepDive: `An API gateway in <b>positive</b> mode is deny-by-default — you explicitly allow only authenticated, authorized calls. First gate: no valid token, no entry.
<pre>allow when token present   # everything else -> default block</pre>
<p>"Broken authentication" (OWASP API #2) includes missing auth, weak tokens, and endpoints that forgot to check — the gateway enforces a consistent baseline across every route.</p>`,
    examples: [
      `<b>Require a token:</b> requests without a bearer token are blocked at the edge.`,
      `<b>Centralize:</b> the gateway validates the token once so each microservice doesn't reinvent auth.`,
    ],
    pitfalls: [
      `"Present" isn't "valid" — the gateway/service must also verify the token's signature/exp/aud (see JWT lesson).`,
      `Unauthenticated health/metrics endpoints are fine, but must not leak sensitive data.`,
      `Relying only on the gateway while a service is also directly reachable bypasses auth — lock down east-west too.`,
    ],
    why: `Deny-by-default auth at the gateway is the baseline for API security. "How do you enforce auth consistently across many APIs?" → a gateway that rejects unauthenticated requests.`,
    keyPoints: [
      "Positive model: deny by default, allow authenticated calls.",
      "Validate tokens (not just presence) centrally at the gateway.",
      "Prevent direct service access that bypasses the gateway.",
    ],
    references: [
      { title: "OWASP API2 — Broken Authentication", url: "https://owasp.org/API-Security/editions/2023/en/0xa2-broken-authentication/" },
      { title: "OWASP — API Security Top 10", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
      { title: "PortSwigger — API testing", url: "https://portswigger.net/web-security/api-testing" },
    ],
    story: `This is an API gateway in <b>positive</b> mode — <b>deny by default</b>, allow only what you authorize. First: no token, no entry.`,
    concept: `Default action is <b>block</b>. You must explicitly allow legitimate traffic. The <code>token</code> field holds the bearer token (empty/absent = unauthenticated).`,
    task: `Allow requests only when a <code>token</code> is <code>present</code>. Unauthenticated calls must be blocked.`,
    starter: `# deny by default; allow authenticated calls\n`,
    requests: [
      { method: "GET", path: "/api/orders", token: "jwt-abc", desc: "Authenticated", expect: "allow" },
      { method: "GET", path: "/api/orders", token: "", desc: "Empty token", expect: "block" },
      { method: "GET", path: "/api/orders", desc: "No auth header", expect: "block" },
    ],
    hints: ["One rule: allow when token present", "Default-block stops the rest."],
    solution: `allow when token present`,
    solutionText: `allow when token present`,
  },
  {
    id: "n36", world: "w9", title: "Role-Based Access", xp: 160, kind: "l7", defaultAction: "block",
    deepDive: `<b>RBAC</b> grants access by role. Authentication (valid token) is not enough — admin routes need an admin role, users get their own data, and the unauthenticated get nothing. Build it up with ordered rules on a deny-by-default base:
<pre>block when token missing           # 1) reject unauthenticated
allow when role eq admin           # 2) admins
allow when path contains /api/profile  # 3) any authed user's profile</pre>`,
    examples: [
      `<b>RBAC outcomes:</b> admin→admin API allowed; user→admin API blocked; user→profile allowed; unauth→blocked.`,
      `<b>Function-level authz:</b> this is OWASP API #5 — enforce role checks on privileged functions.`,
    ],
    pitfalls: [
      `Order matters: reject unauthenticated first, then grant — a broad allow above the reject lets anons through.`,
      `Roles are coarse; combine with object-level checks (BOLA) for "this admin, this tenant".`,
      `Hidden admin endpoints without server-side role checks (security by obscurity) still get found.`,
    ],
    why: `Broken Function Level Authorization (OWASP API #5) is common. Showing ordered, deny-by-default RBAC that distinguishes authn from authz is the strong answer.`,
    keyPoints: [
      "RBAC = access by role, on top of authentication.",
      "Order rules: reject unauth, then grant by role.",
      "Combine role (function-level) with object-level checks.",
    ],
    references: [
      { title: "OWASP API5 — Broken Function Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa5-broken-function-level-authorization/" },
      { title: "NIST — RBAC", url: "https://csrc.nist.gov/projects/role-based-access-control" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
      { title: "PortSwigger — API testing", url: "https://portswigger.net/web-security/api-testing" },
    ],
    story: `Authentication isn't authorization. Admin APIs need an admin role; users get their own profile; nobody unauthenticated gets in. Order your rules carefully.`,
    concept: `Still deny-by-default. Build it up: reject unauthenticated first, then grant admins, then allow the user profile path. First match wins.`,
    task: `Allow: admins to <code>/api/admin/*</code> and anyone authenticated to <code>/api/profile</code>. Block non-admins from admin APIs and all unauthenticated calls.`,
    starter: `# deny by default\n# 1) reject if no token\n# 2) admins allowed\n# 3) profile allowed for authenticated users\n`,
    requests: [
      { method: "GET", path: "/api/admin/users", role: "admin", token: "jwt-admin", desc: "Admin → admin API", expect: "allow" },
      { method: "GET", path: "/api/admin/users", role: "user", token: "jwt-user", desc: "User → admin API", expect: "block" },
      { method: "GET", path: "/api/profile", role: "user", token: "jwt-user", desc: "User → own profile", expect: "allow" },
      { method: "GET", path: "/api/profile", role: "", token: "", desc: "Unauthenticated", expect: "block" },
    ],
    hints: [
      "First: block when token missing",
      "Then: allow when role eq admin",
      "Then: allow when path contains /api/profile",
    ],
    solution: `block when token missing\nallow when role eq admin\nallow when path contains /api/profile`,
    solutionText: `block when token missing\nallow when role eq admin\nallow when path contains /api/profile`,
  },
  {
    id: "n37", world: "w9", title: "JWTs: Decode ≠ Verify", xp: 110, kind: "quiz",
    deepDive: `A JWT's payload is just base64 — readable and <b>forgeable</b> by anyone. Trusting a decoded token is a critical bug. You must <b>verify</b>: the <b>signature</b> (with the issuer's key), <b>exp</b> (not expired), <b>aud</b> (for your API), and <b>iss</b> (trusted issuer).
<pre>decode  -> you can read the claims (anyone can)
verify  -> you know the claims are genuine (needs the key)</pre>`,
    examples: [
      `<b>Forgery:</b> an attacker edits <code>"role":"user"</code> to <code>"admin"</code>; only signature verification catches it.`,
      `<b>alg:none attack:</b> a token claiming "no algorithm" must be rejected — pin the expected algorithm.`,
    ],
    pitfalls: [
      `Using a JWT library's "decode" instead of "verify" — a classic, severe broken-auth bug.`,
      `Accepting <code>alg:none</code> or algorithm confusion (RS256↔HS256) lets attackers forge tokens.`,
      `Skipping exp/aud lets stolen or cross-service tokens work.`,
    ],
    why: `JWT decode-vs-verify (and alg:none) is a favorite API-security question and a real-world vuln. The crisp answer: verify signature + exp + aud + iss, pin the algorithm.`,
    keyPoints: [
      "Decoding reads claims; verifying proves they're genuine.",
      "Check signature + exp + aud + iss; pin the algorithm.",
      "Never trust an unverified token.",
    ],
    references: [
      { title: "Auth0 — JWT best practices", url: "https://auth0.com/docs/secure/tokens/json-web-tokens/json-web-token-best-practices" },
      { title: "RFC 8725 — JWT Best Current Practices", url: "https://datatracker.ietf.org/doc/html/rfc8725" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
      { title: "PortSwigger — API testing", url: "https://portswigger.net/web-security/api-testing" },
    ],
    story: `A very common, very dangerous API mistake.`,
    concept: `A JWT's payload is just base64 — anyone can read AND forge it. You must cryptographically <b>verify the signature</b> with the issuer's key, and check <b>exp</b> (expiry), <b>aud</b> (audience), and <b>iss</b> (issuer). Trusting a decoded-but-unverified token lets attackers mint their own.`,
    task: `A client sends a JWT. Your API base64-decodes the payload, reads <code>"role":"admin"</code>, and grants admin access. An attacker simply edited that claim in their own token and re-encoded it. Why did the attack succeed?`,
    options: [
      "The attacker must have first stolen the server's private signing key",
      "The API decoded the token but never verified its signature, so a tampered payload is accepted",
      "base64 is encryption, so the payload could not have been read or changed",
      "The token's <code>exp</code> claim simply had not expired yet",
    ],
    answer: 1,
    explanation: "base64 is encoding, not encryption, so anyone can read and rewrite a JWT's claims. Decoding reveals the claims but proves nothing; only verifying the signature with the issuer's key (plus exp/aud/iss) detects tampering. Because the API skipped verification, the edited \"role\":\"admin\" is trusted — no stolen key is needed, and expiry is irrelevant to a forged claim.",
    hints: ["What's the difference between reading a claim and proving it's genuine?", "Did the server ever check the signature with the issuer's key?"],
    solutionText: "The API decoded the token but never verified its signature, so a tampered payload is accepted",
  },
  {
    id: "n38", world: "w9", title: "Throttle the Abuse", xp: 90, kind: "quiz",
    deepDive: `<b>Rate limiting / throttling</b> caps how many requests a client (per API key, user, or IP) can make in a window. It blunts brute force, credential stuffing, scraping, and resource-exhaustion abuse — and protects backends from overload.
<pre>429 Too Many Requests + Retry-After   # the server's "slow down"</pre>`,
    examples: [
      `<b>Login protection:</b> 5 attempts/min/account stops password brute force.`,
      `<b>Algorithms:</b> token bucket / leaky bucket / sliding window implement the limit.`,
    ],
    pitfalls: [
      `Rate-limiting by IP alone is weak (NAT shares IPs; botnets rotate them) — key on user/API key where possible.`,
      `No limit on expensive endpoints (search, export) invites resource-exhaustion DoS (OWASP API #4).`,
      `Returning different errors for valid vs invalid users leaks account existence under brute force.`,
    ],
    why: `Unrestricted resource consumption is OWASP API #4. "How do you stop brute force/scraping?" → per-client rate limiting is the direct, expected answer.`,
    keyPoints: [
      "Throttle per client (key/user/IP) to stop brute force/scraping/DoS.",
      "429 + Retry-After signals clients to back off.",
      "IP-only limiting is weak; limit expensive endpoints too.",
    ],
    references: [
      { title: "OWASP API4 — Unrestricted Resource Consumption", url: "https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/" },
      { title: "Cloudflare — What is rate limiting?", url: "https://www.cloudflare.com/learning/bots/what-is-rate-limiting/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
      { title: "PortSwigger — API testing", url: "https://portswigger.net/web-security/api-testing" },
    ],
    story: `APIs get hammered — credential stuffing, scraping, brute force.`,
    concept: `<b>Rate limiting / throttling</b> (per API key, user, or IP) caps request volume, blunting brute-force, credential stuffing, and scraping, and protecting backends from overload.`,
    task: `An attacker is running thousands of login attempts per minute against one account and scraping your product catalog endpoint in bulk. Which control most directly blunts both the brute force and the scraping?`,
    options: [
      "Lengthening the JWT expiry so tokens are reissued less often",
      "Enforcing HTTPS/TLS on every endpoint",
      "Per-client rate limiting / throttling (by API key, user, or IP) with 429 responses",
      "Returning more detailed login error messages to help users",
    ],
    answer: 2,
    explanation: "Both brute force and scraping are high-volume abuse, so capping how many requests a single client (API key, user, or IP) may make in a window — and replying 429 — throttles them directly. Longer JWT expiry and TLS don't limit request volume, and more detailed error messages actually help an attacker enumerate accounts.",
    hints: ["Both attacks share one trait: very high request volume from a client.", "Which control caps how many calls a client can make in a window?"],
    solutionText: "Per-client rate limiting / throttling (by API key, user, or IP) with 429 responses",
  },

  {
    id: "cap9", world: "w9", title: "Capstone: API Gatekeeper", xp: 190, kind: "l7", defaultAction: "allow",
    story: `🏆 Build the API gateway policy: no token, no entry; the <code>/admin</code> area is admins-only; everything else flows.`,
    deepDive: `Order matters (first match wins): block missing tokens first, then let admins through, then block the admin path for everyone else, and default-allow ordinary authenticated calls.`,
    why: `AuthN then AuthZ, enforced at the edge, is the OWASP API Top-10 heart — and rule ordering is exactly what trips people up.`,
    keyPoints: ["Block when token missing (authentication).", "Allow role eq admin before blocking the /admin path (authorization).", "First-match ordering is load-bearing."],
    references: [
      { title: "OWASP — API Security Top 10", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
      { title: "PortSwigger — API testing", url: "https://portswigger.net/web-security/api-testing" },
    ],
    concept: `Rules evaluate top-down, first match wins; unmatched requests hit the default (allow).`,
    task: `Write rules so every request below gets its expected verdict.`,
    starter: `# authN then authZ — order matters (first match wins)\n`,
    requests: [
      { method: "GET", path: "/api/orders", role: "user", token: "t", desc: "Authed user reads orders", expect: "allow" },
      { method: "GET", path: "/api/orders", role: "user", token: "", desc: "Request with no token", expect: "block" },
      { method: "GET", path: "/api/admin/users", role: "user", token: "t", desc: "User hits admin route", expect: "block" },
      { method: "GET", path: "/api/admin/users", role: "admin", token: "t", desc: "Admin hits admin route", expect: "allow" },
    ],
    hints: [],
    solution: `block when token missing\nallow when role eq admin\nblock when path contains /admin`,
    solutionText: `block when token missing\nallow when role eq admin\nblock when path contains /admin`,
  },

  /* ================= W10: CI/CD & SUPPLY CHAIN ================= */
  {
    id: "n39", world: "w10", title: "Secrets in Pipelines", xp: 100, kind: "quiz",
    deepDive: `CI/CD systems hold the keys to prod, so pipeline secrets are prime targets. Deliver them safely: from a <b>secrets manager</b> or the CI's <b>masked secret store</b>, injected at runtime and scoped/short-lived. Best of all: <b>OIDC federation</b> so the pipeline gets short-lived cloud credentials with no stored secret at all.
<p>Never commit secrets to the repo/YAML, and never print them to build logs.</p>`,
    examples: [
      `<b>Good:</b> GitHub Actions OIDC → assume an AWS role for 15 minutes; no long-lived key stored.`,
      `<b>Good:</b> masked CI secret injected as an env var only for the job that needs it.`,
    ],
    pitfalls: [
      `Hardcoding in pipeline YAML (it's in the repo and history forever).`,
      `Echoing secrets to logs — CI masking helps but <code>set -x</code>/debug can still leak them.`,
      `Long-lived cloud keys shared across all jobs = huge blast radius; prefer OIDC/short-lived.`,
    ],
    why: `"How should a pipeline get a prod credential?" is a standard DevSecOps question. Secrets manager / masked store / OIDC (never hardcode or log) is the answer.`,
    keyPoints: [
      "Inject from a secrets manager / masked store at runtime.",
      "Prefer OIDC federation (short-lived, no stored secret).",
      "Never commit to repo/YAML or print to logs.",
    ],
    references: [
      { title: "GitHub — OIDC in Actions", url: "https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/about-security-hardening-with-openid-connect" },
      { title: "OWASP — CI/CD Security Top 10", url: "https://owasp.org/www-project-top-10-ci-cd-security-risks/" },
      { title: "SLSA — supply-chain integrity framework", url: "https://slsa.dev/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `⚙️ A leaked pipeline credential is a breach waiting to happen.`,
    concept: `Pipeline secrets belong in a <b>secrets manager</b> or the CI's masked secret store, injected at runtime and scoped/short-lived (ideally OIDC federation for cloud). Never commit them to the repo, YAML, or build logs.`,
    task: `A build job needs a production API key to run database migrations. A teammate lists four ways to hand the job the key. Which is the safe choice?`,
    options: [
      "Commit it to the pipeline YAML so the job can read it directly",
      "Store it in a plaintext file committed to the repo root",
      "Pull it from a secrets manager / masked CI secret, injected only into that job at runtime",
      "echo the key at the start of the job so it shows in the build log for debugging",
    ],
    answer: 2,
    explanation: "A production secret should come from a secrets manager or the CI's masked secret store, injected at runtime and scoped to only the job that needs it (ideally via OIDC so nothing long-lived is stored at all). Committing it to YAML or a repo file bakes it into git history forever, and echoing it to logs leaks it to anyone who can read the build output.",
    hints: ["Anything committed to the repo lives in its history forever.", "The secret should exist only at runtime, for only the job that needs it."],
    solutionText: "Pull it from a secrets manager / masked CI secret, injected only into that job at runtime",
  },
  {
    id: "n40", world: "w10", title: "SAST vs DAST vs SCA", xp: 100, kind: "quiz",
    deepDive: `Three complementary scanners catch different bugs:
<ul>
<li><b>SAST</b> — static analysis of <i>your source</i> for insecure code (early, but false positives).</li>
<li><b>DAST</b> — dynamic testing of the <i>running app</i> from outside (finds real exploitable issues, later in the cycle).</li>
<li><b>SCA</b> — scans <i>third-party dependencies</i> for known CVEs (e.g., Log4Shell).</li>
</ul>
<p>Add <b>IaC</b> scanning and secret scanning for full "shift-left" coverage.</p>`,
    examples: [
      `<b>SCA catches the library bug:</b> a vulnerable <code>log4j</code>/<code>openssl</code> version in your dependency tree.`,
      `<b>SAST</b> flags a SQL concatenation in your code; <b>DAST</b> confirms it's exploitable live.`,
    ],
    pitfalls: [
      `Relying on one tool — they cover different layers (your code vs running app vs dependencies).`,
      `SAST false-positive fatigue leads teams to ignore it — tune and triage.`,
      `DAST needs a deployed/staged target and good coverage of routes.`,
    ],
    why: `"Which tool finds vulnerable dependencies?" (SCA) and "SAST vs DAST?" are staple DevSecOps questions. Knowing each layer and that they're complementary is the answer.`,
    keyPoints: [
      "SAST = your source code; DAST = running app; SCA = dependencies/CVEs.",
      "Add IaC + secret scanning for full coverage.",
      "They're complementary — use all, and triage findings.",
    ],
    references: [
      { title: "OWASP — Source Code Analysis (SAST)", url: "https://owasp.org/www-community/Source_Code_Analysis_Tools" },
      { title: "OWASP — Vulnerability scanning (DAST)", url: "https://owasp.org/www-community/Vulnerability_Scanning_Tools" },
      { title: "SLSA — supply-chain integrity framework", url: "https://slsa.dev/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Different scanners catch different bugs. Know which is which.`,
    concept: `<b>SAST</b> = static analysis of your source for insecure code. <b>DAST</b> = dynamic testing of the running app from outside. <b>SCA</b> = scanning third-party dependencies for known CVEs.`,
    task: `A new CVE drops for a popular logging library, and you need to know fast whether any of your services ship a vulnerable version of it anywhere in their dependency tree. Which scanner answers that directly?`,
    options: [
      "SAST — static analysis of your own source code",
      "DAST — black-box testing of the running app from outside",
      "SCA (Software Composition Analysis) — inventories third-party dependencies and flags known CVEs",
      "A code linter enforcing style rules",
    ],
    answer: 2,
    explanation: "SCA builds an inventory of your third-party and transitive dependencies and matches them against known-CVE databases, so it tells you immediately which services pull the vulnerable library version. SAST analyzes code you wrote (not the libraries), DAST probes the running app's behavior without knowing its dependency versions, and a linter only checks style.",
    hints: ["The vulnerable code is in a library you imported, not code you wrote.", "Which tool inventories your dependency tree and matches it to CVEs?"],
    solutionText: "SCA (Software Composition Analysis) — inventories third-party dependencies and flags known CVEs",
  },
  {
    id: "n41", world: "w10", title: "Harden the Supply Chain", xp: 110, kind: "quiz",
    deepDive: `Software supply-chain attacks (SolarWinds, dependency typosquats, compromised build systems) hit you via what you <i>trust</i>. Defenses:
<ul>
<li><b>Pin</b> exact versions + commit a <b>lockfile with integrity hashes</b>.</li>
<li><b>Verify signatures/provenance</b> of dependencies and base images.</li>
<li>Generate an <b>SBOM</b> and monitor it; restrict who can publish.</li>
</ul>`,
    examples: [
      `<b>Pin + verify:</b> a lockfile hash mismatch blocks a tampered/typosquatted package.`,
      `<b>Provenance:</b> SLSA attestations + Sigstore signatures prove where an artifact came from.`,
    ],
    pitfalls: [
      `Floating <code>latest</code>/<code>*</code> versions make builds non-reproducible and auto-pull compromised updates.`,
      `Trusting a dependency's dependencies (transitive) blindly — SBOM + SCA cover the whole tree.`,
      `Downloading over plain HTTP / unverified mirrors.`,
    ],
    why: `Supply-chain security is front-and-center. "How do you defend against a compromised dependency?" → pin + lockfile hashes + signature/provenance verification + SBOM.`,
    keyPoints: [
      "Pin versions; lockfile with integrity hashes.",
      "Verify signatures/provenance (SLSA, Sigstore); generate SBOM.",
      "Avoid floating versions and unverified sources.",
    ],
    references: [
      { title: "SLSA — Supply-chain levels", url: "https://slsa.dev/" },
      { title: "CISA — Software supply chain security", url: "https://www.cisa.gov/resources-tools/resources/securing-software-supply-chain-series" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `SolarWinds and typosquats made supply-chain defense mandatory.`,
    concept: `Defenses: <b>pin</b> exact versions and commit a <b>lockfile with integrity hashes</b>, verify <b>signatures/provenance</b> of dependencies and base images, and limit who can publish. This resists tampered or typosquatted packages.`,
    task: `An attacker publishes <code>reqwests</code>, a typosquat of the real <code>requests</code> package, and also pushes a tampered update to a dependency you already use. Which practice best prevents your build from silently pulling either one?`,
    options: [
      "Always install the latest floating version (<code>*</code>) so you get updates automatically",
      "Fetch packages over plain HTTP from any available mirror",
      "Pin exact versions in a lockfile and verify integrity hashes / signatures on install",
      "Turn off dependency scanning so builds finish faster",
    ],
    answer: 2,
    explanation: "Pinning exact versions with a lockfile that records integrity hashes means a tampered or substituted package fails the hash/signature check, and a typosquat can't sneak in through a floating range. Floating 'latest' auto-pulls whatever was just published (including a compromised update), disabling scanning removes your warning system, and plain HTTP lets anyone tamper in transit.",
    hints: ["Floating 'latest' auto-pulls whatever was published most recently.", "What makes a build reject a package whose contents don't match what you approved?"],
    solutionText: "Pin exact versions in a lockfile and verify integrity hashes / signatures on install",
  },
  {
    id: "n42", world: "w10", title: "Pipeline Blast Radius", xp: 110, kind: "quiz",
    deepDive: `The CI/CD system can push to prod, so it's a high-value target. Minimize blast radius:
<ul>
<li><b>Least-privilege, short-lived</b> (OIDC) credentials per job — no standing admin.</li>
<li><b>Protected branches</b> + required reviews; no direct pushes to main.</li>
<li>Don't run <b>untrusted PR code</b> with access to secrets.</li>
<li>Pin/verify third-party <b>Actions/plugins</b> (they run in your pipeline).</li>
</ul>`,
    examples: [
      `<b>Worst case:</b> long-lived cloud admin keys as plaintext env vars in every job — one compromised job owns everything.`,
      `<b>Good:</b> scoped OIDC role per pipeline + protected branches + pinned actions.`,
    ],
    pitfalls: [
      `Running fork PRs with secrets exposed lets attackers exfiltrate them via a malicious workflow.`,
      `Unpinned third-party actions (<code>@main</code>) can change under you (supply-chain in the pipeline).`,
      `Over-privileged CI service accounts that never get reviewed.`,
    ],
    why: `"What's the riskiest CI/CD practice?" and "how do you secure a pipeline?" are common. Least-privilege/OIDC + protected branches + no-untrusted-code-with-secrets is the model answer.`,
    keyPoints: [
      "Least-privilege, short-lived (OIDC) creds per job.",
      "Protected branches + reviews; don't run untrusted PR code with secrets.",
      "Pin/verify third-party actions/plugins.",
    ],
    references: [
      { title: "OWASP — CI/CD Security Top 10", url: "https://owasp.org/www-project-top-10-ci-cd-security-risks/" },
      { title: "GitHub — Security hardening for Actions", url: "https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions" },
      { title: "SLSA — supply-chain integrity framework", url: "https://slsa.dev/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `The CI/CD system itself is a high-value target — it can push to prod.`,
    concept: `Harden pipelines: least-privilege, short-lived (OIDC) credentials; protected branches + required reviews; don't run untrusted PR code with secrets; never expose long-lived admin keys to every job.`,
    task: `You're reviewing a pipeline and spot four practices. If one CI job were hijacked by a malicious pull request, which of these would hand the attacker the most power?`,
    options: [
      "Short-lived OIDC credentials scoped to each job",
      "Requiring code review before merging to protected branches",
      "Long-lived cloud admin keys stored as plaintext env vars available to every job",
      "Signing build artifacts before publishing",
    ],
    answer: 2,
    explanation: "Long-lived admin keys exposed to every job mean a single hijacked job can read them and gain standing, full-power cloud access that never expires — the maximum blast radius. Short-lived scoped OIDC credentials, required reviews, and artifact signing all shrink or contain damage rather than amplify it.",
    hints: ["Which option maximizes damage if just one job is compromised?", "Long-lived + admin + reachable from every job is the dangerous combination."],
    solutionText: "Long-lived cloud admin keys stored as plaintext env vars available to every job",
  },
  {
    id: "n43", world: "w10", title: "Sign & Prove It", xp: 110, kind: "quiz",
    deepDive: `Consumers need to trust that an artifact really came from your pipeline, untampered. Two mechanisms:
<ul>
<li><b>Artifact signing</b> (e.g., Sigstore/cosign) — cryptographically sign builds/images so tampering is detectable.</li>
<li><b>Provenance</b> (SLSA attestations) — a signed record of <i>what</i> was built, <i>from which source</i>, <i>by which pipeline</i>.</li>
</ul>
<p>Verifiers (admission controllers, deploy gates) then <b>require</b> a valid signature + provenance before running an image.</p>`,
    examples: [
      `<b>Verify at deploy:</b> a Kubernetes admission policy rejects unsigned images.`,
      `<b>Provenance:</b> prove image X was built from commit Y by pipeline Z — detect a swapped artifact.`,
    ],
    pitfalls: [
      `Signing without <b>verifying</b> at consumption is pointless — enforce the check at deploy.`,
      `Protecting the signing key is critical — a stolen key lets attackers sign malicious artifacts.`,
      `Provenance only helps if the build system itself is trustworthy (hardened CI).`,
    ],
    why: `Artifact signing + SLSA provenance are the cutting edge of supply-chain integrity (post-SolarWinds). Explaining sign + verify + provenance shows current knowledge.`,
    keyPoints: [
      "Sign artifacts (Sigstore) + generate SLSA provenance.",
      "Verify signature/provenance at deploy (admission gate).",
      "Protect signing keys; harden the build system.",
    ],
    references: [
      { title: "Sigstore — Signing & verification", url: "https://www.sigstore.dev/" },
      { title: "SLSA — Provenance", url: "https://slsa.dev/spec/v1.0/provenance" },
      { title: "SLSA — supply-chain integrity framework", url: "https://slsa.dev/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Consumers need to trust that an artifact really came from your pipeline, untampered.`,
    concept: `<b>Artifact signing</b> (e.g., Sigstore/cosign) plus <b>provenance</b> (SLSA attestations) let consumers cryptographically verify <i>what</i> was built, <i>from which source</i>, and <i>by which pipeline</i> — detecting tampering after the build.`,
    task: `A deploy gate wants to guarantee that the image it's about to run was really built by your pipeline from your source and wasn't swapped for a tampered one. Adding artifact signing plus SLSA provenance primarily gives consumers:`,
    options: [
      "Faster image downloads from the registry",
      "Smaller container images",
      "Verifiable integrity and authenticity of the build — proof of origin and that it is untampered",
      "Automatic rollback when a deploy fails",
    ],
    answer: 2,
    explanation: "Signing lets a verifier detect any tampering, and SLSA provenance is a signed record of what was built, from which source, by which pipeline. Together they let the deploy gate cryptographically confirm origin and integrity before running the image. The other options are performance or operational features that say nothing about whether the artifact is genuine.",
    hints: ["The gate cares about trust and origin, not speed or size.", "Who built it, from what source, and was it altered afterward?"],
    solutionText: "Verifiable integrity and authenticity of the build — proof of origin and that it is untampered",
  },

  {
    id: "cap10", world: "w10", title: "Capstone: Secure the Pipeline", xp: 190, kind: "quiz",
    story: `🏆 A leaky CI/CD pipeline lands on your review. Pick the change that cuts the most risk.`,
    deepDive: `The pipeline's worst sins: long-lived cloud <b>admin</b> keys as plaintext env vars in every job, unpinned <code>:latest</code> images, and no scanning. The high-impact fix bundles supply-chain hygiene: pin dependencies with a lockfile + integrity hashes, swap long-lived keys for short-lived scoped credentials (OIDC), pin image digests, and add SCA + secret scanning.`,
    why: `Pipelines are prime supply-chain targets. Knowing the bundle of controls — ephemeral least-privilege creds, pinned/verified dependencies, scanning — is the expected senior answer.`,
    keyPoints: ["Replace long-lived admin keys with short-lived scoped creds (OIDC).", "Pin dependencies (lockfile + hashes) and image digests.", "Add SCA + secret scanning to the pipeline."],
    references: [
      { title: "SLSA — Supply-chain levels", url: "https://slsa.dev/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    concept: `Choose the single change that most reduces the pipeline's risk.`,
    task: `A build pipeline stores cloud admin keys as plaintext env vars in every job, pulls <code>:latest</code> base images, and runs no scans. Which change reduces risk the most?`,
    options: [
      "Add more unit tests to the build",
      "Pin dependencies (lockfile + hashes), use short-lived scoped OIDC credentials instead of long-lived admin keys, pin image digests, and add SCA + secret scanning",
      "Move the pipeline to a faster runner",
      "Email the team whenever a build fails",
    ],
    answer: 1,
    explanation: "The real risks are over-privileged long-lived credentials, unverified/mutable dependencies and images, and no scanning. Short-lived scoped OIDC creds shrink the blast radius, pinned dependencies/digests plus integrity hashes stop tampering/typosquatting, and SCA + secret scanning catch known-vulnerable packages and leaked secrets. Tests, faster runners and emails don't address the supply-chain exposure.",
    hints: [],
    solutionText: "Pin dependencies (lockfile + hashes), use short-lived scoped OIDC credentials instead of long-lived admin keys, pin image digests, and add SCA + secret scanning",
  },

  /* ================= W11: ADVANCED NETWORKING ================= */
  {
    id: "n44", world: "w11", title: "Mutual TLS", xp: 100, kind: "quiz",
    deepDive: `Standard TLS authenticates only the <b>server</b> to the client (via its certificate). <b>mTLS</b> adds a <b>client certificate</b> so <i>both</i> ends prove identity — the foundation of zero-trust service-to-service communication and service meshes.
<pre>TLS:  client verifies server cert
mTLS: client verifies server cert AND server verifies client cert</pre>`,
    examples: [
      `<b>Service mesh:</b> Istio/Linkerd issue per-workload certs so every pod-to-pod call is mutually authenticated + encrypted.`,
      `<b>Zero trust:</b> identity is proven by cert, not by network location.`,
    ],
    pitfalls: [
      `Certificate lifecycle (issuance, rotation, revocation) is the hard part — automate it (SPIFFE/mesh CA) or it breaks.`,
      `mTLS authenticates the connection, not the <i>request</i> — still do authz (scopes/roles) per call.`,
      `Expired/misissued client certs cause outages; monitor and auto-renew.`,
    ],
    why: `mTLS underpins zero-trust and service meshes, a hot architecture topic. "What does mTLS add over TLS?" (mutual auth / client cert) with the cert-lifecycle caveat is the strong answer.`,
    keyPoints: [
      "mTLS = both client and server present/verify certificates.",
      "Basis of zero-trust service-to-service (service mesh).",
      "Cert lifecycle automation is the real challenge.",
    ],
    references: [
      { title: "Cloudflare — What is mTLS?", url: "https://www.cloudflare.com/learning/access-management/what-is-mutual-tls/" },
      { title: "SPIFFE — Workload identity", url: "https://spiffe.io/docs/latest/spiffe-about/overview/" },
      { title: "Cloudflare — What is a DDoS attack?", url: "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/" },
      { title: "Cloudflare — What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    ],
    story: `🛰️ Zero-trust service meshes lean heavily on mTLS.`,
    concept: `Standard TLS authenticates the <b>server</b> to the client. <b>mTLS</b> adds a <b>client certificate</b> so both ends authenticate each other — common for service-to-service and zero-trust architectures.`,
    task: `In a zero-trust service mesh you need each service to prove its identity to the <b>other</b>, not just the client trusting the server as in ordinary HTTPS. What does switching to mutual TLS actually change?`,
    options: [
      "Nothing — mTLS is just a faster variant of TLS",
      "Encryption is dropped in favor of pure authentication",
      "The client now also presents its own certificate, so both ends authenticate each other",
      "It only functions when the services talk over UDP",
    ],
    answer: 2,
    explanation: "In ordinary TLS only the server proves its identity with a certificate; mTLS adds a client certificate so each side verifies the other — exactly the two-way authentication a zero-trust mesh needs. It keeps encryption (that doesn't go away), isn't merely a 'faster' TLS, and isn't tied to UDP.",
    hints: ["In normal HTTPS, which side proves its identity with a certificate?", "'Mutual' means the check runs in both directions."],
    solutionText: "The client now also presents its own certificate, so both ends authenticate each other",
  },
  {
    id: "n45", world: "w11", title: "Absorb the Flood", xp: 100, kind: "quiz",
    deepDive: `DDoS attacks come in layers, needing different defenses:
<ul>
<li><b>Volumetric</b> (L3/4 floods, UDP/DNS/NTP amplification) — measured in Gbps/Tbps; mitigated <b>upstream</b> by CDN/anycast + scrubbing centers that absorb and filter.</li>
<li><b>Application-layer</b> (L7, e.g. HTTP floods) — fewer packets but expensive requests; mitigated by WAF, rate limiting, bot management, caching.</li>
</ul>
<p>A single on-prem firewall just gets saturated by a big volumetric attack.</p>`,
    examples: [
      `<b>Volumetric:</b> a 300 Gbps UDP flood — absorbed by a provider's anycast/scrubbing network, not your edge box.`,
      `<b>L7:</b> a flood of expensive <code>/search</code> requests — throttled/challenged by a WAF/bot manager.`,
    ],
    pitfalls: [
      `Trying to handle volumetric DDoS at the on-prem firewall — the pipe/box saturates first.`,
      `Amplification abuses spoofable UDP services (DNS/NTP/memcached) — anti-spoofing (BCP 38) helps upstream.`,
      `Ignoring L7 DDoS because bandwidth looks fine — low-bandwidth request floods still exhaust the app.`,
    ],
    why: `DDoS categories and "mitigate volumetric upstream" is a standard availability question. Distinguishing L3/4 volumetric from L7 and matching the defense is the depth.`,
    keyPoints: [
      "Volumetric (L3/4) → upstream CDN/anycast/scrubbing.",
      "Application-layer (L7) → WAF, rate limiting, bot mgmt, caching.",
      "A single firewall can't absorb a large volumetric flood.",
    ],
    references: [
      { title: "Cloudflare — What is a DDoS attack?", url: "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/" },
      { title: "CISA — Understanding DDoS", url: "https://www.cisa.gov/news-events/alerts/2022/01/21/understanding-and-responding-distributed-denial-service-attacks" },
      { title: "Cloudflare — What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    ],
    story: `A volumetric DDoS can be hundreds of Gbps — no single appliance survives it.`,
    concept: `Volumetric DDoS is mitigated <b>upstream</b>: CDN/anycast to spread load, and cloud <b>scrubbing</b> services that absorb and filter attack traffic before it reaches you. A single on-prem firewall just gets saturated.`,
    task: `A 300 Gbps UDP flood is saturating your internet link before traffic even reaches your on-prem firewall. Which approach actually mitigates this volumetric attack?`,
    options: [
      "Add a tighter deny rule on the on-prem edge firewall",
      "Move the web server onto a machine with more CPU",
      "Upstream scrubbing / CDN / anycast that absorbs and filters the flood before it reaches your link",
      "Block ICMP echo on the web server",
    ],
    answer: 2,
    explanation: "A 300 Gbps flood saturates your pipe and appliance no matter how its rules are written, so the attack must be absorbed and filtered upstream by a provider's anycast/scrubbing network that has far more capacity than your link. A tighter firewall rule, a bigger CPU, or blocking ICMP all sit behind the already-saturated link and add no bandwidth.",
    hints: ["The bottleneck is the saturated link itself — can a box behind it help?", "Mitigation has to happen where there's more capacity than the attack."],
    solutionText: "Upstream scrubbing / CDN / anycast that absorbs and filters the flood before it reaches your link",
  },
  {
    id: "n46", world: "w11", title: "Stateful vs Stateless", xp: 110, kind: "quiz",
    deepDive: `Cloud network controls trip people up because two layers behave differently:
<ul>
<li><b>Security Groups</b> are <b>stateful</b> — allow an outbound (or inbound) flow and the <i>return</i> traffic is automatically permitted. They're allow-only, attached to instances/ENIs.</li>
<li><b>Network ACLs</b> are <b>stateless</b> — each direction is evaluated independently, so you must explicitly allow the return traffic (including the <b>ephemeral</b> response ports). They support allow <i>and</i> deny, at the subnet level.</li>
</ul>`,
    examples: [
      `<b>SG:</b> allow inbound 443 → responses flow back automatically.`,
      `<b>NACL:</b> allow inbound 443 AND allow outbound 1024–65535 (ephemeral) or replies are dropped.`,
    ],
    pitfalls: [
      `Forgetting ephemeral return ports on a NACL silently breaks connections that "should" work.`,
      `Expecting NACL deny rules in a Security Group (SGs are allow-only).`,
      `Layering SG + NACL without realizing both must permit the traffic.`,
    ],
    why: `"Security Group vs NACL (stateful vs stateless)" is one of the most common cloud-networking interview questions — and a frequent real-world debugging trap.`,
    keyPoints: [
      "SG = stateful, allow-only, instance-level (returns auto-allowed).",
      "NACL = stateless, allow+deny, subnet-level (allow return/ephemeral explicitly).",
      "Both must permit the traffic when layered.",
    ],
    references: [
      { title: "AWS — Security groups vs NACLs", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html" },
      { title: "AWS — Ephemeral ports", url: "https://docs.aws.amazon.com/vpc/latest/userguide/nacl-ephemeral-ports.html" },
      { title: "Cloudflare — What is a DDoS attack?", url: "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/" },
      { title: "Cloudflare — What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    ],
    story: `Cloud network controls trip people up because two layers behave differently.`,
    concept: `AWS <b>Security Groups</b> are <b>stateful</b> — allow outbound and the return is automatic. <b>Network ACLs</b> are <b>stateless</b> — you must explicitly allow BOTH directions (including ephemeral return ports).`,
    task: `You add a NACL rule allowing inbound HTTPS (443) to a subnet, but clients' connections just hang with no response. A Security Group elsewhere works fine with only an inbound 443 rule. What's different about the NACL?`,
    options: [
      "NACLs are stateful like Security Groups, so the single rule should already work",
      "NACLs only apply to IPv6 traffic",
      "NACLs are stateless — you must also allow the ephemeral return ports (1024–65535) outbound",
      "NACLs operate at the application layer and can't filter port 443",
    ],
    answer: 2,
    explanation: "Network ACLs are stateless, so each direction is evaluated independently: the inbound 443 rule lets the request in, but the reply leaves on a high ephemeral port that needs its own explicit outbound allow — without it the responses are dropped and the connection hangs. A Security Group is stateful and auto-permits the return, which is why it worked with one rule. NACLs handle IPv4/IPv6 and operate at L3/L4, not L7.",
    hints: ["Security Groups remember the connection; do NACLs?", "The reply doesn't come back on 443 — what port range does it use?"],
    solutionText: "NACLs are stateless — you must also allow the ephemeral return ports (1024–65535) outbound",
  },
  {
    id: "n47", world: "w11", title: "Something in the DNS", xp: 120, kind: "quiz",
    deepDive: `DNS is a near-universal outbound protocol, so attackers abuse it as a <b>covert channel</b>. <b>DNS tunneling</b> encodes data/C2 inside DNS queries — typically long, high-entropy subdomains and heavy <b>TXT</b> traffic to a single attacker-controlled domain.
<pre>Signal: thousands of unique, random-looking subdomains of one domain;
        abnormal query volume; high TXT-record ratio</pre>`,
    examples: [
      `<b>Tunneling:</b> <code>aGVsbG8gd29ybGQ.exfil.evil.com</code>-style subdomains carrying encoded payload.`,
      `<b>Detection:</b> baseline per-domain query volume/entropy; alert on outliers; inspect at the resolver.`,
    ],
    pitfalls: [
      `Blocking DNS outright isn't viable — detect anomalies and force internal resolvers you can monitor.`,
      `Legit services (some CDNs/antivirus) use many subdomains — baseline to avoid false positives.`,
      `DoH can hide these lookups from network monitoring — a reason enterprises control DoH.`,
    ],
    why: `DNS tunneling/exfiltration is a classic covert-channel question. Knowing the signals (entropy, TXT volume, one domain) and that DoH complicates detection shows real depth.`,
    keyPoints: [
      "DNS tunneling = data/C2 hidden in DNS queries.",
      "Signals: long high-entropy subdomains, heavy TXT, one domain.",
      "Detect via resolver monitoring/baselines; DoH can blind you.",
    ],
    references: [
      { title: "MITRE ATT&CK — Exfiltration Over Alternative Protocol / DNS", url: "https://attack.mitre.org/techniques/T1048/" },
      { title: "SANS — Detecting DNS tunneling", url: "https://www.sans.org/white-papers/34152/" },
      { title: "Cloudflare — What is a DDoS attack?", url: "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/" },
      { title: "Cloudflare — What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    ],
    story: `Attackers smuggle data out over a protocol you can't simply block: DNS.`,
    concept: `<b>DNS tunneling</b> encodes data/C2 inside DNS queries — typically long, high-entropy subdomains and heavy <b>TXT</b> traffic to a single attacker-controlled domain. Detection: volume/length anomalies and unusual record-type ratios per domain.`,
    task: `Your DNS logs show one external domain receiving thousands of unique, random-looking subdomain lookups per hour, almost all TXT queries, from a single internal host. What's the most likely explanation?`,
    options: [
      "Ordinary web browsing, which naturally generates many DNS lookups",
      "A CDN load-balancing requests across regional edge servers",
      "DNS tunneling smuggling data out as exfiltration or C2",
      "Reverse DNS (PTR) lookups from a logging system",
    ],
    answer: 2,
    explanation: "Thousands of unique, high-entropy subdomains under one domain, dominated by TXT records and coming from a single host, is the classic fingerprint of DNS tunneling — payload encoded into query names and answers. Ordinary browsing touches many different domains with normal names, a CDN returns A/AAAA records for a small set of hostnames, and PTR lookups resolve IPs to names — none of which produce random subdomains or a TXT flood to one domain.",
    hints: ["Why would thousands of random subdomains all belong to one domain?", "Heavy TXT records to a single domain is unusual for normal name resolution."],
    solutionText: "DNS tunneling smuggling data out as exfiltration or C2",
  },

  {
    id: "cap11", world: "w11", title: "Capstone: Diagnose the Traffic", xp: 180, kind: "quiz",
    story: `🏆 One host is behaving strangely with DNS. Name the technique and the control.`,
    deepDive: `Thousands of lookups for long, high-entropy subdomains of a single external domain, with large TXT responses, is <b>DNS tunneling</b> — smuggling data/C2 over DNS, which egress firewalls often ignore. Mitigate by inspecting/limiting DNS, blocking the domain, and alerting on the pattern.`,
    why: `DNS tunneling slips past port-based controls; recognizing the signature (entropy + volume + TXT to one domain) and the response is a sharp detection skill.`,
    keyPoints: ["Signature: long random subdomains + heavy TXT to one domain.", "It's exfiltration/C2 over DNS, not a bandwidth problem.", "Control: DNS inspection/egress filtering + block + alert."],
    references: [
      { title: "MITRE ATT&CK — Exfiltration over DNS", url: "https://attack.mitre.org/techniques/T1048/" },
      { title: "Cloudflare — What is a DDoS attack?", url: "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/" },
      { title: "Cloudflare — What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
    ],
    concept: `Identify the technique and its best control.`,
    task: `A single internal host makes thousands of DNS queries per minute for long, random-looking subdomains of one external domain, with large TXT responses. What is it, and the best control?`,
    options: [
      "A volumetric DDoS — add more bandwidth",
      "DNS tunneling (exfiltration/C2) — inspect and rate-limit DNS, block the domain, and alert",
      "Normal CDN behavior — ignore it",
      "An mTLS misconfiguration — rotate the certificates",
    ],
    answer: 1,
    explanation: "Long, high-entropy subdomains and heavy TXT traffic to a single domain are the hallmark of DNS tunneling — data or command-and-control smuggled inside DNS, which many egress controls wave through. The fix is DNS-layer inspection/rate-limiting, blocking the domain, and alerting — not bandwidth, and it has nothing to do with CDNs or mTLS.",
    hints: [],
    solutionText: "DNS tunneling (exfiltration/C2) — inspect and rate-limit DNS, block the domain, and alert",
  },

  /* ================= W12: CLOUD SECURITY ================= */
  {
    id: "n48", world: "w12", title: "Least Privilege IAM", xp: 100, kind: "quiz",
    deepDive: `<b>Least privilege</b> = grant only the specific actions on the specific resources an identity needs, for only as long as needed. Wildcards (<code>*:*</code>) are the opposite: one leaked credential then owns the account.
<pre>GOOD: allow s3:GetObject on arn:aws:s3:::reports/*
BAD : allow * on *</pre>`,
    examples: [
      `<b>Least privilege:</b> a single action scoped to one bucket ARN.`,
      `<b>Right-size continuously:</b> use last-accessed data / Access Analyzer to prune unused permissions.`,
    ],
    pitfalls: [
      `Granting <code>s3:*</code>/<code>*</code> "to move fast" — it never gets tightened later.`,
      `Static admin keys instead of short-lived role assumption.`,
      `Least privilege is ongoing — permissions creep as roles change.`,
    ],
    why: `Over-permissioned IAM is the most common serious cloud finding. "What does least privilege mean and how do you keep it?" → specific action+resource, pruned continuously.`,
    keyPoints: [
      "Grant minimum action+resource; avoid wildcards.",
      "Prefer short-lived roles over static admin keys.",
      "Continuously prune unused permissions.",
    ],
    references: [
      { title: "AWS — Grant least privilege", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#grant-least-privilege" },
      { title: "AWS — IAM Access Analyzer", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html" },
      { title: "OWASP — Server-Side Request Forgery (SSRF)", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `☁️ Cloud breaches usually trace back to over-permissive IAM. Grant the minimum.`,
    concept: `<b>Least privilege</b> means a policy grants only the specific actions on the specific resources needed. Wildcards like <code>Action:"*"</code> and <code>Resource:"*"</code> are the opposite — one leaked credential then owns everything.`,
    task: `A reporting microservice only needs to <b>read</b> objects from the <code>reports</code> bucket — nothing else. Which policy statement should you attach to it?`,
    options: [
      'Allow Action "*" on Resource "*"',
      'Allow Action "s3:GetObject" on Resource "arn:aws:s3:::reports/*"',
      'Allow Action "s3:*" on Resource "*"',
      'Allow Action "iam:*" on Resource "*"',
    ],
    answer: 1,
    explanation: "The service only reads objects from one bucket, so least privilege is a single action (s3:GetObject) scoped to that bucket's ARN. Every other option grants broad wildcards — s3:* , *:* , or iam:* on all resources — so one leaked credential would own far more than reading reports, which is exactly what least privilege avoids.",
    hints: ["Match the grant to what the service actually does: read, one bucket.", "Wildcards like * and s3:* hand out far more than 'read reports'."],
    solutionText: 'Allow Action "s3:GetObject" on Resource "arn:aws:s3:::reports/*"',
  },
  {
    id: "n49", world: "w12", title: "Write an IAM Policy", xp: 150, kind: "l7", defaultAction: "block",
    deepDive: `Cloud authorization is policy evaluated per request: <b>who</b> (principal) can do <b>what</b> (action) on <b>which</b> (resource), under <b>conditions</b>. Deny-by-default, grant the minimum, and an explicit <b>deny</b> always wins:
<pre>block when resource eq secrets-bucket   # explicit deny beats any allow
allow when action eq s3:GetObject       # least-privilege grant</pre>`,
    examples: [
      `<b>Read-only, scoped:</b> allow <code>s3:GetObject</code> on the reports bucket; deny anything touching secrets; everything else default-denied.`,
      `<b>AWS reality:</b> effective access = (allows) minus (any explicit deny), capped by SCP/permission boundaries.`,
    ],
    pitfalls: [
      `Wildcards (<code>Action:"*"</code>, <code>Resource:"*"</code>) grant far more than intended — scope both.`,
      `Forgetting that an explicit <b>Deny</b> overrides any Allow (use it to carve out protected resources).`,
      `Policies combine (identity + resource + SCP + boundary) — reason about <i>effective</i> permissions, not one document.`,
    ],
    why: `Writing least-privilege IAM (and knowing deny-wins + wildcard danger) is core cloud security and a frequent hands-on question.`,
    keyPoints: [
      "Principal/action/resource/condition; deny-by-default.",
      "Explicit Deny overrides Allow; scope actions AND resources.",
      "Effective access = combined policies capped by SCP/boundaries.",
    ],
    references: [
      { title: "AWS — Policy evaluation logic", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html" },
      { title: "AWS — IAM best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
      { title: "OWASP — Server-Side Request Forgery (SSRF)", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `The policy simulator now models cloud API calls (<code>action</code> + <code>resource</code>). Deny-by-default: grant an analyst read-only on the reports bucket, and nothing on secrets.`,
    concept: `Rules can match any attribute — here <code>action</code> and <code>resource</code>:
<pre>allow when action eq s3:GetObject
block when resource eq secrets-bucket</pre>
Remember: deny-by-default, first match wins, so a <b>block</b> above a broad <b>allow</b> wins.`,
    task: `Allow <code>s3:GetObject</code> on <code>reports-bucket</code> only. Block any action on <code>secrets-bucket</code>, and block non-read actions (like DeleteBucket).`,
    starter: `# deny by default; grant read-only on reports, protect secrets\n`,
    requests: [
      { method: "IAM", path: "s3:GetObject → reports-bucket", action: "s3:GetObject", resource: "reports-bucket", desc: "Analyst reads reports", expect: "allow" },
      { method: "IAM", path: "s3:DeleteBucket → reports-bucket", action: "s3:DeleteBucket", resource: "reports-bucket", desc: "Delete the bucket", expect: "block" },
      { method: "IAM", path: "s3:GetObject → secrets-bucket", action: "s3:GetObject", resource: "secrets-bucket", desc: "Read the secrets bucket", expect: "block" },
    ],
    hints: [
      "Protect secrets first: block when resource eq secrets-bucket",
      "Then grant read: allow when action eq s3:GetObject",
      "Default-block drops DeleteBucket automatically.",
    ],
    solution: `block when resource eq secrets-bucket\nallow when action eq s3:GetObject`,
    solutionText: `block when resource eq secrets-bucket\nallow when action eq s3:GetObject`,
  },
  {
    id: "n50", world: "w12", title: "The Public Bucket", xp: 100, kind: "quiz",
    deepDive: `The archetypal cloud leak: object storage opened to the world. A bucket policy with <code>Principal: "*"</code> allowing <code>s3:GetObject</code> on <code>bucket/*</code> means <b>anyone on the internet</b> can read every object.
<p>Exposure can come from the bucket policy, object ACLs, or disabled account-level "Block Public Access" — so you must check all sources.</p>`,
    examples: [
      `<b>World-readable:</b> <code>Principal:"*"</code> + GetObject = public data leak (behind countless breaches).`,
      `<b>Prevent:</b> enable account-level Block Public Access so new buckets are private by default.`,
    ],
    pitfalls: [
      `A private bucket can still hold individual objects with public ACLs — check object-level too.`,
      `"Static site" buckets are legitimately public — allowlist those so remediation doesn't break them.`,
      `Public via a permissive policy is easy to miss if you only review ACLs.`,
    ],
    why: `Public-bucket exposure is the most famous cloud misconfiguration. Knowing the multiple exposure sources and account-level Block Public Access is the expected answer.`,
    keyPoints: [
      "Principal:\"*\" + GetObject = world-readable.",
      "Exposure from policy, ACLs, or account setting — check all.",
      "Enable account-level Block Public Access by default.",
    ],
    references: [
      { title: "AWS — Blocking public access to S3", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html" },
      { title: "OWASP — Cloud security", url: "https://owasp.org/www-project-cloud-security/" },
      { title: "OWASP — Server-Side Request Forgery (SSRF)", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `The classic cloud leak: an object store accidentally opened to the world.`,
    concept: `A bucket policy with <code>Principal: "*"</code> allowing <code>s3:GetObject</code> on <code>arn:aws:s3:::bucket/*</code> means <b>anyone on the internet</b> can read every object — the root cause of countless data leaks.`,
    task: `During a review you find a bucket policy with <code>Principal: "*"</code> and <code>Allow s3:GetObject</code> on <code>bucket/*</code>, and the bucket holds customer invoices. What's the practical impact?`,
    options: [
      "Only principals inside your own AWS account can read the objects",
      "The objects are encrypted at rest, so exposure is limited",
      "Anyone on the internet can read every object in the bucket",
      "Readers must present MFA before downloading",
    ],
    answer: 2,
    explanation: "Principal \"*\" means any anonymous caller, and s3:GetObject on bucket/* covers every object, so the invoices are world-readable by anyone on the internet — the classic open-bucket leak. It isn't scoped to your account, encryption at rest doesn't stop a reader who's been granted GetObject, and nothing in the policy requires MFA.",
    hints: ["What does a Principal of \"*\" actually mean?", "GetObject on bucket/* covers which objects, granted to whom?"],
    solutionText: "Anyone on the internet can read every object in the bucket",
  },
  {
    id: "n51", world: "w12", title: "Keys Behind the Encryption", xp: 100, kind: "quiz",
    deepDive: `Server-side encryption with <b>KMS</b> protects data at rest — but it's only as strong as <b>who can use the key</b>. A permissive <b>key policy</b> (broad <code>kms:Decrypt</code>) lets too many principals decrypt, undoing the protection.
<p>In AWS, key usage requires permission in both the key policy and IAM; the key policy is the one people forget to audit.</p>`,
    examples: [
      `<b>Audit the key, not just the bucket:</b> who holds <code>kms:Decrypt</code> on this key?`,
      `<b>Tighten:</b> scope decrypt to the specific roles/services that genuinely need it; rotate keys.`,
    ],
    pitfalls: [
      `"It's KMS-encrypted" means little if the key policy grants decrypt broadly or cross-account.`,
      `Reviewing IAM but not the key policy misses the real exposure.`,
      `Encryption at rest doesn't stop an attacker who already has valid decrypt access.`,
    ],
    why: `"You enabled KMS — what actually determines protection?" → key access (key policy/IAM). This nuance separates checkbox encryption from real data protection.`,
    keyPoints: [
      "Encryption strength = how few principals can use the key.",
      "KMS access = key policy AND IAM — audit both.",
      "Watch broad/cross-account kms:Decrypt; rotate keys.",
    ],
    references: [
      { title: "AWS — KMS key policies", url: "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html" },
      { title: "AWS — KMS best practices", url: "https://docs.aws.amazon.com/kms/latest/developerguide/best-practices.html" },
      { title: "OWASP — Server-Side Request Forgery (SSRF)", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Encryption at rest is only as strong as who can use the key.`,
    concept: `Server-side encryption with <b>KMS</b> protects data at rest, but a permissive <b>key policy / IAM</b> (who may call <code>kms:Decrypt</code>) can undo it — if everyone can use the key, the encryption adds little against an insider or stolen role.`,
    task: `Your team enabled KMS server-side encryption on a bucket of sensitive data and called it protected. What most determines whether that encryption actually keeps an attacker out?`,
    options: [
      "The encryption algorithm's key length (256 vs 128 bits)",
      "Who is allowed to use the key — the key policy and IAM grants for kms:Decrypt",
      "Whether the key is stored in the same region as the bucket",
      "That the bucket also has versioning enabled",
    ],
    answer: 1,
    explanation: "KMS encryption only helps if few principals can use the key, so the real control is the key policy plus IAM: who may call kms:Decrypt. A broad or cross-account decrypt grant lets an insider or stolen role read the data despite 'encryption at rest.' Key length, a co-located region, and versioning are real settings but none of them govern who can decrypt.",
    hints: ["Encryption at rest just shifts the question to key access.", "Who can call kms:Decrypt?"],
    solutionText: "Who is allowed to use the key — the key policy and IAM grants for kms:Decrypt",
  },
  {
    id: "n52", world: "w12", title: "SSRF to Metadata", xp: 120, kind: "quiz",
    deepDive: `In the cloud, <b>SSRF</b> is especially dangerous because of the <b>instance metadata service</b> at <code>169.254.169.254</code>, which can hand out the instance's IAM role credentials. An attacker who makes your server fetch that URL steals cloud creds (this fueled a major breach).
<p>Defenses, layered: enforce <b>IMDSv2</b> (token-required, blocks simple SSRF), block egress to the metadata IP, and validate/allowlist outbound URLs.</p>`,
    examples: [
      `<b>Attack:</b> SSRF → <code>http://169.254.169.254/latest/meta-data/iam/security-credentials/</code> → role creds.`,
      `<b>Defense:</b> IMDSv2 requires a PUT-obtained token that simple SSRF can't get.`,
    ],
    pitfalls: [
      `IMDSv1 (no token) is trivially exploitable via SSRF — enforce IMDSv2 and disable v1.`,
      `URL allowlists get bypassed by DNS rebinding/redirects — validate the resolved IP and disable redirects.`,
      `Over-permissioned instance roles make a stolen credential far worse — least-privilege the role too.`,
    ],
    why: `Cloud SSRF → metadata credential theft is a landmark cloud vuln (Capital One). IMDSv2 + egress block + URL validation + least-privilege roles is the complete answer.`,
    keyPoints: [
      "SSRF to 169.254.169.254 can steal instance role creds.",
      "Enforce IMDSv2, block metadata egress, validate URLs (resolved IP).",
      "Least-privilege the instance role to limit damage.",
    ],
    references: [
      { title: "AWS — Use IMDSv2", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html" },
      { title: "OWASP — SSRF", url: "https://owasp.org/Top10/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/" },
      { title: "OWASP — Server-Side Request Forgery (SSRF)", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `A server fetching user-supplied URLs is a gift to attackers in the cloud.`,
    concept: `In <b>SSRF</b>, an attacker makes the server request <code>http://169.254.169.254/...</code> (the instance metadata service) to steal role credentials. Mitigations: enforce <b>IMDSv2</b> (token-required), block egress to the metadata IP, and validate/allowlist outbound URLs.`,
    task: `Your app fetches user-supplied URLs server-side. An attacker submits <code>http://169.254.169.254/latest/meta-data/iam/security-credentials/</code> to steal the instance's role credentials. Which defense best stops this?`,
    options: [
      "Rely on the instance's security group to block inbound traffic",
      "Enforce IMDSv2, block the app's egress to the metadata IP, and validate/allowlist outbound URLs",
      "Encrypt the credentials returned by the metadata service",
      "Add a CAPTCHA to the page that submits the URL",
    ],
    answer: 1,
    explanation: "The server itself makes the outbound request to 169.254.169.254, so the fix is to close that path: enforce IMDSv2 (its required token blocks simple SSRF), block the app's egress to the metadata IP, and validate the resolved outbound URL against an allowlist. An inbound security group doesn't touch outbound requests, the metadata credentials can't be meaningfully 'encrypted' from the role meant to use them, and a CAPTCHA stops bots but not a crafted URL.",
    hints: ["The request comes from your own server outbound — inbound controls won't see it.", "Which combination removes the token-less metadata path and the ability to reach that IP?"],
    solutionText: "Enforce IMDSv2, block the app's egress to the metadata IP, and validate/allowlist outbound URLs",
  },
  {
    id: "n53", world: "w12", title: "Who Did What?", xp: 90, kind: "quiz",
    deepDive: `Cloud IR depends on the audit trail. <b>CloudTrail</b> records management (and optionally data) <b>API calls</b> — who did what, when, from where — across the account. (VPC Flow Logs capture network traffic; CloudWatch holds metrics/logs — different jobs.)
<p>Enable it org-wide, send logs to a <b>separate, locked-down</b> account/bucket, and alert on sensitive events (CloudTrail disabled, root login, policy changes).</p>`,
    examples: [
      `<b>Investigate:</b> CloudTrail shows which principal created the public bucket or disabled logging, and from what IP.`,
      `<b>Detect:</b> alert on <code>StopLogging</code>, root usage, mass <code>Delete*</code>, IAM policy changes.`,
    ],
    pitfalls: [
      `Storing logs in the same account an attacker controls lets them tamper/delete — isolate and make immutable.`,
      `Confusing CloudTrail (API audit) with Flow Logs (network) — they answer different questions.`,
      `Not alerting on "logging disabled" — a classic attacker first move.`,
    ],
    why: `"Which service gives an API audit trail?" (CloudTrail) and "how do you protect the logs?" are standard cloud-IR questions. Isolation + alerting on log tampering is the mature take.`,
    keyPoints: [
      "CloudTrail = API-call audit trail (who/what/when/where).",
      "Flow Logs = network, CloudWatch = metrics/logs — different.",
      "Centralize to an isolated, immutable store; alert on tampering.",
    ],
    references: [
      { title: "AWS — What is CloudTrail?", url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html" },
      { title: "AWS — CloudTrail security best practices", url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/best-practices-security.html" },
      { title: "OWASP — Server-Side Request Forgery (SSRF)", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Incident response in the cloud lives or dies on your audit trail.`,
    concept: `<b>CloudTrail</b> records a log of API calls (who did what, when, from where) across the account — essential for investigations and detections. (VPC Flow Logs capture network traffic, not API calls.)`,
    task: `After an incident you need to find which principal created a public bucket, when, and from what IP — across the whole account. Which service holds that record?`,
    options: [
      "VPC Flow Logs — the record of accepted/rejected network connections",
      "CloudTrail — the log of management API calls (who, what, when, from where)",
      "Route 53 — the account's DNS hosting service",
      "Auto Scaling — adjusts instance counts to match load",
    ],
    answer: 1,
    explanation: "Creating a bucket is a management API call, and CloudTrail records every such call with the identity, action, timestamp, and source IP — the audit trail an investigation needs. VPC Flow Logs capture network traffic, not API actions; Route 53 is DNS; Auto Scaling manages capacity — none of them log who performed an account action.",
    hints: ["You need the actor behind an API action, not network packets.", "Which service 'trails' every management call made in the account?"],
    solutionText: "CloudTrail — the log of management API calls (who, what, when, from where)",
  },

  {
    id: "cap12", world: "w12", title: "Capstone: Block SSRF to Metadata", xp: 190, kind: "l7", defaultAction: "allow",
    story: `🏆 Your app fetches user-supplied URLs. Stop it from being tricked into reading the cloud metadata service — and require auth while you're at it.`,
    deepDive: `SSRF abuses a server-side fetcher to reach internal targets, classically the metadata IP <code>169.254.169.254</code> (which hands out cloud credentials). Block any request whose URL/query references it, and reject unauthenticated calls.`,
    why: `SSRF-to-metadata is one of the most damaging cloud attacks (it leaks IAM creds). Blocking the metadata address and validating fetch targets is the expected mitigation.`,
    keyPoints: ["Block requests referencing 169.254.169.254 (metadata).", "Require a token; reject unauthenticated requests.", "In real apps also enforce IMDSv2 and an egress allowlist."],
    references: [
      { title: "OWASP — SSRF", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    concept: `Block the metadata address and missing tokens; default-allow legitimate fetches.`,
    task: `Write rules so every request below gets its expected verdict.`,
    starter: `# block metadata SSRF + require auth; default-allow the rest\n`,
    requests: [
      { method: "GET", path: "/fetch", query: "url=https://example.com", token: "t", desc: "Fetch an external URL", expect: "allow" },
      { method: "GET", path: "/fetch", query: "url=http://169.254.169.254/latest/meta-data", token: "t", desc: "SSRF to metadata", expect: "block" },
      { method: "GET", path: "/data", query: "", token: "", desc: "Request with no token", expect: "block" },
      { method: "GET", path: "/data", query: "", token: "t", desc: "Authed data read", expect: "allow" },
    ],
    hints: [],
    solution: `block when token missing\nblock when query contains 169.254.169.254`,
    solutionText: `block when token missing\nblock when query contains 169.254.169.254`,
  },

  /* ================= W13: CONTAINER & K8s SECURITY ================= */
  {
    id: "n54", world: "w13", title: "Containers Aren't VMs", xp: 100, kind: "quiz",
    deepDive: `Containers share the <b>host kernel</b> (isolated by namespaces + cgroups); VMs each run their own kernel on a hypervisor. So container isolation is <b>weaker</b> — a kernel exploit or a privileged/misconfigured container can <b>escape to the host</b>.
<p>For stronger isolation of untrusted workloads, use sandboxed runtimes (gVisor, Kata Containers / microVMs) that add a boundary.</p>`,
    examples: [
      `<b>Shared kernel risk:</b> a kernel 0-day or privileged container can break out to the node.`,
      `<b>Stronger isolation:</b> gVisor (user-space kernel) or Kata (lightweight VM per pod) for untrusted tenants.`,
    ],
    pitfalls: [
      `Assuming container = VM-level isolation — it isn't; design multi-tenancy accordingly.`,
      `Running untrusted/multi-tenant workloads on a shared kernel without sandboxing.`,
      `Privileged containers / host namespaces erase what isolation there is.`,
    ],
    why: `"Why is container isolation weaker than a VM?" (shared kernel) is a near-guaranteed cloud-native question. Mentioning gVisor/Kata for untrusted workloads shows depth.`,
    keyPoints: [
      "Containers share the host kernel (namespaces/cgroups); VMs don't.",
      "Weaker isolation → escapes can reach the host.",
      "Use gVisor/Kata/microVMs for untrusted workloads.",
    ],
    references: [
      { title: "NIST SP 800-190 — Container security", url: "https://csrc.nist.gov/pubs/sp/800/190/final" },
      { title: "gVisor — Sandboxed containers", url: "https://gvisor.dev/docs/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `🐳 The #1 container-security misconception bites teams hard.`,
    concept: `Containers share the host's <b>kernel</b> (isolated by namespaces + cgroups), unlike VMs which each run their own kernel on a hypervisor. So a kernel exploit or a <b>privileged</b>/misconfigured container can escape to the host — weaker isolation than a VM.`,
    task: `A review asks why you shouldn't rely on container boundaries alone to isolate an untrusted, multi-tenant workload the way you would with separate VMs. What's the core reason?`,
    options: [
      "Containers use more RAM than VMs, leaving less room for isolation",
      "All containers on a node share the host kernel, so a kernel bug or privileged escape reaches the host",
      "Containers can't run Linux workloads",
      "VMs provide no isolation, so containers are actually safer",
    ],
    answer: 1,
    explanation: "Containers on a node are separated only by namespaces and cgroups but share one host kernel, so a kernel exploit or a privileged/misconfigured container can break out to the node. VMs each run their own kernel behind a hypervisor, giving a stronger boundary. RAM usage is irrelevant to isolation, containers do run Linux, and VMs certainly provide isolation.",
    hints: ["What do all containers on the same node have in common underneath?", "VMs each get their own kernel; containers do not."],
    solutionText: "All containers on a node share the host kernel, so a kernel bug or privileged escape reaches the host",
  },
  {
    id: "n55", world: "w13", title: "Harden the Image", xp: 100, kind: "quiz",
    deepDive: `Most container risk is baked into the <b>image</b> before it runs. Image hygiene:
<ul>
<li><b>Minimal base</b> (distroless/alpine) — fewer packages = smaller attack surface.</li>
<li><b>Non-root</b> user; drop capabilities.</li>
<li><b>Scan</b> for CVEs in CI (Trivy/Grype).</li>
<li><b>Pin by digest</b> (<code>@sha256:…</code>), not <code>:latest</code>.</li>
<li>No secrets baked into layers.</li>
</ul>`,
    examples: [
      `<b>Worst practice:</b> pull <code>:latest</code> and embed an API key in a layer — unpinned and leaks creds.`,
      `<b>Good:</b> distroless base, non-root, scanned, pinned to a digest.`,
    ],
    pitfalls: [
      `Secrets in image layers persist in every copy/registry — they're effectively public to anyone with the image.`,
      `<code>:latest</code> breaks reproducibility and lets unreviewed code ship.`,
      `Fat base images carry CVEs you don't even use.`,
    ],
    why: `Image hardening is foundational container security. "What makes a secure image?" → minimal, non-root, scanned, pinned, no secrets — is the expected checklist.`,
    keyPoints: [
      "Minimal base + non-root + dropped capabilities.",
      "Scan in CI; pin by digest, not :latest.",
      "Never bake secrets into layers.",
    ],
    references: [
      { title: "NIST SP 800-190 — Container security", url: "https://csrc.nist.gov/pubs/sp/800/190/final" },
      { title: "Docker — Build best practices", url: "https://docs.docker.com/build/building/best-practices/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `Most container risk is baked into the image before it ever runs.`,
    concept: `Image hygiene: use a <b>minimal</b> base, run as <b>non-root</b>, <b>scan</b> for CVEs, pin to an immutable <b>digest</b> (not <code>:latest</code>), and don't bake secrets in layers.`,
    task: `Four teams each build a container image differently. Which approach is the most dangerous?`,
    options: [
      "Starting from a minimal distroless base image",
      "Running the container as a non-root user",
      "Pulling the mutable <code>:latest</code> tag and embedding an API key in a layer",
      "Scanning the image for CVEs in CI before publishing",
    ],
    answer: 2,
    explanation: "Pulling :latest makes the build unpinned and non-reproducible, so unreviewed code can ship, and a secret baked into a layer is readable by anyone who pulls the image and persists in every copy and registry — two serious problems at once. A distroless base, a non-root user, and CVE scanning are all good hardening practices, not risks.",
    hints: ["Which option is both unpinned and leaks a credential?", "A secret in an image layer travels with every copy of that image."],
    solutionText: "Pulling the mutable <code>:latest</code> tag and embedding an API key in a layer",
  },
  {
    id: "n56", world: "w13", title: "K8s NetworkPolicy", xp: 150, kind: "firewall",
    deepDive: `By default, <b>every pod can talk to every other pod</b> — a flat network ideal for lateral movement. A Kubernetes <b>NetworkPolicy</b> adds default-deny + explicit allows for pod-to-pod (east-west) traffic, selected by labels/namespaces.
<pre>frontend --8080--> backend --5432--> database
# database reachable only from backend; nothing else</pre>
<p>NetworkPolicies need a CNI that enforces them (Calico, Cilium) — applying one with an unsupported CNI silently does nothing.</p>`,
    examples: [
      `<b>Tier the app:</b> allow frontend→backend:8080 and backend→database:5432; deny frontend→database and internet→database.`,
      `<b>Default-deny:</b> a policy selecting all pods with no ingress makes the namespace deny-by-default.`,
    ],
    pitfalls: [
      `No enforcing CNI = NetworkPolicies are accepted but ignored — verify your CNI supports them.`,
      `Policies are namespaced and additive (allow-only); forgetting a default-deny leaves everything open.`,
      `Label/selector mistakes silently widen or break connectivity.`,
    ],
    why: `Pod-to-pod segmentation via NetworkPolicy is core Kubernetes security and the microsegmentation story in K8s. Interviewers probe the default-allow problem and CNI dependency.`,
    keyPoints: [
      "Pods are default-allow; NetworkPolicy adds default-deny + explicit allows.",
      "Selected by labels/namespaces; needs an enforcing CNI (Calico/Cilium).",
      "Segments east-west traffic to limit lateral movement.",
    ],
    references: [
      { title: "Kubernetes — Network Policies", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/" },
      { title: "Cilium — Network policy", url: "https://docs.cilium.io/en/stable/security/policy/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `By default, every pod in a cluster can talk to every other pod. A <b>NetworkPolicy</b> fixes that with default-deny + explicit allows. The firewall simulator models pod-to-pod flows (zones = tiers).`,
    concept: `Same rule engine: <code>action proto src dst [port]</code>, default-deny. Here zones are app tiers: <code>frontend</code>, <code>backend</code>, <code>database</code>, plus <code>internet</code>.`,
    task: `Allow <code>frontend → backend:8080</code> and <code>backend → database:5432</code>. The database must NOT be reachable from the frontend or the internet.`,
    starter: `# default-deny NetworkPolicy: allow only the needed pod flows\n`,
    flows: [
      { proto: "tcp", src: "frontend", dst: "backend", port: 8080, desc: "Frontend → Backend API", expect: "allow" },
      { proto: "tcp", src: "backend", dst: "database", port: 5432, desc: "Backend → Database", expect: "allow" },
      { proto: "tcp", src: "frontend", dst: "database", port: 5432, desc: "Frontend → Database (skip backend)", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "database", port: 5432, desc: "Internet → Database", expect: "deny" },
    ],
    hints: ["Two allow lines for the two legitimate hops.", "allow tcp frontend backend 8080 / allow tcp backend database 5432"],
    solution: `allow tcp frontend backend 8080\nallow tcp backend database 5432`,
    solutionText: `allow tcp frontend backend 8080\nallow tcp backend database 5432`,
  },
  {
    id: "n57", world: "w13", title: "RBAC & Service Accounts", xp: 110, kind: "quiz",
    deepDive: `Every pod runs as a <b>service account</b>; a compromised pod inherits that SA's Kubernetes API rights. Scope each workload's SA to the <b>narrowest Role</b> (namespaced) possible — never cluster-admin.
<pre>Role (namespaced): get/list configmaps  ->  RoleBinding  ->  the pod's SA</pre>
<p>Also disable auto-mounting the SA token where it isn't needed — otherwise the API credential sits inside every pod.</p>`,
    examples: [
      `<b>Scoped:</b> a web pod gets a Role for <code>get/list configmaps</code> in its namespace — nothing more.`,
      `<b>Dangerous:</b> binding the default SA to cluster-admin means one popped pod owns the cluster.`,
    ],
    pitfalls: [
      `The <b>default</b> service account often has more than needed and its token auto-mounts — disable automount or scope it.`,
      `ClusterRoleBindings grant cluster-wide power; prefer namespaced Roles/RoleBindings.`,
      `Wildcard verbs/resources (<code>*</code>) in a Role defeat least privilege.`,
    ],
    why: `K8s RBAC + service-account least privilege is central to limiting breach impact. "How would you scope a pod's permissions?" → narrow namespaced Role bound to its SA, token automount off.`,
    keyPoints: [
      "Pods inherit their service account's API rights.",
      "Bind a narrow namespaced Role; never cluster-admin.",
      "Disable SA token automount where unneeded.",
    ],
    references: [
      { title: "Kubernetes — RBAC", url: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/" },
      { title: "Kubernetes — Service accounts", url: "https://kubernetes.io/docs/concepts/security/service-accounts/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `A compromised pod inherits its service account's rights. Least privilege matters here too.`,
    concept: `In Kubernetes RBAC, bind each workload's <b>service account</b> to the narrowest Role possible. Granting <b>cluster-admin</b> (or the default SA broad rights) means one popped pod can take over the whole cluster.`,
    task: `A web pod only needs to read config maps in its own namespace, yet a compromise of that pod would inherit whatever its service account can do. How should you scope its Kubernetes RBAC?`,
    options: [
      "Bind its service account to cluster-admin for convenience",
      "Create a Role allowing get/list on configmaps in that namespace and bind it to the pod's service account",
      "Grant the default service account broad rights and reuse it for every pod",
      "Disable RBAC so the pod isn't blocked",
    ],
    answer: 1,
    explanation: "Because a popped pod inherits its service account's API rights, least privilege means a namespaced Role scoped to exactly get/list on configmaps, bound to that pod's own service account — nothing more. Cluster-admin or a broadly-privileged shared default SA would let one compromised pod take over the cluster, and disabling RBAC removes the control entirely.",
    hints: ["A compromised pod gets exactly its service account's permissions — so make them tiny.", "Match the Role to the one thing it needs: read configmaps in one namespace."],
    solutionText: "Create a Role allowing get/list on configmaps in that namespace and bind it to the pod's service account",
  },
  {
    id: "n58", world: "w13", title: "Secrets in the Cluster", xp: 110, kind: "quiz",
    deepDive: `Kubernetes <b>Secret</b> values are only <b>base64-encoded</b> in etcd by default — encoding, not encryption. Anyone with etcd or broad API access can read them. Harden by:
<ul>
<li>Enabling <b>encryption at rest</b> for etcd (KMS provider).</li>
<li>Restricting RBAC on Secrets (get/list is sensitive).</li>
<li>Using an <b>external vault</b> (Vault, Secrets Store CSI) so secrets aren't stored in the cluster at all.</li>
</ul>`,
    examples: [
      `<b>Reality check:</b> <code>kubectl get secret -o yaml | base64 -d</code> reveals the value — it was never encrypted.`,
      `<b>Hardened:</b> etcd encryption + tight RBAC, or pull from Vault via CSI at runtime.`,
    ],
    pitfalls: [
      `Assuming K8s Secrets are encrypted — they're base64 unless you enable encryption at rest.`,
      `Broad <code>get secrets</code> RBAC hands out all credentials.`,
      `Secrets in env vars leak via <code>describe</code>/logs — prefer mounted files or a vault.`,
    ],
    why: `"Are Kubernetes Secrets encrypted?" is a classic gotcha — the answer is "base64 by default; enable encryption at rest / use a vault." It signals real K8s security knowledge.`,
    keyPoints: [
      "K8s Secrets = base64 (not encrypted) by default.",
      "Enable etcd encryption at rest; tighten Secret RBAC.",
      "Prefer an external vault / CSI for real secret management.",
    ],
    references: [
      { title: "Kubernetes — Encrypt secret data at rest", url: "https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/" },
      { title: "Kubernetes — Good practices for Secrets", url: "https://kubernetes.io/docs/concepts/security/secrets-good-practices/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `Kubernetes Secrets are base64, not encrypted by default — handle with care.`,
    concept: `K8s Secret values are only <b>base64-encoded</b> in etcd unless you enable <b>encryption at rest</b> (or use an external vault/CSI). Don't bake secrets into images or plain env; restrict RBAC on Secrets and enable etcd encryption.`,
    task: `A teammate says "we store credentials in Kubernetes Secrets, so they're encrypted in the cluster." You run <code>kubectl get secret -o yaml | base64 -d</code> and the plaintext password appears. What's actually true?`,
    options: [
      "Secrets are strongly encrypted in etcd by default, so this shouldn't be possible",
      "Secret values are only base64-encoded by default; you must enable encryption at rest or use an external vault",
      "Secrets can never be read through the Kubernetes API or RBAC",
      "Baking the credentials into the container image would be the recommended fix",
    ],
    answer: 1,
    explanation: "By default Kubernetes stores Secret values base64-encoded in etcd, which is encoding, not encryption — so anyone with etcd or get access on Secrets can decode them, exactly as the command showed. Real protection requires enabling encryption at rest (a KMS provider) or pulling from an external vault; Secrets are reachable via the API/RBAC, and baking credentials into an image is worse, not a fix.",
    hints: ["base64 can be reversed by anyone — is that encryption?", "What must you turn on, or what external system do you use, for real protection?"],
    solutionText: "Secret values are only base64-encoded by default; you must enable encryption at rest or use an external vault",
  },
  {
    id: "n59", world: "w13", title: "Pod Security", xp: 110, kind: "quiz",
    deepDive: `The pod's <code>securityContext</code> is an attack surface. Harden it to shrink escape potential:
<ul>
<li><code>runAsNonRoot: true</code>, specific non-zero UID</li>
<li><code>readOnlyRootFilesystem: true</code></li>
<li>Drop all Linux <b>capabilities</b> (add back only what's needed)</li>
<li>No <code>privileged</code>, no <code>hostPID/hostNetwork/hostPath</code></li>
</ul>
<p>The <b>Pod Security Standards</b> (privileged / baseline / restricted) codify these tiers.</p>`,
    examples: [
      `<b>Worst combo:</b> <code>privileged: true</code> + a <code>hostPath</code> mount of <code>/</code> = direct host takeover.`,
      `<b>Restricted profile:</b> non-root, read-only rootfs, all caps dropped, no host namespaces.`,
    ],
    pitfalls: [
      `Privileged + hostPath / host namespaces effectively give node-level access.`,
      `Adding broad capabilities (<code>CAP_SYS_ADMIN</code> ≈ root) defeats hardening.`,
      `Setting runAsNonRoot but the image defaults to root and no UID is specified → it fails or runs root.`,
    ],
    why: `"Which pod settings are dangerous / how do you harden a pod?" is standard. Naming privileged + hostPath as the worst and citing Pod Security Standards shows real depth.`,
    keyPoints: [
      "Harden securityContext: non-root, read-only rootfs, drop caps.",
      "No privileged / host namespaces / hostPath to sensitive paths.",
      "Use the restricted Pod Security Standard as the target.",
    ],
    references: [
      { title: "Kubernetes — Pod Security Standards", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/" },
      { title: "Kubernetes — Security context", url: "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `The pod spec itself is an attack surface. Tighten the securityContext.`,
    concept: `Harden pods: <code>runAsNonRoot</code>, <code>readOnlyRootFilesystem</code>, <b>drop all capabilities</b>, no <code>privileged</code>, no <code>hostPath</code>/host namespaces. These shrink the blast radius of a compromised container.`,
    task: `You're reviewing four pod <code>securityContext</code> settings. Which one most increases the risk of a full host takeover if the container is compromised?`,
    options: [
      "runAsNonRoot: true",
      "readOnlyRootFilesystem: true",
      "privileged: true together with a hostPath mount of /",
      "Dropping all Linux capabilities",
    ],
    answer: 2,
    explanation: "privileged: true gives the container near-root power over the node, and mounting the host's root filesystem (hostPath /) lets it read and write any file on the host — together a direct path to taking over the node. runAsNonRoot, a read-only root filesystem, and dropping all capabilities are all hardening measures that shrink the blast radius, not enlarge it.",
    hints: ["Three options restrict the container; one hands it the node.", "privileged plus a mount of the host's / means what level of access?"],
    solutionText: "privileged: true together with a hostPath mount of /",
  },
  {
    id: "n60", world: "w13", title: "Stop It at Admission", xp: 120, kind: "quiz",
    deepDive: `The best place to stop an insecure pod is <b>before it runs</b>. <b>Admission controllers</b> evaluate every create/update request and can <b>reject</b> non-compliant workloads:
<ul>
<li><b>Pod Security Admission</b> (built-in) enforces the baseline/restricted standards per namespace.</li>
<li><b>OPA/Gatekeeper</b> and <b>Kyverno</b> enforce custom policy-as-code (no :latest, no privileged, signed images only…).</li>
</ul>`,
    examples: [
      `<b>Prevent, not detect:</b> a privileged or unsigned pod is rejected at <code>kubectl apply</code>.`,
      `<b>Policy as code:</b> a Kyverno rule requires resource limits and a non-root user on every pod.`,
    ],
    pitfalls: [
      `Audit-only (detect) without enforce (deny) lets bad pods run — pair detection with admission.`,
      `Cluster-wide hard denies without exceptions break legitimate workloads — use per-namespace policy + waivers.`,
      `Admission webhooks that fail open (or are down) can be bypassed — plan failure behavior.`,
    ],
    why: `"How do you prevent insecure pods from being scheduled?" → admission control (PSA / OPA-Gatekeeper / Kyverno). Prevention-over-detection with policy-as-code is the modern answer.`,
    keyPoints: [
      "Admission controllers reject non-compliant pods at deploy time.",
      "Pod Security Admission (built-in) + OPA/Kyverno (custom policy).",
      "Prevent > detect; use namespaced policy + waivers; mind fail-open.",
    ],
    references: [
      { title: "Kubernetes — Admission controllers", url: "https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/" },
      { title: "Kyverno — Policy as code", url: "https://kyverno.io/docs/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    story: `The best place to block an insecure pod is before it ever runs.`,
    concept: `<b>Admission controllers</b> (Pod Security Admission, or policy engines like <b>OPA/Gatekeeper</b> and Kyverno) evaluate every create/update request and <b>reject</b> non-compliant pods at deploy time — preventive, not just detective.`,
    task: `Developers keep deploying privileged and unscanned pods. You want to stop them at <code>kubectl apply</code> time, before anything runs — not clean up afterward. What enforces that?`,
    options: [
      "Delete the offending pods manually after they start",
      "An admission controller / policy engine (Pod Security Admission, OPA/Gatekeeper, Kyverno) that rejects non-compliant pods at deploy time",
      "Email developers a reminder about the policy",
      "Add more worker nodes so there's capacity for everything",
    ],
    answer: 1,
    explanation: "Admission controllers evaluate every create/update request and can reject a non-compliant pod before it is ever scheduled — exactly the 'block at apply time' behavior you want, via Pod Security Admission plus policy engines like OPA/Gatekeeper or Kyverno. Deleting pods after they start is detective and too late, reminders don't enforce anything, and adding nodes is unrelated to policy.",
    hints: ["You want prevention at create time, not cleanup after the fact.", "Which component can reject a pod request before it's scheduled?"],
    solutionText: "An admission controller / policy engine (Pod Security Admission, OPA/Gatekeeper, Kyverno) that rejects non-compliant pods at deploy time",
  },

  {
    id: "cap13", world: "w13", title: "Capstone: Kubernetes NetworkPolicy", xp: 190, kind: "firewall",
    story: `🏆 Default-deny a cluster, then allow only the pod-to-pod paths the app needs — the NetworkPolicy mindset, expressed as rules.`,
    deepDive: `Model pod tiers as zones: ingress→frontend, frontend→backend, backend→database. Everything else (frontend straight to the database, the internet straight to the database) is denied by default — exactly how a deny-by-default NetworkPolicy behaves.`,
    why: `K8s is flat by default (any pod can reach any pod). Designing default-deny NetworkPolicies with explicit allowed paths is the core cluster-segmentation skill.`,
    keyPoints: ["Clusters are flat by default — add default-deny.", "Allow only required pod-to-pod flows.", "Keep the database reachable only from the backend."],
    references: [
      { title: "Kubernetes — Network Policies", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/" },
      { title: "Kubernetes — Security concepts (docs)", url: "https://kubernetes.io/docs/concepts/security/" },
      { title: "OWASP Kubernetes Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html" },
    ],
    concept: `Allow: internet→frontend:443, frontend→backend:8080, backend→database:5432. Default-deny the rest.`,
    task: `Write rules so all five pod flows below match their expected verdict.`,
    starter: `# default-deny cluster — allow only required pod-to-pod paths\n`,
    flows: [
      { proto: "tcp", src: "internet", dst: "frontend", port: 443, desc: "Ingress → Frontend", expect: "allow" },
      { proto: "tcp", src: "frontend", dst: "backend", port: 8080, desc: "Frontend → Backend", expect: "allow" },
      { proto: "tcp", src: "backend", dst: "database", port: 5432, desc: "Backend → Database", expect: "allow" },
      { proto: "tcp", src: "frontend", dst: "database", port: 5432, desc: "Frontend → DB direct", expect: "deny" },
      { proto: "tcp", src: "internet", dst: "database", port: 5432, desc: "Internet → DB", expect: "deny" },
    ],
    hints: [],
    solution: `allow tcp internet frontend 443\nallow tcp frontend backend 8080\nallow tcp backend database 5432`,
    solutionText: `allow tcp internet frontend 443\nallow tcp frontend backend 8080\nallow tcp backend database 5432`,
  },

  /* ================= W14: DETECTION ENGINEERING / SIEM ================= */
  {
    id: "n61", world: "w14", title: "What a SIEM Does", xp: 90, kind: "quiz",
    deepDive: `A <b>SIEM</b> (Security Information and Event Management) is the SOC's central brain: it <b>ingests</b> logs from everywhere (endpoints, network, cloud, identity, apps), <b>normalizes</b> them to a common schema, <b>correlates</b> across sources, and raises <b>alerts</b> on detection rules — plus storage for hunting and compliance.
<p>Modern "next-gen SIEM" adds analytics/UEBA and tight SOAR integration.</p>`,
    examples: [
      `<b>Cross-source correlation:</b> a firewall deny + an IDS alert + a failed login tied to one incident.`,
      `<b>Tools:</b> Splunk, Microsoft Sentinel, Elastic, CrowdStrike NG-SIEM.`,
    ],
    pitfalls: [
      `"Collect everything" explodes cost and noise — onboard the highest-value sources first.`,
      `Garbage in, garbage out: without normalization/parsing, correlation across sources fails.`,
      `A SIEM detects/alerts; it doesn't block (that's firewalls/EDR/SOAR).`,
    ],
    why: `"What does a SIEM do?" is a baseline SOC question. Ingest → normalize → correlate → alert (+ store for hunt/compliance) is the complete answer.`,
    keyPoints: [
      "SIEM ingests, normalizes, correlates, and alerts across sources.",
      "Central store for hunting and compliance; NG-SIEM adds UEBA/SOAR.",
      "Prioritize high-value log sources; normalize for correlation.",
    ],
    references: [
      { title: "Microsoft — What is a SIEM?", url: "https://www.microsoft.com/en-us/security/business/security-101/what-is-siem" },
      { title: "CrowdStrike — Next-Gen SIEM", url: "https://www.crowdstrike.com/en-us/platform/next-gen-siem/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `🚨 The SOC's central nervous system.`,
    concept: `A <b>SIEM</b> (Security Information and Event Management) <b>aggregates logs</b> from many sources (endpoints, network, cloud, identity), <b>normalizes and correlates</b> them, and raises <b>alerts</b> on detection rules — giving one place to hunt and investigate.`,
    task: `Your SOC gets separate logs from firewalls, cloud, identity, and endpoints, and wants one place that ties a firewall deny, an IDS alert, and a failed login into a single correlated incident with an alert. Which system does that?`,
    options: [
      "A next-gen firewall, by adding more deny rules",
      "A SIEM — it ingests logs from many sources, normalizes and correlates them, and raises alerts",
      "An EDR agent installed on each endpoint",
      "A password vault that rotates credentials",
    ],
    answer: 1,
    explanation: "Tying events from firewalls, cloud, identity, and endpoints into one correlated, alertable incident is exactly the SIEM's job: ingest, normalize to a common schema, correlate across sources, and alert. A firewall sees only its own traffic, an EDR agent watches a single endpoint, and a password vault manages secrets — none of them correlate across all those sources.",
    hints: ["Which system is designed to pull together logs from every source, not just one?", "Think ingest, normalize, correlate, alert."],
    solutionText: "A SIEM — it ingests logs from many sources, normalizes and correlates them, and raises alerts",
  },
  {
    id: "n62", world: "w14", title: "Detect vs Prevent", xp: 90, kind: "quiz",
    deepDive: `Security controls split into <b>preventive</b> (stop it happening — firewall, IPS, MFA, WAF), <b>detective</b> (notice it — SIEM, IDS, EDR alerts), and <b>responsive/corrective</b> (act — SOAR, IR). A <b>SIEM is primarily detective</b>: it surfaces alerts; it doesn't block traffic itself.
<p>You need all three — prevention fails eventually, so detection + response limit the damage (and dwell time).</p>`,
    examples: [
      `<b>Preventive:</b> firewall/IPS/MFA. <b>Detective:</b> SIEM/IDS/EDR. <b>Responsive:</b> SOAR playbooks, IR team.`,
      `<b>Defense in depth:</b> assume prevention fails; detection + fast response contain the breach.`,
    ],
    pitfalls: [
      `Treating detection as optional because "we have a firewall" — prevention always eventually fails.`,
      `Expecting a SIEM to block — it alerts; enforcement comes from other controls / SOAR.`,
      `Detection without response capacity = alerts nobody acts on.`,
    ],
    why: `Preventive vs detective vs responsive is a foundational framing. Knowing a SIEM is detective (and why you still need it) is the point.`,
    keyPoints: [
      "Preventive (block), detective (notice), responsive (act) — need all.",
      "SIEM is detective; it alerts, it doesn't block.",
      "Prevention fails eventually → detection + response limit damage.",
    ],
    references: [
      { title: "NIST — Security & Privacy Controls (SP 800-53)", url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final" },
      { title: "Cloudflare — IDS vs IPS", url: "https://www.cloudflare.com/learning/security/what-is-an-intrusion-detection-system/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Know what a SIEM does and doesn't do on its own.`,
    concept: `A SIEM is primarily <b>detective</b> — it surfaces alerts for humans/automation to act on. It doesn't block traffic itself (that's firewalls/IPS/EDR). Blocking actions come from integrations, often driven by <b>SOAR</b>.`,
    task: `A manager expects the new SIEM to automatically <b>block</b> malicious traffic the moment it spots an attack. Why will that disappoint, and what does a SIEM alone actually give you?`,
    options: [
      "It's correct — a SIEM sits inline and drops malicious packets itself",
      "A SIEM is primarily detective: it correlates events and raises alerts, but enforcement comes from firewalls/IPS/EDR (often via SOAR)",
      "A SIEM encrypts the traffic, so blocking isn't needed",
      "A SIEM rotates user passwords whenever it detects an attack",
    ],
    answer: 1,
    explanation: "A SIEM reads logs off to the side, so it is detective — it correlates events and raises alerts for humans or automation, but it doesn't sit inline and can't drop traffic itself. Blocking comes from preventive controls like firewalls, IPS, or EDR, often triggered through a SOAR integration. It neither encrypts traffic nor rotates passwords.",
    hints: ["Does a SIEM sit inline on the wire, or read logs after the fact?", "Which other controls actually enforce a block?"],
    solutionText: "A SIEM is primarily detective: it correlates events and raises alerts, but enforcement comes from firewalls/IPS/EDR (often via SOAR)",
  },
  {
    id: "n63", world: "w14", title: "Map to MITRE ATT&CK", xp: 100, kind: "quiz",
    deepDive: `<b>MITRE ATT&CK</b> is a knowledge base of real-world adversary <b>tactics</b> (the "why" — e.g., Persistence, Lateral Movement) and <b>techniques</b> (the "how" — e.g., T1110 Brute Force). Mapping your detections to ATT&CK reveals <b>coverage gaps</b> and gives everyone a shared vocabulary.
<p>It's the backbone of detection engineering, threat hunting, and purple-team exercises.</p>`,
    examples: [
      `<b>Coverage map:</b> chart which techniques you can detect vs not — the blank cells are your roadmap.`,
      `<b>Shared language:</b> "we saw T1059 (command/scripting) into T1003 (credential dumping)".`,
    ],
    pitfalls: [
      `Chasing 100% technique coverage is unrealistic — prioritize techniques relevant to your threat model/assets.`,
      `Mapping a detection to a tactic once and never revisiting as adversaries evolve.`,
      `Confusing tactics (goal) with techniques (method).`,
    ],
    why: `ATT&CK is the lingua franca of modern detection/hunting. "How do you measure detection coverage?" → map detections to ATT&CK and find the gaps.`,
    keyPoints: [
      "ATT&CK = adversary tactics (why) + techniques (how), real-world.",
      "Map detections to it to find and prioritize coverage gaps.",
      "Shared vocabulary for detection, hunting, purple teaming.",
    ],
    references: [
      { title: "MITRE ATT&CK — Enterprise matrix", url: "https://attack.mitre.org/matrices/enterprise/" },
      { title: "MITRE — ATT&CK Navigator (coverage mapping)", url: "https://mitre-attack.github.io/attack-navigator/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Great detection programs speak a common language of adversary behavior.`,
    concept: `<b>MITRE ATT&CK</b> is a knowledge base of real-world adversary <b>tactics and techniques</b> (TTPs). Mapping detections to ATT&CK shows coverage gaps and standardizes how teams describe threats.`,
    task: `Your detection team wants a standard way to chart which adversary behaviors they can and can't detect, and to describe an intrusion in shared terms (e.g. "T1059 into T1003"). Which resource is built for that?`,
    options: [
      "The OWASP Top 10 web-app risk list",
      "MITRE ATT&CK — a knowledge base of adversary tactics and techniques you map detections against to find coverage gaps",
      "The CVSS scoring scale for vulnerabilities",
      "A list of well-known TCP/UDP port numbers",
    ],
    answer: 1,
    explanation: "Charting detection coverage by adversary behavior and using shared technique IDs is exactly what MITRE ATT&CK provides: a catalog of real-world tactics (the goal) and techniques (the method) that teams map detections onto to expose gaps. The OWASP Top 10 ranks web-app risks, CVSS scores vulnerability severity, and a port list is just service numbers — none describe attacker TTPs for coverage mapping.",
    hints: ["You need a taxonomy of attacker behavior, not of vulnerabilities or ports.", "Tactics (why) and techniques (how), with IDs like T1059."],
    solutionText: "MITRE ATT&CK — a knowledge base of adversary tactics and techniques you map detections against to find coverage gaps",
  },
  {
    id: "n64", world: "w14", title: "Tune the Noise", xp: 100, kind: "quiz",
    deepDive: `Detections are judged by their error rates. A <b>false positive</b> (benign flagged as malicious) wastes analyst time; too many cause <b>alert fatigue</b>, so real alerts get ignored. A <b>false negative</b> (missed real attack) is the silent killer. Tuning raises <b>signal-to-noise</b> — better thresholds, allowlists, enrichment — without over-tuning into misses.
<pre>Precision = TP / (TP + FP)   Recall = TP / (TP + FN)</pre>`,
    examples: [
      `<b>Fatigue:</b> a rule firing 500×/day (almost all benign) gets muted — then misses the real one.`,
      `<b>Tune:</b> add context (asset value, user baseline), allowlist known-good, raise the bar precisely.`,
    ],
    pitfalls: [
      `Over-tuning to kill false positives creates false negatives (missed attacks) — balance precision and recall.`,
      `"More alerts = safer" is false — noise hides signal.`,
      `No feedback loop from analysts means noisy rules never improve.`,
    ],
    why: `Alert tuning/triage is half of detection engineering. Knowing FP/FN trade-offs (precision vs recall) and alert fatigue is exactly the SOC maturity interviewers probe.`,
    keyPoints: [
      "False positives cause fatigue; false negatives are missed attacks.",
      "Tune for signal-to-noise; balance precision vs recall.",
      "Use analyst feedback to improve rules continuously.",
    ],
    references: [
      { title: "MITRE — Alert triage / detection engineering", url: "https://center-for-threat-informed-defense.github.io/summiting-the-pyramid/" },
      { title: "Elastic — Tuning detection rules", url: "https://www.elastic.co/guide/en/security/current/rules-ui-management.html" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Alert fatigue gets breaches missed. Tuning is half of detection engineering.`,
    concept: `A <b>false positive</b> is a benign event flagged as malicious. Too many cause <b>alert fatigue</b>, so real alerts get ignored. Tuning (better thresholds, allowlists, enrichment) raises signal-to-noise. Beware over-tuning into <b>false negatives</b> (missed real attacks).`,
    task: `One detection rule fires 500 times a day and roughly 498 are benign. Your analysts are stretched thin. What's the biggest risk of leaving it as-is?`,
    options: [
      "It will speed up every other detection rule",
      "Alert fatigue: analysts start tuning out the rule and miss the two real hits buried in the noise",
      "Nothing — more alerts always means more safety",
      "It will automatically lower the severity of every other alert",
    ],
    answer: 1,
    explanation: "When a rule buries two true positives under 498 benign ones every day, overloaded analysts start ignoring it and the genuine detections get lost — that's alert fatigue, the real danger of a noisy rule. High alert volume doesn't make the system faster or safer and has no effect on encryption or other rules' severity; the fix is tuning for signal-to-noise.",
    hints: ["What happens to humans drowning in mostly-benign alerts?", "The cost isn't performance — it's the real hit that gets ignored."],
    solutionText: "Alert fatigue: analysts start tuning out the rule and miss the two real hits buried in the noise",
  },
  {
    id: "n65", world: "w14", title: "Portable Rules: Sigma", xp: 100, kind: "quiz",
    deepDive: `<b>Sigma</b> is a vendor-neutral, YAML-based format for detection rules. You write the logic once and <b>convert</b> it to each backend's query language (Splunk SPL, Microsoft KQL, Elastic, etc.) — avoiding lock-in and enabling community sharing of detections.
<p>Think of it as "the Snort/YARA of SIEM logs": a common grammar for log-based detections.</p>`,
    examples: [
      `<b>Write once, run anywhere:</b> a Sigma rule for suspicious PowerShell converts to SPL and KQL.`,
      `<b>Share:</b> the SigmaHQ repo publishes community detections you can import and tune.`,
    ],
    pitfalls: [
      `Converted rules still need field mapping to your schema (ECS/OCSF) and local tuning.`,
      `A rule that's portable isn't automatically low-noise — tune per environment.`,
      `Sigma covers log-based detection; network/file detections use Snort/Suricata/YARA.`,
    ],
    why: `Detection-as-code and portability are modern SOC practice. "What's Sigma?" → vendor-neutral detection rules convertible to any SIEM — is the expected answer.`,
    keyPoints: [
      "Sigma = vendor-neutral YAML detection rules.",
      "Convert to SPL/KQL/Elastic; share via SigmaHQ.",
      "Still map fields to your schema and tune locally.",
    ],
    references: [
      { title: "SigmaHQ — Detection rules", url: "https://github.com/SigmaHQ/sigma" },
      { title: "Sigma — Documentation", url: "https://sigmahq.io/docs/guide/getting-started.html" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
    ],
    story: `Write a detection once, run it on any SIEM.`,
    concept: `<b>Sigma</b> is a vendor-agnostic, YAML-based format for detection rules. You author logic once and convert it to each backend's query language (Splunk SPL, KQL, Elastic, etc.) — avoiding lock-in and enabling sharing.`,
    task: `Your team is switching SIEMs and doesn't want to rewrite every detection in the new vendor's query language, and also wants to share rules with the wider community. Which approach fits?`,
    options: [
      "Store the raw logs in an encrypted archive",
      "Author detections in Sigma — a vendor-neutral YAML format you convert into each SIEM's native query language",
      "Add more log collectors behind a load balancer",
      "Rotate the SIEM's TLS certificates more often",
    ],
    answer: 1,
    explanation: "Writing detection logic once in Sigma's vendor-neutral YAML and converting it to Splunk SPL, KQL, Elastic, and so on is exactly what avoids rewrites on a SIEM migration and lets the community share rules. Encrypted log archives, more collectors, and certificate rotation are all unrelated to portable detection authoring.",
    hints: ["You want to write the detection once and translate it per backend.", "Think a vendor-neutral, shareable rule format."],
    solutionText: "Author detections in Sigma — a vendor-neutral YAML format you convert into each SIEM's native query language",
  },
  {
    id: "n66", world: "w14", title: "Behavior & Anomalies", xp: 100, kind: "quiz",
    deepDive: `Some attacks have no fixed signature but look <b>abnormal</b>. <b>UEBA</b> (User & Entity Behavior Analytics) baselines normal behavior per user/host and flags deviations:
<ul>
<li><b>Impossible travel</b> — logins from distant locations minutes apart.</li>
<li>Odd-hours access, first-time admin actions, sudden data-access spikes.</li>
</ul>
<p>It catches credential abuse and insider threats that signatures miss — at the cost of more tuning and false positives.</p>`,
    examples: [
      `<b>Impossible travel:</b> NYC login, then Singapore 5 minutes later → anomaly.`,
      `<b>Behavioral:</b> a service account suddenly interactive-logging-in at 3am.`,
    ],
    pitfalls: [
      `Behavioral models need a clean baseline — anomalies during the learning period poison it.`,
      `VPNs/travel/shared accounts generate benign "impossible travel" — enrich to cut false positives.`,
      `Anomaly ≠ malicious; it's a lead that needs investigation.`,
    ],
    why: `Signature vs behavioral detection (and UEBA/impossible travel) is a standard detection question. Knowing anomaly detection catches credential abuse signatures miss is the depth.`,
    keyPoints: [
      "UEBA baselines normal behavior and flags deviations.",
      "Catches credential abuse/insider threats signatures miss.",
      "Anomaly = lead, not verdict; needs a clean baseline + enrichment.",
    ],
    references: [
      { title: "Microsoft — UEBA in Sentinel", url: "https://learn.microsoft.com/en-us/azure/sentinel/identify-threats-with-entity-behavior-analytics" },
      { title: "MITRE ATT&CK — Valid Accounts (T1078)", url: "https://attack.mitre.org/techniques/T1078/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Some attacks have no signature — but they look abnormal.`,
    concept: `<b>UEBA</b> (User & Entity Behavior Analytics) baselines normal behavior and flags <b>deviations</b> — e.g., <b>impossible travel</b> (logins from two distant countries minutes apart), odd hours, or sudden data access spikes. It catches credential abuse that signatures miss.`,
    task: `An account signs in successfully from New York, then from Singapore five minutes later. No malware signature is involved. Which kind of detection flags this?`,
    options: [
      "A static signature match against a known-bad indicator",
      "Behavioral/anomaly detection — impossible travel, the kind UEBA performs",
      "A simple failed-login threshold rule",
      "A malware hash blocklist lookup",
    ],
    answer: 1,
    explanation: "There's no fixed indicator here — two valid logins are only suspicious because their locations are physically impossible minutes apart, which is a behavioral anomaly that UEBA catches by baselining normal behavior. A signature match or hash blocklist needs a known-bad artifact, and a failed-login threshold wouldn't trigger on two successful logins.",
    hints: ["Both logins succeeded and there's no known-bad artifact — so what makes it suspicious?", "Impossible travel is the classic example of this detection type."],
    solutionText: "Behavioral/anomaly detection — impossible travel, the kind UEBA performs",
  },
  {
    id: "n67", world: "w14", title: "Automate Response: SOAR", xp: 110, kind: "quiz",
    deepDive: `<b>SOAR</b> (Security Orchestration, Automation and Response) runs <b>playbooks</b> that automatically enrich alerts and take action — isolate a host, disable an account, block an IP, open a ticket. It slashes response time and <b>dwell time</b> (how long an attacker goes undetected/active).
<p>Automate the clear-cut, high-confidence actions; keep humans in the loop for ambiguous or destructive ones.</p>`,
    examples: [
      `<b>Playbook:</b> critical EDR alert → auto-enrich (threat intel, asset owner) → network-isolate host → create ticket.`,
      `<b>Gated action:</b> mass account disable requires analyst approval before executing.`,
    ],
    pitfalls: [
      `Over-automating destructive actions (mass isolation/disable) can cause self-inflicted outages — gate them.`,
      `Playbooks drift as tools change; test and version them.`,
      `Automating on low-confidence alerts amplifies false positives into real impact.`,
    ],
    why: `SOAR and reducing dwell time/MTTR are central to modern SOC operations. "What does SOAR add over a SIEM?" → automated enrichment + response playbooks is the answer.`,
    keyPoints: [
      "SOAR automates enrichment + response via playbooks.",
      "Cuts response time and attacker dwell time.",
      "Automate high-confidence actions; gate destructive ones.",
    ],
    references: [
      { title: "CrowdStrike — What is SOAR?", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/next-gen-siem/security-orchestration-automation-and-response-soar/" },
      { title: "Microsoft — Automation in Sentinel (SOAR)", url: "https://learn.microsoft.com/en-us/azure/sentinel/automation" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Detection is only half the job — response speed decides the damage.`,
    concept: `<b>SOAR</b> (Security Orchestration, Automation and Response) runs <b>playbooks</b> that automatically enrich alerts and take action (isolate a host, disable an account, block an IP), cutting response time and reducing <b>dwell time</b> — how long an attacker stays undetected.`,
    task: `Your SIEM raises good alerts, but analysts still manually enrich each one and click through consoles to isolate a host or disable an account, so response is slow. Which addition automates those steps?`,
    options: [
      "More log storage for the SIEM",
      "SOAR — playbooks that automatically enrich alerts and take response actions like isolating a host or disabling an account",
      "Faster CPUs for the SIEM servers",
      "A new encryption algorithm for the log pipeline",
    ],
    answer: 1,
    explanation: "The gap is automating enrichment and response, which is exactly what SOAR adds on top of a SIEM: playbooks that gather context and then act — isolate a host, disable an account, block an IP — cutting response and dwell time. More storage, faster CPUs, or a new cipher don't automate any analyst workflow.",
    hints: ["The SIEM already detects — what's missing is automatic action on the alert.", "Think playbooks that enrich and then respond."],
    solutionText: "SOAR — playbooks that automatically enrich alerts and take response actions like isolating a host or disabling an account",
  },

  {
    id: "cap14", world: "w14", title: "Capstone: Tune the Detection", xp: 180, kind: "quiz",
    story: `🏆 A noisy rule is drowning your analysts and missing the real hits. Fix it the right way.`,
    deepDive: `800 alerts/day with ~798 benign is alert fatigue — analysts tune it out and true positives slip through. The fix is tuning: add threshold/correlation conditions and context enrichment so it fires on the real pattern, and map it to MITRE ATT&CK for coverage. Deleting it loses the signal; blind auto-block on a noisy rule causes outages.`,
    why: `Detection engineering is as much about precision as coverage. Reducing false positives while preserving true positives (and mapping to ATT&CK) is the mature answer.`,
    keyPoints: ["High FP volume → alert fatigue → missed true positives.", "Tune with thresholds/correlation/enrichment; map to ATT&CK.", "Don't blind-auto-block a noisy rule or just delete it."],
    references: [
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — generic SIEM detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    concept: `Choose the best remediation for a noisy, low-precision rule.`,
    task: `A new rule fires 800 times a day, ~798 benign, and analysts now ignore it — the two real hits were missed. Best fix?`,
    options: [
      "Delete the rule entirely",
      "Add correlation/threshold conditions and enrichment so it fires on the real pattern, and map it to MITRE ATT&CK",
      "Raise its severity to critical so people pay attention",
      "Auto-block everything the rule matches",
    ],
    answer: 1,
    explanation: "The problem is precision, not existence or severity. Tuning with thresholds, correlation and context enrichment cuts the false positives while keeping the true positives, and ATT&CK mapping tracks coverage. Deleting it loses the detection; raising severity worsens fatigue; auto-blocking on a mostly-benign rule would cause outages.",
    hints: [],
    solutionText: "Add correlation/threshold conditions and enrichment so it fires on the real pattern, and map it to MITRE ATT&CK",
  },

  /* ================= W15: SECRETS MANAGEMENT ================= */
  {
    id: "n68", world: "w15", title: "Why a Vault", xp: 90, kind: "quiz",
    deepDive: `Secrets scattered across configs, code, CI variables, and chat are impossible to control or rotate. A <b>secrets manager / vault</b> (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault) centralizes them with <b>access control, auditing, encryption at rest, and rotation</b>, delivering them to apps at runtime.
<p>The goal: no long-lived secret sitting in a repo or image — fetch it, scoped and short-lived, when needed.</p>`,
    examples: [
      `<b>Runtime delivery:</b> the app requests the DB password from the vault at startup — nothing stored in the image.`,
      `<b>Auditability:</b> the vault logs who accessed which secret when — impossible with secrets in files.`,
    ],
    pitfalls: [
      `A vault concentrates risk — its own access policies and unseal/root keys must be tightly guarded.`,
      `Fetching a secret then caching it forever reintroduces sprawl — keep leases short.`,
      `Bootstrapping ("secret-zero": how the app authenticates to the vault) needs a secure method (workload identity).`,
    ],
    why: `"Why use a secrets manager over config files?" is a standard question. Centralized, access-controlled, audited, rotatable, runtime-delivered — is the answer.`,
    keyPoints: [
      "Centralize secrets with access control, audit, encryption, rotation.",
      "Deliver at runtime; no long-lived secrets in repos/images.",
      "Guard the vault's own access + solve secret-zero via workload identity.",
    ],
    references: [
      { title: "HashiCorp Vault — What is Vault?", url: "https://developer.hashicorp.com/vault/docs/what-is-vault" },
      { title: "AWS — Secrets Manager", url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `🔑 Secrets scattered across configs, code, and chat are a breach waiting to happen.`,
    concept: `A <b>secrets manager / vault</b> (HashiCorp Vault, AWS Secrets Manager, etc.) centralizes secrets with <b>access control, auditing, encryption, and rotation</b>, and hands them to apps at runtime — instead of hardcoding them in repos, images, or environment files.`,
    task: `Your app's database password currently lives in a committed config file, a CI variable, and two developers' laptops, and nobody can say who has accessed it. What does moving to a secrets manager buy you over that sprawl?`,
    options: [
      "It makes the password string longer and harder to guess",
      "One place that enforces access control, logs every access, encrypts at rest, rotates the secret, and delivers it at runtime",
      "Full-disk encryption on every server that reads the secret",
      "It removes the need for the app to authenticate at all",
    ],
    answer: 1,
    explanation: "The problem is sprawl with no control or visibility; a secrets manager fixes exactly that by centralizing the secret with access control, an audit log of who read it when, encryption at rest, rotation, and runtime delivery — so nothing durable sits in repos or laptops. It doesn't lengthen the password, isn't the same as disk encryption, and doesn't remove the need to authenticate (the app still proves identity to the vault).",
    hints: ["The pain points are 'scattered everywhere' and 'no idea who accessed it'.", "Think central control, audit trail, rotation, runtime delivery."],
    solutionText: "One place that enforces access control, logs every access, encrypts at rest, rotates the secret, and delivers it at runtime",
  },
  {
    id: "n69", world: "w15", title: "Rotate to Limit Damage", xp: 100, kind: "quiz",
    deepDive: `<b>Rotation</b> periodically replaces a secret's value, so a leaked credential is only useful until the next rotation — it caps the <b>blast radius over time</b>. Automated, scheduled rotation (ideally zero-downtime with overlapping validity) beats manual rotation that gets skipped.
<p>The strongest form is not rotating static secrets at all but issuing <b>short-lived dynamic</b> ones (next lesson).</p>`,
    examples: [
      `<b>Scheduled rotation:</b> a DB password auto-rotates every 30 days; a leaked copy dies at the next cycle.`,
      `<b>Zero-downtime:</b> issue new credential → deploy → revoke old, so nothing breaks mid-rotation.`,
    ],
    pitfalls: [
      `Rotating without updating every consumer causes outages — coordinate with an overlap window.`,
      `Manual rotation doesn't scale and gets skipped under pressure — automate it.`,
      `Rotation doesn't help if the secret is still over-shared — pair with least privilege.`,
    ],
    why: `"Why rotate secrets?" → limit the useful life of a leaked credential. Mentioning zero-downtime overlap and dynamic secrets shows operational depth.`,
    keyPoints: [
      "Rotation caps a leaked secret's useful lifetime.",
      "Automate on a schedule; zero-downtime via overlap-then-revoke.",
      "Short-lived dynamic secrets are stronger than static+rotation.",
    ],
    references: [
      { title: "AWS — Rotate secrets", url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html" },
      { title: "NIST SP 800-57 — Key management (lifecycle)", url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `Even well-stored secrets should not live forever.`,
    concept: `Regular <b>rotation</b> limits the <b>blast radius</b> of a leaked credential — a stolen secret is only useful until it's rotated. Short-lived / <b>dynamic secrets</b> (generated per-session, auto-expiring) are even stronger than long-lived static ones.`,
    task: `A credential you store gets copied by an attacker at some unknown point. How does rotating it on a regular schedule reduce the harm, even if you never notice the theft?`,
    options: [
      "Rotation uses more storage, which slows the attacker down",
      "Each rotation invalidates the old value, so a stolen copy only works until the next rotation — capping its useful lifetime",
      "Rotation is cosmetic and has no security effect",
      "Rotation makes every login slower, frustrating the attacker",
    ],
    answer: 1,
    explanation: "Rotation periodically replaces the secret's value, so even an undetected stolen copy stops working at the next cycle — it caps the window a leaked credential is useful and shrinks the blast radius over time. It isn't about storage, isn't cosmetic, and doesn't slow logins; short-lived dynamic secrets push the same idea further.",
    hints: ["What happens to an old copied value once the secret is replaced?", "Think about shrinking the window a leaked credential stays usable."],
    solutionText: "Each rotation invalidates the old value, so a stolen copy only works until the next rotation — capping its useful lifetime",
  },
  {
    id: "n70", world: "w15", title: "Dynamic Secrets", xp: 100, kind: "quiz",
    deepDive: `<b>Dynamic secrets</b> are generated <b>on demand</b>, scoped to the caller, and <b>auto-expire</b> after a short TTL (e.g., a 15-minute database credential per request). There's no long-lived secret to steal, and access is automatically revoked when the lease ends.
<p>This is the end state of good secret management — closely related to short-lived cloud creds via <b>OIDC/workload identity</b>.</p>`,
    examples: [
      `<b>DB creds on demand:</b> Vault generates a unique 15-minute DB user per app instance.`,
      `<b>Cloud equivalent:</b> OIDC-federated short-lived role credentials instead of static access keys.`,
    ],
    pitfalls: [
      `Dynamic secrets need backend integration (DB/cloud) and lease management — more setup than static.`,
      `Too-short TTLs can cause churn/failures under load; tune leases.`,
      `You still must secure the initial auth to the issuer (secret-zero).`,
    ],
    why: `Dynamic/short-lived secrets are the modern best practice. "What's better than rotating static secrets?" → generate short-lived ones so there's nothing durable to steal.`,
    keyPoints: [
      "Dynamic secrets are on-demand, scoped, auto-expiring.",
      "Nothing long-lived to steal; access auto-revoked at lease end.",
      "Cloud analog: OIDC/workload-identity short-lived creds.",
    ],
    references: [
      { title: "HashiCorp Vault — Dynamic secrets", url: "https://developer.hashicorp.com/vault/docs/secrets/databases" },
      { title: "AWS — IAM roles (temporary credentials)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `The modern pattern: don't hand out standing credentials at all.`,
    concept: `<b>Dynamic secrets</b> are generated on demand, scoped, and <b>auto-expire</b> after a short TTL (e.g., a 15-minute database credential per request). There's no long-lived secret to steal, and access is automatically revoked.`,
    task: `To eliminate standing database credentials entirely, your platform issues each app instance a unique database login that is created when requested and automatically expires 15 minutes later. What is this pattern called?`,
    options: [
      "A permanent credential shared by all services",
      "Dynamic secrets — on-demand, scoped, short-lived credentials that auto-expire",
      "A secret printed to the application logs for convenience",
      "A static password baked into the container image",
    ],
    answer: 1,
    explanation: "Generating a unique, caller-scoped credential on demand that auto-expires after a short TTL is the definition of dynamic secrets — there's no long-lived value to steal and access is revoked automatically when the lease ends. A shared permanent credential, a logged secret, and an image-baked password are all the standing-secret anti-patterns dynamic secrets replace.",
    hints: ["Created when requested, gone 15 minutes later — what property is that?", "Nothing durable exists to steal."],
    solutionText: "Dynamic secrets — on-demand, scoped, short-lived credentials that auto-expire",
  },
  {
    id: "n71", world: "w15", title: "A Key Just Leaked", xp: 110, kind: "quiz",
    deepDive: `Treat any exposed secret as <b>compromised</b>. Correct order: <b>revoke/disable</b> it immediately (so the old value stops working), then <b>rotate/replace</b>, then <b>investigate</b> logs for misuse. Deleting the commit alone is useless — it's already in git history, forks, and scraper caches the instant it's public.`,
    examples: [
      `<b>Leaked AWS key in a public repo:</b> disable the key in IAM now, issue a new one, then review CloudTrail for abuse.`,
      `<b>Automate:</b> wire secret-scanner alerts to an auto-revoke workflow for instant response.`,
    ],
    pitfalls: [
      `"I force-pushed to remove it" is not remediation — the secret was scraped; revoke it.`,
      `Rotating without revoking leaves the old value valid in parallel.`,
      `Skipping the log review misses that it may already have been used.`,
    ],
    why: `"A credential just leaked — what now?" is a very common incident question. Revoke → rotate → investigate (assume compromise) is the answer that shows IR instinct.`,
    keyPoints: [
      "Exposed = compromised: revoke immediately.",
      "Order: revoke → rotate → investigate usage.",
      "Deleting the commit doesn't help; automate revoke on detection.",
    ],
    references: [
      { title: "GitHub — Remediating a leaked secret", url: "https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/remediating-a-leaked-secret" },
      { title: "AWS — What to do if you expose an access key", url: "https://repost.aws/knowledge-center/compromised-credentials-iam-user" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `An AWS key appears in a public commit. What's the correct first move?`,
    concept: `Treat any exposed secret as <b>compromised</b>: <b>revoke/disable it immediately</b> (so the old value is dead), then rotate/replace, then review logs for misuse. Deleting the commit alone is useless — it's already in git history, forks, and caches.`,
    task: `A developer accidentally pushes a live AWS access key to a public repo. What's the correct first move?`,
    options: [
      "Delete the commit and assume the key is safe again",
      "Revoke/disable the key immediately, then issue a replacement and review logs for misuse",
      "Rename the repository to hide it",
      "Make the repo private but keep using the same key",
    ],
    answer: 1,
    explanation: "A secret is scraped by bots within seconds of going public, so treat it as compromised: disable the old value first so it stops working, then rotate to a new key, then review CloudTrail for any abuse. Deleting the commit, renaming, or flipping the repo to private all leave the already-copied key valid.",
    hints: ["The key was almost certainly scraped the instant it went public.", "Make the exposed value stop working before anything else."],
    solutionText: "Revoke/disable the key immediately, then issue a replacement and review logs for misuse",
  },
  {
    id: "n72", world: "w15", title: "Keep Them Out of Git", xp: 100, kind: "quiz",
    deepDive: `The cheapest leak to prevent is the one never committed. Stop secrets at the source:
<ul>
<li><b>Pre-commit secret scanning</b> (gitleaks, trufflehog) blocks the commit locally.</li>
<li><b>Push protection</b> (GitHub) blocks the push server-side.</li>
<li><code>.gitignore</code> for <code>.env</code>/key files; <code>git-secrets</code> hooks.</li>
</ul>
<p>Once a secret is committed it lives in <b>git history</b> forever (and in forks/clones) unless history is rewritten — and it must be <b>rotated</b> regardless.</p>`,
    examples: [
      `<b>Shift left:</b> a pre-commit hook rejects an <code>AKIA…</code> key before it's ever committed.`,
      `<b>Defense in depth:</b> pre-commit + server-side push protection + CI secret scan.`,
    ],
    pitfalls: [
      `A secret already in history isn't fixed by deleting the latest file — rewrite history AND rotate.`,
      `Pattern scanners miss high-entropy/opaque secrets — combine with entropy detection.`,
      `Example/test keys cause false positives — allowlist them so the gate stays trusted.`,
    ],
    why: `"How do you stop secrets leaking into the repo?" → pre-commit + push protection + .gitignore, and rotate anything that slipped in. Knowing history is forever is the key nuance.`,
    keyPoints: [
      "Block at commit/push with scanners; .gitignore env/key files.",
      "Committed = in history/forks forever → rewrite AND rotate.",
      "Combine regex + entropy; allowlist examples.",
    ],
    references: [
      { title: "GitHub — Push protection", url: "https://docs.github.com/en/code-security/secret-scanning/push-protection-for-repositories-and-organizations" },
      { title: "gitleaks", url: "https://github.com/gitleaks/gitleaks" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `The cheapest leak to prevent is the one that never gets committed.`,
    concept: `Prevent secrets entering source control with <b>pre-commit secret scanning</b> (gitleaks, trufflehog), <code>.gitignore</code> for env files, and server-side push protection. Remember: once committed, a secret lives in <b>git history</b> forever unless history is rewritten — and it should be rotated anyway.`,
    task: `You want to stop secrets from ever landing in the repo in the first place, knowing that once committed they live in history and forks forever. Which approach works best?`,
    options: [
      "Trust developers to remember not to commit secrets",
      "Pre-commit secret scanning plus server-side push protection, with .gitignore for env/key files",
      "Commit the secrets but write them in lowercase",
      "Keep the secrets in the README so they're easy to find",
    ],
    answer: 1,
    explanation: "Because a committed secret persists in history, forks, and clones, the cheapest fix is to block it before it ever lands: a pre-commit scanner (gitleaks/trufflehog) stops it locally, push protection catches it server-side, and .gitignore keeps env/key files out entirely. Relying on memory fails eventually, and lowercasing or putting secrets in the README still commits them.",
    hints: ["The goal is to block the secret before the commit or push succeeds.", "Combine a local scanner, a server-side gate, and ignoring env files."],
    solutionText: "Pre-commit secret scanning plus server-side push protection, with .gitignore for env/key files",
  },

  {
    id: "cap15", world: "w15", title: "Capstone: Contain the Leak", xp: 180, kind: "quiz",
    story: `🏆 A live cloud API key is sitting in a public repo's history. Order your response.`,
    deepDive: `A secret pushed to a public repo is compromised the instant it lands — and git history keeps it even if you delete the file. Revoke/rotate the key immediately, audit its usage for abuse, then purge history and add pre-commit secret scanning + push protection to prevent recurrence.`,
    why: `"A key leaked — what now?" tests whether you treat it as already-compromised and act in the right order: revoke first, investigate, then prevent.`,
    keyPoints: ["Public = compromised now; history persists after a file delete.", "Revoke/rotate first, then audit for misuse.", "Prevent recurrence: secret scanning + push protection."],
    references: [
      { title: "GitHub — Removing sensitive data", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    concept: `Pick the correct, correctly-ordered response to a leaked live key.`,
    task: `A live cloud API key is found committed in a public repo's history. Best response?`,
    options: [
      "Delete the file in a new commit and move on",
      "Revoke/rotate the key immediately, audit its usage for abuse, then purge history and add pre-commit secret scanning + push protection",
      "Make the repo private and keep using the key",
      "Email the owner to be more careful next time",
    ],
    answer: 1,
    explanation: "The key is compromised the moment it's public, and git history retains it after a file delete, so revoke/rotate first, then investigate whether it was used maliciously, then clean history and add scanning + push protection to stop it happening again. Deleting the file or flipping the repo private does not un-leak the secret.",
    hints: [],
    solutionText: "Revoke/rotate the key immediately, audit its usage for abuse, then purge history and add pre-commit secret scanning + push protection",
  },

  /* ================= W16: INCIDENT RESPONSE & FORENSICS ================= */
  {
    id: "n73", world: "w16", title: "The IR Lifecycle", xp: 100, kind: "quiz",
    deepDive: `The <b>NIST SP 800-61</b> incident response lifecycle has four phases:
<pre>1. Preparation
2. Detection & Analysis
3. Containment, Eradication & Recovery
4. Post-Incident Activity (lessons learned)</pre>
<p><b>Preparation</b> (plans, tooling, access, runbooks, backups) done <i>before</i> an incident is what makes the rest work under pressure. The cycle feeds back: lessons learned improve preparation.</p>`,
    examples: [
      `<b>Preparation pays off:</b> having IR playbooks, logging, and backups ready turns chaos into a process.`,
      `<b>SANS variant:</b> PICERL — Prepare, Identify, Contain, Eradicate, Recover, Lessons Learned.`,
    ],
    pitfalls: [
      `Skipping preparation means improvising mid-breach — the worst time to build process.`,
      `Jumping straight to eradication (wipe/rebuild) before analysis destroys evidence and understanding.`,
      `No post-incident review → the same incident recurs.`,
    ],
    why: `The IR lifecycle is foundational — "walk me through your IR process" expects these phases, with Preparation first and Lessons Learned feeding back.`,
    keyPoints: [
      "NIST phases: Preparation → Detection&Analysis → Containment/Eradication/Recovery → Post-Incident.",
      "Preparation (done before) makes the rest work.",
      "Lessons learned loop back into preparation.",
    ],
    references: [
      { title: "NIST SP 800-61r2 — Computer Security Incident Handling", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
      { title: "SANS — Incident Handler's Handbook (PICERL)", url: "https://www.sans.org/white-papers/33901/" },
    ],
    story: `🧭 Under pressure, a process keeps you from making it worse.`,
    concept: `The <b>NIST incident response lifecycle</b>: <b>Preparation → Detection &amp; Analysis → Containment, Eradication &amp; Recovery → Post-Incident Activity</b> (lessons learned). Preparation (plans, tooling, access) done <i>before</i> an incident is what makes the rest work.`,
    task: `You're building your team's incident-response runbook and must order its phases so you're ready before trouble and improving after it. Which sequence follows the NIST lifecycle?`,
    options: [
      "Recovery → Detection → Preparation → Containment",
      "Preparation → Detection & Analysis → Containment/Eradication/Recovery → Post-Incident",
      "Containment → Preparation → Detection → Recovery",
      "Detection & Analysis → Recovery → Preparation → Containment",
    ],
    answer: 1,
    explanation: "The NIST SP 800-61 lifecycle runs Preparation first (plans, tooling, backups set up before anything happens), then Detection & Analysis, then Containment/Eradication/Recovery, then Post-Incident lessons learned that feed back into Preparation. The other sequences put recovery or containment before you've even prepared or detected, which can't work.",
    hints: ["What must be in place before an incident ever starts?", "Lessons learned belong at the end and loop back to the start."],
    solutionText: "Preparation → Detection & Analysis → Containment/Eradication/Recovery → Post-Incident",
  },
  {
    id: "n74", world: "w16", title: "Contain Before Eradicate", xp: 100, kind: "quiz",
    deepDive: `<b>Containment</b> (isolate the host, disable the account, block the C2) comes <b>before eradication</b> (remove malware, rebuild). Containing first stops the spread and <b>preserves evidence</b>; eradicating prematurely destroys forensics and can tip off a sophisticated attacker to burn access or detonate.
<p>Capture <b>volatile evidence</b> (memory) during/just after containment, before wiping.</p>`,
    examples: [
      `<b>Right order:</b> network-isolate the compromised server (contain) → image memory/disk → then wipe/rebuild (eradicate) → restore (recover).`,
      `<b>Short vs long containment:</b> quick isolation now, then a planned fuller containment.`,
    ],
    pitfalls: [
      `Wiping first destroys the evidence you need to understand scope and root cause.`,
      `Noisy containment can alert an advanced adversary — coordinate timing for sophisticated intrusions.`,
      `Over-containment of critical prod can be worse than the incident — weigh business impact.`,
    ],
    why: `"Contain or eradicate first, and why?" is a staple IR question. Contain-first (stop spread, preserve evidence) weighed against business impact is the expected answer.`,
    keyPoints: [
      "Contain before eradicate: stop spread, preserve evidence.",
      "Capture volatile memory before wiping.",
      "Weigh business impact; mind tipping off the adversary.",
    ],
    references: [
      { title: "NIST SP 800-61r2 — Containment/Eradication/Recovery", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
      { title: "CISA — Incident response playbooks", url: "https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks" },
    ],
    story: `Order of operations in a live incident matters enormously.`,
    concept: `<b>Containment</b> (isolate the host, disable the account, block the C2) comes <b>before eradication</b> (remove malware, rebuild). Containing first stops the bleeding and spread while you still preserve evidence; eradicating prematurely can tip off the attacker and destroy forensics.`,
    task: `You discover a server that an attacker is actively using right now. Before you clean or rebuild it, what should you do first?`,
    options: [
      "Wipe and rebuild it immediately to remove the malware",
      "Contain it — isolate/segment it to stop the spread while preserving evidence",
      "Shut down the entire data center",
      "Wait until the next scheduled maintenance window",
    ],
    answer: 1,
    explanation: "Containment comes before eradication: isolating the server halts lateral spread and C2 while keeping the memory and disk evidence intact for analysis. Wiping and rebuilding first destroys the forensics you need and can tip off a sophisticated attacker; shutting down the whole data center is disproportionate; and waiting lets the intrusion continue.",
    hints: ["Stop the bleeding and keep the evidence before you clean up.", "Which step precedes eradication in the IR lifecycle?"],
    solutionText: "Contain it — isolate/segment it to stop the spread while preserving evidence",
  },
  {
    id: "n75", world: "w16", title: "Chain of Custody", xp: 100, kind: "quiz",
    deepDive: `<b>Chain of custody</b> documents who collected/handled each piece of evidence, when, and how — proving it wasn't altered (critical if it reaches court). The technical backbone is a cryptographic <b>hash</b> (SHA-256) taken at collection and re-verified later; always work from a <b>forensic copy</b>, never the original.
<pre>hash(image) at collection == hash(image) now  -> integrity proven</pre>`,
    examples: [
      `<b>Prove integrity:</b> record the disk image's SHA-256 at acquisition; re-hash before analysis to show it's unchanged.`,
      `<b>Documentation:</b> timestamped log of every handoff and action on the evidence.`,
    ],
    pitfalls: [
      `Analyzing the original instead of a verified copy contaminates evidence.`,
      `Gaps in the custody log (unaccounted handoffs) can make evidence inadmissible.`,
      `Using a broken hash (MD5) for legal integrity — prefer SHA-256.`,
    ],
    why: `Evidence handling / chain of custody is core forensics and a common IR question. Hash-at-collection + work-on-copies + documented handoffs is the expected answer.`,
    keyPoints: [
      "Chain of custody proves evidence integrity and handling.",
      "Hash at collection (SHA-256), re-verify; work on copies.",
      "Document every handoff; gaps can void admissibility.",
    ],
    references: [
      { title: "NIST SP 800-86 — Forensics into IR", url: "https://csrc.nist.gov/pubs/sp/800/86/final" },
      { title: "SANS — Digital forensics", url: "https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting/" },
      { title: "NIST SP 800-61r2 — Incident Handling Guide", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    story: `Evidence that can't be trusted is useless — especially if it ends up in court.`,
    concept: `<b>Chain of custody</b> documents who collected/handled evidence, when, and how, and proves it wasn't altered — typically by recording cryptographic <b>hashes</b> (e.g., SHA-256) of images at collection and verifying them later. Always work from a <b>copy</b>, never the original.`,
    task: `An incident may go to court, so you must be able to prove later that the disk image you collected hasn't been altered since collection. How do you establish that?`,
    options: [
      "Rely on the analyst's memory that nothing changed",
      "Record a cryptographic hash (e.g. SHA-256) of the image at collection and re-verify it later",
      "Rename the image file to include the date",
      "Store the only copy on the compromised host itself",
    ],
    answer: 1,
    explanation: "Hashing the image at the moment of collection and re-computing that hash later proves integrity: if the two match, the evidence is unchanged — the technical backbone of chain of custody, where you always work from a verified copy, never the original. Memory isn't verifiable, a filename proves nothing, and keeping the sole copy on the compromised host risks contamination or loss.",
    hints: ["What mathematical fingerprint changes if even one byte is altered?", "Capture it at collection, then compare later."],
    solutionText: "Record a cryptographic hash (e.g. SHA-256) of the image at collection and re-verify it later",
  },
  {
    id: "n76", world: "w16", title: "Order of Volatility", xp: 110, kind: "quiz",
    deepDive: `Collect the most <b>ephemeral</b> evidence first, before it vanishes. The <b>order of volatility</b> (RFC 3227):
<pre>1. CPU registers/cache  2. RAM (processes, connections, keys)
3. Disk  4. Remote logs/archives  5. Physical config/backups</pre>
<p>Pulling the plug or imaging disk first destroys live memory evidence — running malware, network connections, and encryption keys that may never touch disk.</p>`,
    examples: [
      `<b>Memory first:</b> capture RAM (volatile) before disk — it holds live process/network/key artifacts.`,
      `<b>Fileless malware:</b> may exist only in memory, so a disk-only image misses it entirely.`,
    ],
    pitfalls: [
      `Powering off or reimaging disk first destroys volatile memory evidence forever.`,
      `Running lots of tools on the live host changes its state — minimize footprint, document actions.`,
      `Clock skew across systems scrambles correlation — record and normalize time.`,
    ],
    why: `Order of volatility (RFC 3227) is a classic forensics question. "Capture RAM before disk" and knowing fileless malware lives in memory is the depth.`,
    keyPoints: [
      "Collect most-volatile first: memory before disk before archives.",
      "Fileless threats live in RAM — don't power off first.",
      "Minimize footprint on the live host; document everything.",
    ],
    references: [
      { title: "RFC 3227 — Evidence collection & archiving", url: "https://datatracker.ietf.org/doc/html/rfc3227" },
      { title: "NIST SP 800-86 — Forensic techniques", url: "https://csrc.nist.gov/pubs/sp/800/86/final" },
      { title: "NIST SP 800-61r2 — Incident Handling Guide", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    story: `Collect the evidence that disappears fastest, first.`,
    concept: `<b>Order of volatility</b>: capture the most ephemeral data first — CPU registers/cache, then <b>RAM</b> (running processes, network connections, keys), then disk, then logs/archives. Pulling the plug or imaging disk first destroys volatile memory evidence forever.`,
    task: `You arrive at a live, compromised machine that's still powered on and must collect evidence. According to order of volatility, what do you capture first?`,
    options: [
      "Archived off-site backups",
      "Volatile memory (RAM) — running processes, network connections, and keys",
      "A full disk image",
      "Printed documentation and config binders",
    ],
    answer: 1,
    explanation: "Order of volatility says collect the most ephemeral data first, and RAM disappears the instant the machine loses power — it holds live processes, network connections, and keys, including fileless malware that may never touch disk. Disk images and archives persist and can be collected afterward; printed docs aren't volatile at all. Imaging disk or pulling the plug first would destroy the memory evidence.",
    hints: ["What's gone the moment the machine powers off?", "Fileless malware may live only in RAM."],
    solutionText: "Volatile memory (RAM) — running processes, network connections, and keys",
  },
  {
    id: "n77", world: "w16", title: "Measure the Response", xp: 100, kind: "quiz",
    deepDive: `IR effectiveness is measured in time:
<ul>
<li><b>Dwell time</b> — how long the attacker was present before detection.</li>
<li><b>MTTD</b> — mean time to detect; <b>MTTR</b> — mean time to respond/remediate.</li>
</ul>
<p>Lower is better — reducing dwell time directly shrinks the damage an intruder can do. These metrics justify investment in detection and automation (SOAR).</p>`,
    examples: [
      `<b>Dwell time:</b> breach on day 1, detected day 30 → 30-day dwell (industry historically measured in weeks/months).`,
      `<b>Drive improvement:</b> faster detection (better rules) + faster response (SOAR) cut dwell/MTTR.`,
    ],
    pitfalls: [
      `Optimizing MTTR by closing tickets fast (not actually resolving) games the metric.`,
      `Ignoring dwell time makes a "contained quickly" story hide months of prior access.`,
      `Metrics without context (severity, asset) mislead.`,
    ],
    why: `Dwell time / MTTD / MTTR are the KPIs leadership asks about. Knowing dwell time = undetected attacker residence, and that reducing it limits damage, is the point.`,
    keyPoints: [
      "Dwell time = attacker's undetected residence time.",
      "MTTD/MTTR measure detect/respond speed; lower is better.",
      "These metrics justify detection + SOAR investment.",
    ],
    references: [
      { title: "Mandiant M-Trends (dwell time reporting)", url: "https://www.mandiant.com/m-trends" },
      { title: "NIST SP 800-61r2 — Incident handling", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    story: `You can't improve what you don't measure.`,
    concept: `<b>Dwell time</b> is how long an attacker is present before detection; <b>MTTD/MTTR</b> are mean time to detect/respond. Lower is better — reducing dwell time shrinks the damage an intruder can do. These metrics drive detection-engineering and IR investment.`,
    task: `A breach began on day 1 but your team didn't notice the intruder until day 30. The metric describing that 30-day undetected window is called:`,
    options: [
      "The time a backup job takes to complete",
      "Dwell time — how long an attacker is present before detection",
      "The TTL of a DNS record",
      "The lifetime of a firewall rule",
    ],
    answer: 1,
    explanation: "The gap between the attacker's arrival and the moment you detect them is dwell time; shrinking it directly limits how much damage an intruder can do, which is why detection and SOAR investment target it. A backup duration, a DNS TTL, and a firewall rule's lifetime are unrelated timing values.",
    hints: ["It measures the attacker's undetected residence in your environment.", "Lower is better — less time means less damage."],
    solutionText: "Dwell time — how long an attacker is present before detection",
  },
  {
    id: "n78", world: "w16", title: "Learn From It", xp: 100, kind: "quiz",
    deepDive: `The incident isn't over when the fire's out. <b>Post-incident activity</b> — a <b>blameless post-mortem</b> — finds the <b>root cause</b> and turns it into concrete improvements (new detections, hardening, process fixes) that feed back into Preparation. <b>Tabletop exercises</b> rehearse the plan before a real incident.
<p>Blameless = focus on systems/process, not individuals, so people share facts openly.</p>`,
    examples: [
      `<b>Root-cause → action:</b> "phishing bypassed MFA" → roll out phishing-resistant FIDO2 + a new detection.`,
      `<b>Tabletop:</b> walk through a ransomware scenario to find gaps before it's real.`,
    ],
    pitfalls: [
      `Blame culture makes people hide facts — keep it blameless to learn the truth.`,
      `A post-mortem with no owned, tracked action items changes nothing.`,
      `Skipping lessons-learned guarantees the same incident recurs.`,
    ],
    why: `Post-incident review / blameless post-mortems are a maturity marker. "What happens after containment?" → root-cause + tracked improvements feeding back into prep.`,
    keyPoints: [
      "Blameless post-mortem → root cause → tracked improvements.",
      "Feeds back into Preparation; tabletops rehearse the plan.",
      "Blameless culture surfaces the real facts.",
    ],
    references: [
      { title: "Google SRE — Postmortem culture", url: "https://sre.google/sre-book/postmortem-culture/" },
      { title: "NIST SP 800-61r2 — Post-incident activity", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    story: `The incident isn't over when the fire's out.`,
    concept: `<b>Post-incident activity</b> — a blameless <b>post-mortem / lessons-learned</b> — identifies root cause and concrete improvements (new detections, hardening, process fixes) and feeds them back into Preparation. <b>Tabletop exercises</b> rehearse the plan before a real incident.`,
    task: `The fire is out and systems are restored. A teammate asks why you'd still spend time on a formal post-incident review. What's its main goal?`,
    options: [
      "To assign blame to whoever caused the incident",
      "To find the root cause and turn it into concrete improvements that feed back into preparation",
      "To delete all the logs so the incident is closed",
      "To move on and forget it happened as quickly as possible",
    ],
    answer: 1,
    explanation: "A blameless post-mortem exists to uncover the root cause and convert it into tracked improvements — new detections, hardening, process fixes — that strengthen the Preparation phase so the same incident doesn't recur. Blaming individuals suppresses the facts, deleting logs destroys evidence, and forgetting guarantees a repeat.",
    hints: ["It's blameless and forward-looking, not about fault.", "Where in the lifecycle do its outputs feed back?"],
    solutionText: "To find the root cause and turn it into concrete improvements that feed back into preparation",
  },

  {
    id: "cap16", world: "w16", title: "Capstone: First Moves", xp: 180, kind: "quiz",
    story: `🏆 An actively compromised server is beaconing to C2. What do you do first — and what must you not destroy?`,
    deepDive: `NIST IR order is Preparation → Detection & Analysis → <b>Containment</b> → Eradication → Recovery → Post-Incident. First move on a live compromise: contain (isolate/segment) to stop spread, while preserving volatile evidence (memory, live connections) for analysis. Wiping or powering off immediately destroys the evidence you need.`,
    why: `"You found an active compromise — go" checks whether you contain-before-eradicate and preserve volatile data rather than panic-wiping.`,
    keyPoints: ["Contain (isolate) before eradicate.", "Preserve volatile evidence: RAM, connections, before shutdown.", "Follow the NIST lifecycle, don't skip to reimage."],
    references: [
      { title: "NIST SP 800-61 — Incident Handling", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    concept: `Choose the correct first action and what to preserve.`,
    task: `You confirm an actively compromised server beaconing to C2. What do you do FIRST, and what must you preserve?`,
    options: [
      "Wipe and reimage it immediately to kick the attacker out",
      "Contain it (isolate/segment) to stop spread while preserving volatile evidence (memory, live connections)",
      "Power it off right away to be safe",
      "Notify the press before doing anything technical",
    ],
    answer: 1,
    explanation: "The NIST lifecycle says contain before eradicate: isolate the host to stop lateral movement and C2, but capture volatile evidence (RAM, network connections, running processes) first. Immediately wiping or powering off destroys exactly the forensic data you need to scope the incident.",
    hints: [],
    solutionText: "Contain it (isolate/segment) to stop spread while preserving volatile evidence (memory, live connections)",
  },

  /* ================= W17: IAM & KMS DEEP-DIVE ================= */
  {
    id: "n79", world: "w17", title: "Roles over Keys", xp: 100, kind: "quiz",
    deepDive: `Long-lived <b>access keys</b> are the most leaked cloud credential (repos, laptops, logs). Prefer <b>IAM roles</b> — temporary, auto-rotating credentials assumed at runtime:
<ul>
<li>Workloads: instance roles / IRSA / workload identity.</li>
<li>Humans: SSO + short-lived sessions, not static users.</li>
<li>Pipelines: OIDC federation (no stored secret).</li>
</ul>
<p>Fewer standing secrets = far less to leak.</p>`,
    examples: [
      `<b>EC2 app:</b> attach an instance role → the SDK gets temporary creds automatically; no stored key.`,
      `<b>CI:</b> GitHub OIDC assumes a role for 15 minutes instead of storing an AWS access key.`,
    ],
    pitfalls: [
      `Creating static IAM user access keys "because it's easy" — they live forever until someone rotates them.`,
      `Over-broad role trust policies let the wrong principals assume powerful roles.`,
      `Not monitoring/rotating the few long-lived keys that genuinely must exist.`,
    ],
    why: `"Most secure way for a workload to call cloud APIs?" → assume a role (temporary creds), not a long-lived key. OIDC for CI is the modern best practice.`,
    keyPoints: [
      "Prefer roles (temporary creds) over long-lived access keys.",
      "Workload identity / IRSA for apps; OIDC for pipelines; SSO for humans.",
      "Fewer standing secrets = smaller attack surface.",
    ],
    references: [
      { title: "AWS — IAM roles", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html" },
      { title: "AWS — Best practices (use roles, not long-lived keys)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `🔐 Long-lived access keys are the most leaked credential in the cloud.`,
    concept: `Prefer <b>IAM roles</b> (temporary, auto-expiring credentials assumed at runtime) over long-lived <b>access keys</b>. For workloads use instance roles / IRSA / workload identity; for humans use SSO + short-lived sessions. Fewer standing secrets = less to leak.`,
    task: `An app running on an EC2 instance needs to call AWS APIs. Which approach gives it credentials with the least risk of leaking?`,
    options: [
      "Hardcode a long-lived access key in the app's config",
      "Attach an IAM role to the instance so the SDK gets temporary, auto-rotating credentials",
      "Share one admin access key across every server in the fleet",
      "Email the access keys to the app owner to paste in",
    ],
    answer: 1,
    explanation: "An attached instance IAM role hands the SDK short-lived credentials that rotate automatically, so there's no durable secret in the code or config to leak — the preferred cloud pattern. A hardcoded long-lived key, a shared admin key, and emailed keys all create standing secrets that live until someone remembers to rotate them, and are exactly what gets leaked.",
    hints: ["Temporary, auto-rotating creds beat a standing key.", "What can you attach to the instance so no key is stored at all?"],
    solutionText: "Attach an IAM role to the instance so the SDK gets temporary, auto-rotating credentials",
  },
  {
    id: "n80", world: "w17", title: "Guardrails: Boundaries & SCPs", xp: 110, kind: "quiz",
    deepDive: `Even a correct policy needs a ceiling it can't exceed. <b>Permission boundaries</b> (per-principal) and <b>Service Control Policies</b> (org/account-wide) define the <b>maximum</b> permissions possible — a guardrail. Effective access = granted policies <b>intersected</b> with these caps.
<p>So even if someone attaches an over-broad policy, the boundary/SCP still limits the blast radius.</p>`,
    examples: [
      `<b>SCP:</b> deny leaving the allowed regions or disabling CloudTrail, org-wide — no account can override it.`,
      `<b>Boundary:</b> a delegated admin can create roles, but none more powerful than their own boundary allows.`,
    ],
    pitfalls: [
      `Guardrails cap, they don't grant — you still need the actual allow policies.`,
      `Overly strict SCPs break legitimate work; test in audit before enforcing.`,
      `Forgetting SCPs apply even to the root user of member accounts (a feature, sometimes a surprise).`,
    ],
    why: `SCPs / permission boundaries are how large orgs enforce least privilege at scale. "What caps the maximum permissions an identity can have?" → boundaries/SCPs.`,
    keyPoints: [
      "Boundaries/SCPs set the MAX permissions (a ceiling, not a grant).",
      "Effective access = granted ∩ guardrails.",
      "Limit blast radius even when someone over-grants.",
    ],
    references: [
      { title: "AWS — Service control policies (SCPs)", url: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html" },
      { title: "AWS — Permissions boundaries", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `Even a correct policy needs a ceiling it can't exceed.`,
    concept: `<b>Permission boundaries</b> (per-principal) and <b>Service Control Policies</b> (org-wide) set the <b>maximum</b> permissions an identity or account can ever have — a guardrail. A granted policy is still capped by them, limiting blast radius even if someone attaches an over-broad policy.`,
    task: `A delegated admin in one account mistakenly attaches an over-broad policy to a role, yet your org still limited the damage because a separate control caps what any identity in that account can ever do. What is that control?`,
    options: [
      "The over-broad policy automatically grants the extra access anyway",
      "An SCP / permission boundary — a maximum-permission ceiling that caps any identity regardless of attached policies",
      "A faster API endpoint for IAM calls",
      "Encryption applied to the IAM policy documents",
    ],
    answer: 1,
    explanation: "Service Control Policies (org/account-wide) and permission boundaries (per-principal) define the ceiling of what's possible, and effective access is the granted policy intersected with that cap — so even an over-broad grant can't exceed it, limiting blast radius. They cap rather than grant, and have nothing to do with API speed or encrypting policy documents.",
    hints: ["The control is a ceiling, not a grant.", "Effective access = what's granted, intersected with the cap."],
    solutionText: "An SCP / permission boundary — a maximum-permission ceiling that caps any identity regardless of attached policies",
  },
  {
    id: "n81", world: "w17", title: "Rotate the Keys", xp: 100, kind: "quiz",
    deepDive: `<b>KMS key rotation</b> periodically generates new cryptographic <b>backing material</b> while keeping the same key ID — so old ciphertext still decrypts and rotation is transparent to apps. It limits how much data any single key version protects (crypto hygiene / defense in depth).
<p>Automatic rotation (e.g., yearly in AWS KMS) is a one-setting win for symmetric keys.</p>`,
    examples: [
      `<b>Enable:</b> turn on automatic rotation; old data keeps decrypting, new data uses new material.`,
      `<b>Compliance:</b> CIS/PCI check that CMK rotation is enabled.`,
    ],
    pitfalls: [
      `Rotation ≠ re-encryption — existing ciphertext isn't re-encrypted (fine, but know it).`,
      `Imported key material / some asymmetric keys don't auto-rotate — plan manual rotation.`,
      `Rotation doesn't help if the key policy is over-broad (who can use the key matters more).`,
    ],
    why: `Key rotation is a routine crypto-hygiene/compliance item. Knowing it's transparent (same key ID) and that it doesn't re-encrypt old data is the nuance.`,
    keyPoints: [
      "Rotation adds new backing material; same key ID, old data still decrypts.",
      "Limits per-version exposure (crypto hygiene).",
      "Not re-encryption; imported/asymmetric keys may need manual rotation.",
    ],
    references: [
      { title: "AWS — Rotating KMS keys", url: "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html" },
      { title: "NIST SP 800-57 — Key management", url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `KMS protects data, but keys themselves need lifecycle care.`,
    concept: `Enabling <b>automatic key rotation</b> in KMS periodically generates new cryptographic material while keeping the same key ID (old data still decrypts). It limits how much data is protected by any single key version — defense in depth for your encryption.`,
    task: `You turn on automatic rotation for a symmetric KMS key. Existing ciphertext still decrypts and apps notice nothing. What security benefit does rotation actually give you here?`,
    options: [
      "It deletes the old encrypted data to free space",
      "It limits how much data any single key version protects, improving crypto hygiene",
      "It makes encrypting new data optional",
      "It disables the key so nothing can use it",
    ],
    answer: 1,
    explanation: "Rotation generates fresh backing material under the same key ID, so each key version protects only the data encrypted during its window — shrinking the exposure if any one version were ever compromised, which is defense in depth. It doesn't delete or re-encrypt old data (that's why old ciphertext still decrypts), doesn't make encryption optional, and doesn't disable the key.",
    hints: ["Old data still decrypts, so rotation isn't deleting or re-encrypting anything.", "Think about how much data each key version is responsible for."],
    solutionText: "It limits how much data any single key version protects, improving crypto hygiene",
  },
  {
    id: "n82", world: "w17", title: "Key Policy vs IAM", xp: 110, kind: "quiz",
    deepDive: `In AWS KMS, using a key requires permission in <b>both</b> the key's <b>key policy</b> and the caller's <b>IAM</b> — but a key policy with <code>Principal: "*"</code> or broad account/cross-account access can make a key usable far too widely. Audit <b>key policies</b>, not just IAM, or "encrypted at rest" means little.`,
    examples: [
      `<b>Over-shared:</b> a key policy granting <code>kms:Decrypt</code> to <code>"*"</code> lets anyone (with any IAM allow) decrypt.`,
      `<b>Tighten:</b> scope the key policy to the specific roles/services that must use the key.`,
    ],
    pitfalls: [
      `Reviewing IAM but ignoring the key policy misses the real exposure.`,
      `Cross-account key grants are easy to forget and widen blast radius.`,
      `Encryption with an open key policy gives a false sense of protection.`,
    ],
    why: `"KMS access is governed by what?" → key policy AND IAM. Auditing who can use the key (not just that encryption is on) is the senior cloud-crypto insight.`,
    keyPoints: [
      "KMS usage needs key policy AND IAM permission.",
      "Over-broad key policies undermine the encryption.",
      "Audit key policies + cross-account grants, not just IAM.",
    ],
    references: [
      { title: "AWS — KMS key policies", url: "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html" },
      { title: "AWS — Determining access to a KMS key", url: "https://docs.aws.amazon.com/kms/latest/developerguide/determining-access.html" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `KMS access is governed by two layers — misread them and you over-share.`,
    concept: `Using a KMS key requires permission in <b>both</b> the key's <b>key policy</b> and the caller's IAM — but a key policy with <code>Principal: "*"</code> (or broad account access) can make a key usable far too widely. Audit key policies, not just IAM.`,
    task: `An audit finds a KMS key whose <b>key policy</b> grants <code>kms:Decrypt</code> to <code>Principal: "*"</code>, yet the data is called "encrypted at rest." What's the real risk?`,
    options: [
      "None — IAM alone still fully protects the key",
      "The key is usable far too broadly, so the encryption protects almost nothing",
      "The key silently becomes read-only",
      "Encryption and decryption simply run faster",
    ],
    answer: 1,
    explanation: "KMS usage needs an allow in both the key policy and IAM, so a key policy opened to Principal \"*\" means any principal with even a basic IAM allow can decrypt — the encryption adds little against an insider or stolen role. Reviewing IAM alone misses this; the open policy doesn't make the key read-only or change performance.",
    hints: ["Who can call kms:Decrypt once the key policy says Principal \"*\"?", "Encryption at rest is only as strong as who can use the key."],
    solutionText: "The key is usable far too broadly, so the encryption protects almost nothing",
  },
  {
    id: "n83", world: "w17", title: "Find Unused Permissions", xp: 110, kind: "quiz",
    deepDive: `Least privilege isn't one-and-done — permissions accumulate as roles change ("privilege creep"). Right-size continuously using evidence:
<ul>
<li><b>Last-accessed</b> data shows which granted permissions were never used.</li>
<li><b>IAM Access Analyzer</b> flags external/public access and can <b>generate least-privilege policies</b> from CloudTrail activity.</li>
</ul>
<p>Prune what's unused on a schedule to keep real-world least privilege.</p>`,
    examples: [
      `<b>Prune:</b> a role granted <code>s3:*</code> but only ever used <code>GetObject</code> → tighten to just that.`,
      `<b>Detect exposure:</b> Access Analyzer finds a role/bucket shared outside the account.`,
    ],
    pitfalls: [
      `Granting broad "just in case" permissions that never get reviewed.`,
      `Pruning without a safety window can break rarely-used but legitimate automation — stage changes.`,
      `Reviewing humans but not roles/service accounts, which often hold the broadest access.`,
    ],
    why: `"How do you keep least privilege over time?" → last-accessed data + Access Analyzer to prune unused permissions continuously. Continuous right-sizing is the mature answer.`,
    keyPoints: [
      "Use last-accessed data + Access Analyzer to find unused/excess access.",
      "Prune continuously (privilege creep is constant).",
      "Include roles/service accounts, not just humans.",
    ],
    references: [
      { title: "AWS — IAM Access Analyzer", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html" },
      { title: "AWS — Refine permissions using last-accessed data", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `Least privilege isn't one-and-done — permissions drift and accumulate.`,
    concept: `Tools like <b>IAM Access Analyzer</b> and last-accessed data reveal <b>unused permissions and roles</b> so you can prune them. Right-sizing continuously (remove what's never used) keeps real-world least privilege as the environment changes.`,
    task: `Roles in your account have accumulated permissions nobody uses anymore (privilege creep). What's the right way to keep least privilege as things change?`,
    options: [
      "Grant admin to everyone so you stop getting access tickets",
      "Use access analyzers and last-accessed data to find and prune unused permissions on a schedule",
      "Freeze every policy and never change it again",
      "Delete CloudTrail so there's less activity to review",
    ],
    answer: 1,
    explanation: "Permissions drift as roles change, so staying least-privilege means continuously right-sizing with evidence: last-accessed data shows which granted permissions were never used and Access Analyzer flags excess or external access, letting you prune on a schedule. Granting blanket admin is the opposite of least privilege, freezing policies lets creep persist, and deleting CloudTrail removes the very data you need to make these decisions.",
    hints: ["Permissions creep over time — you need evidence of what's actually used.", "Which data and tools reveal unused or never-used permissions?"],
    solutionText: "Use access analyzers and last-accessed data to find and prune unused permissions on a schedule",
  },

  {
    id: "cap17", world: "w17", title: "Capstone: Right-Size the Access", xp: 190, kind: "quiz",
    story: `🏆 An app with far too much power needs to be brought down to least privilege. Pick the fix.`,
    deepDive: `An app that only needs to read one bucket but holds a long-lived <b>admin</b> key is massively over-privileged. The fix: attach an instance role granting only <code>s3:GetObject</code> on that bucket (temporary, auto-rotating credentials), remove the long-lived admin key, and cap the account with an SCP / permission boundary.`,
    why: `Least privilege + temporary role credentials + guardrails (SCP/boundary) is the model IAM answer; rotating an over-broad key doesn't fix the over-privilege.`,
    keyPoints: ["Grant only the specific action on the specific resource.", "Prefer instance-role temporary creds over long-lived keys.", "Cap blast radius with SCP/permission boundaries."],
    references: [
      { title: "AWS — IAM best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    concept: `Choose the best least-privilege remediation.`,
    task: `An app on a VM only needs to read one S3 bucket but currently uses a long-lived access key with AdministratorAccess. Best remediation?`,
    options: [
      "Rotate the admin key every month",
      "Attach an instance role granting only s3:GetObject on that bucket (temporary auto-rotating creds), remove the long-lived admin key, and cap with an SCP/permission boundary",
      "Move the admin key from a file into an environment variable",
      "Give the app a second admin key as a backup",
    ],
    answer: 1,
    explanation: "Admin access for a single bucket read is extreme over-privilege. Least privilege means granting only s3:GetObject on that one bucket, delivered as temporary auto-rotating credentials via an instance role (no long-lived key to leak), with an SCP or permission boundary as a ceiling. Rotating or relocating the admin key leaves the over-privilege intact.",
    hints: [],
    solutionText: "Attach an instance role granting only s3:GetObject on that bucket (temporary auto-rotating creds), remove the long-lived admin key, and cap with an SCP/permission boundary",
  },

  /* ================= W18: THREAT MODELING & SECURE DESIGN ================= */
  {
    id: "n84", world: "w18", title: "STRIDE", xp: 100, kind: "quiz",
    deepDive: `<b>STRIDE</b> enumerates six threat classes, each with a counter-control:
<pre>S poofing              -> Authentication
T ampering             -> Integrity (hashes/signatures)
R epudiation           -> Logging / audit
I nformation disclosure-> Confidentiality (encryption)
D enial of service     -> Availability (rate limits, redundancy)
E levation of privilege-> Authorization (least privilege)</pre>
<p>Applied to each component/flow in a data-flow diagram, STRIDE turns "what could go wrong?" into a structured checklist.</p>`,
    examples: [
      `<b>Map threat→control:</b> Spoofing→MFA/mTLS; Tampering→signing; Info disclosure→TLS/at-rest encryption.`,
      `<b>Per element:</b> walk each process/data store/flow and ask which STRIDE letters apply.`,
    ],
    pitfalls: [
      `Listing threats without assigning owners/mitigations — a model that drives nothing.`,
      `Confusing authentication (Spoofing) with authorization (Elevation).`,
      `One-time modeling; re-threat-model when the design changes.`,
    ],
    why: `STRIDE is the most common threat-modeling framework in design reviews/interviews. Mapping each letter to a control (Spoofing→auth, etc.) is the structured answer.`,
    keyPoints: [
      "STRIDE = 6 threat classes, each mapped to a control.",
      "Apply per component/flow in a data-flow diagram.",
      "Turn findings into owned, tracked mitigations.",
    ],
    references: [
      { title: "Microsoft — STRIDE threat model", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats" },
      { title: "OWASP — Threat Modeling Process", url: "https://owasp.org/www-community/Threat_Modeling_Process" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `🧩 A structured way to ask "what can go wrong?" early in design.`,
    concept: `<b>STRIDE</b> enumerates threat classes: <b>S</b>poofing (auth), <b>T</b>ampering (integrity), <b>R</b>epudiation (logging), <b>I</b>nformation disclosure (confidentiality), <b>D</b>enial of service (availability), <b>E</b>levation of privilege (authorization). Each maps to a control.`,
    task: `Threat-modeling a login flow, you worry an attacker could impersonate a legitimate user to the service — the Spoofing threat in STRIDE. Which control most directly counters it?`,
    options: [
      "Digital signatures / hashing for integrity",
      "Strong authentication (e.g. MFA, mTLS)",
      "Rate limiting and redundancy",
      "Detailed audit logging",
    ],
    answer: 1,
    explanation: "Spoofing is impersonation — pretending to be someone you're not — so the direct counter is strong authentication (MFA, mTLS) that proves identity. Integrity controls (signatures/hashing) counter Tampering, rate limiting and redundancy counter Denial of service, and logging counters Repudiation; each STRIDE letter maps to its own control.",
    hints: ["Spoofing is about faking an identity.", "Which control proves who you really are?"],
    solutionText: "Strong authentication (e.g. MFA, mTLS)",
  },
  {
    id: "n85", world: "w18", title: "Trust Boundaries", xp: 100, kind: "quiz",
    deepDive: `In a data-flow diagram, a <b>trust boundary</b> is where data crosses between zones of differing trust (internet→app, app→database, user→kernel, browser→server). Threats <b>concentrate at these crossings</b>, so that's where you place validation, authN/Z, and encryption.
<p>Threat modeling = draw the data flows, mark the boundaries, then enumerate what can go wrong at each crossing (e.g., with STRIDE).</p>`,
    examples: [
      `<b>Boundary controls:</b> at internet→app, validate input + authenticate; at app→db, use least-privilege creds + parameterized queries.`,
      `<b>DFD:</b> external entities, processes, data stores, and the trust boundaries between them.`,
    ],
    pitfalls: [
      `Modeling components but not the <i>flows</i> between them misses where threats actually live.`,
      `Treating internal hops as "trusted" (flat trust) ignores lateral-movement risk.`,
      `Too-coarse diagrams hide boundary crossings.`,
    ],
    why: `Trust boundaries are central to threat modeling / data-flow diagrams. "Where do you focus controls?" → at the boundaries where trust changes.`,
    keyPoints: [
      "Trust boundary = where data crosses trust levels.",
      "Threats concentrate at crossings — put controls there.",
      "Model the flows, not just the components.",
    ],
    references: [
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
      { title: "Microsoft — Threat Modeling Tool", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool" },
    ],
    story: `Threats cluster where data crosses from less-trusted to more-trusted zones.`,
    concept: `In a data-flow diagram, a <b>trust boundary</b> is where data moves between zones of differing trust (internet→app, app→database, user→kernel). These crossings are where you concentrate validation, authn/z, and encryption — most vulnerabilities live at boundaries.`,
    task: `You're deciding where to put input validation, authentication, and encryption on a data-flow diagram. Why does marking the trust boundaries help you place those controls?`,
    options: [
      "Boundaries just make the diagram look more complete",
      "They mark where data crosses between trust levels — the crossings where threats and controls concentrate",
      "They set the CPU and memory limits for each process",
      "They decide the diagram's color scheme",
    ],
    answer: 1,
    explanation: "A trust boundary is where data moves between zones of differing trust (internet→app, app→database), and that crossing is exactly where threats concentrate and where validation, authn/z, and encryption belong. Boundaries aren't cosmetic and have nothing to do with resource limits or styling; they tell you where to focus controls.",
    hints: ["Where does data move from a less-trusted zone to a more-trusted one?", "Threats cluster at the crossings — so do the controls."],
    solutionText: "They mark where data crosses between trust levels — the crossings where threats and controls concentrate",
  },
  {
    id: "n86", world: "w18", title: "Shrink the Attack Surface", xp: 100, kind: "quiz",
    deepDive: `The <b>attack surface</b> is every point an attacker can try: exposed ports/services, endpoints/APIs, inputs, accounts, installed packages, and dependencies. <b>Reduction</b> means removing what you don't need: disable unused services/ports, remove default accounts, minimize endpoints and installed software, close unneeded network paths.
<p>Less exposed = fewer ways in and less to patch.</p>`,
    examples: [
      `<b>Harden a host:</b> close unused ports, remove default creds, uninstall unneeded packages, restrict egress.`,
      `<b>Minimal images:</b> distroless containers carry far fewer exploitable components.`,
    ],
    pitfalls: [
      `Enabling optional features/services "just in case" expands surface you then must defend.`,
      `Forgetting non-obvious surface: admin panels, debug endpoints, old API versions, dependencies.`,
      `Reducing surface once, then letting it creep back with new deployments.`,
    ],
    why: `Attack-surface reduction is a core hardening principle (CIS benchmarks). "How do you reduce attack surface?" → disable/remove the unused, minimize exposure.`,
    keyPoints: [
      "Attack surface = all points an attacker can target.",
      "Reduce by disabling/removing the unused; minimize exposure.",
      "Watch hidden surface: debug/admin endpoints, old APIs, deps.",
    ],
    references: [
      { title: "CIS Benchmarks (hardening)", url: "https://www.cisecurity.org/cis-benchmarks" },
      { title: "OWASP — Attack Surface Analysis Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `Every exposed feature is a door an attacker can try.`,
    concept: `<b>Attack surface reduction</b>: disable unused services/ports, remove default accounts, minimize exposed endpoints and installed packages, and close unneeded network paths. Less exposed = fewer ways in.`,
    task: `You're hardening a new server and want to shrink its attack surface. Which action does that?`,
    options: [
      "Enable every optional service by default in case it's needed later",
      "Disable unused ports and services and remove default accounts",
      "Open all firewall ports so nothing is ever blocked",
      "Install extra packages up front just in case",
    ],
    answer: 1,
    explanation: "Attack surface is every point an attacker can target, so reducing it means removing what you don't need — turning off unused ports and services and deleting default accounts closes real entry points and leaves less to patch. Enabling every service, opening all ports, and installing extra packages each expand the surface you then have to defend.",
    hints: ["Fewer exposed doors means fewer ways in.", "Which option removes things rather than adding them?"],
    solutionText: "Disable unused ports and services and remove default accounts",
  },
  {
    id: "n87", world: "w18", title: "Secure Defaults & Fail Closed", xp: 110, kind: "quiz",
    deepDive: `<b>Secure by default</b> means the out-of-the-box state is the safe one: deny by default, encryption on, least privilege, no default passwords. <b>Fail closed</b> means that when a security decision <i>can't</i> be made (a check errors or a dependency is down), the system <b>denies</b> rather than allows.
<pre>authz service times out -> fail closed -> deny the request</pre>`,
    examples: [
      `<b>Fail closed:</b> if the authorization service is unreachable, reject the request (don't default to allow).`,
      `<b>Secure default:</b> new resources are private; features are off until explicitly enabled.`,
    ],
    pitfalls: [
      `Failing <b>open</b> for availability (allow on error) is how auth bypasses happen under load/outage.`,
      `Sometimes safety (fail closed) conflicts with availability — decide deliberately per system, don't default to open.`,
      `Shipping insecure defaults (open ports, default creds) and relying on users to harden.`,
    ],
    why: `"Fail open vs fail closed?" and "secure by default?" are classic design questions. For security decisions, fail closed; ship safe defaults — is the expected stance.`,
    keyPoints: [
      "Secure by default: deny-by-default, encryption on, no default creds.",
      "Fail closed: deny when a security decision can't be made.",
      "Failing open for availability causes auth bypasses.",
    ],
    references: [
      { title: "OWASP — Secure Design Principles", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html" },
      { title: "Saltzer & Schroeder — Fail-safe defaults", url: "https://www.cs.virginia.edu/~evans/cs551/saltzer/" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `What happens when something breaks decides whether you're safe or wide open.`,
    concept: `<b>Secure by default</b> means the out-of-the-box configuration is the safe one (deny by default, encryption on, least privilege). <b>Fail closed</b> means on error the system denies access rather than allowing it — e.g., if the authz service is down, reject requests.`,
    task: `Your app calls an authorization service to decide if a request is allowed, but that service times out. In a <b>fail-closed</b> design, what happens to the request?`,
    options: [
      "It's allowed through so users aren't blocked during the outage",
      "It's denied, because authorization couldn't be confirmed",
      "The whole application crashes",
      "The user is logged in as an administrator",
    ],
    answer: 1,
    explanation: "Fail closed means that when a security decision can't be made, the safe default is to deny — so an unanswerable authorization check rejects the request rather than letting it through. Allowing on error (fail open) is how outages turn into auth bypasses; crashing or escalating to admin are not what fail-closed means.",
    hints: ["When the check can't be completed, which choice is the safe one?", "'Closed' means the door stays shut."],
    solutionText: "It's denied, because authorization couldn't be confirmed",
  },
  {
    id: "n88", world: "w18", title: "Defense in Depth", xp: 100, kind: "quiz",
    deepDive: `<b>Defense in depth</b> layers multiple <b>independent</b> controls so that if one fails, others still protect you — no single point of failure. Example stack: network segmentation + WAF + authN/Z + input validation + encryption + monitoring + EDR.
<p>It assumes any single control <i>will</i> eventually fail (zero-day, misconfig, bypass), so redundancy limits the damage.</p>`,
    examples: [
      `<b>Layered web app:</b> WAF + parameterized queries + least-privilege DB user + monitoring — SQLi must beat all four.`,
      `<b>Assume breach:</b> perimeter + segmentation + EDR + logging so one failure isn't fatal.`,
    ],
    pitfalls: [
      `Relying on a single "strong" control (just a firewall / just a WAF) = single point of failure.`,
      `Layers that aren't <i>independent</i> (all fail the same way) don't add real depth.`,
      `More layers add cost/complexity — balance, don't just pile on.`,
    ],
    why: `Defense in depth is a bedrock principle. "Why not rely on one control?" → it will eventually fail; independent layers contain the damage.`,
    keyPoints: [
      "Layer independent controls; assume any one fails.",
      "No single point of failure; redundancy limits damage.",
      "Layers must be genuinely independent to help.",
    ],
    references: [
      { title: "NSA/CISA — Defense in depth", url: "https://www.cisa.gov/news-events/news/defense-depth" },
      { title: "NIST SP 800-53 — Control families", url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `No single control is perfect — so don't rely on one.`,
    concept: `<b>Defense in depth</b> layers independent controls (network segmentation + WAF + authn/z + input validation + monitoring) so that if one fails, others still protect you. A single perimeter firewall is a single point of failure.`,
    task: `A reviewer argues that one really strong perimeter firewall should be enough. Why does defense in depth reject that, and what does it prescribe instead?`,
    options: [
      "Spend the whole budget making that one firewall even stronger",
      "Layer multiple independent controls so that if one fails, the others still protect you",
      "Encrypt data and consider the job done",
      "Trust the perimeter and skip internal controls",
    ],
    answer: 1,
    explanation: "Defense in depth assumes any single control will eventually fail (a zero-day, a misconfig, a bypass), so it layers independent controls — segmentation, WAF, authn/z, input validation, monitoring — so one failure isn't fatal. A single firewall, encryption alone, or perimeter-only trust each leave a single point of failure.",
    hints: ["What happens when that one strong control is bypassed?", "The idea is independent layers that back each other up."],
    solutionText: "Layer multiple independent controls so that if one fails, the others still protect you",
  },
  {
    id: "n89", world: "w18", title: "Least Privilege by Design", xp: 110, kind: "quiz",
    deepDive: `<b>Least privilege</b> — every user, service, and process gets only the access it needs, for only as long as it needs it — is the throughline of every world in this quest. It limits blast radius everywhere: IAM policies, network ACLs, K8s RBAC, API scopes, secret access, DB grants.
<p>Pair it with <b>separation of duties</b> (no one person owns a whole sensitive process) and <b>just-in-time</b> elevation.</p>`,
    examples: [
      `<b>Scoped grant:</b> a microservice that reads one table gets read-only on just that table — not DB admin.`,
      `<b>JIT:</b> assume an admin role for one hour with approval, instead of standing admin.`,
    ],
    pitfalls: [
      `"Grant broad to avoid tickets" trades a one-time convenience for permanent risk.`,
      `Least privilege erodes over time (privilege creep) — review and prune continuously.`,
      `Forgetting non-human identities (services/roles), which often hold the broadest access.`,
    ],
    why: `Least privilege is the single most-cited security principle and appears in every framework. Being able to apply it across IAM/network/K8s/API shows cohesive design thinking.`,
    keyPoints: [
      "Minimum access, minimum time — everywhere (IAM/ACL/RBAC/scopes).",
      "Pair with separation of duties and JIT elevation.",
      "Fight privilege creep with continuous review.",
    ],
    references: [
      { title: "NIST — Least privilege (AC-6)", url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final" },
      { title: "CISA — Zero trust / least privilege", url: "https://www.cisa.gov/zero-trust-maturity-model" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `The design principle that shows up in every other topic you've learned.`,
    concept: `<b>Least privilege</b> — every user, service, and process gets only the access it needs, for only as long as it needs it. It limits blast radius everywhere: IAM, network ACLs, K8s RBAC, API scopes, secrets access. It's the throughline of secure design.`,
    task: `A microservice only needs to read rows from one database table. Applying least privilege, what access should it get?`,
    options: [
      "Full database administrator rights, just in case",
      "Read-only access to just that one table, and nothing more",
      "The DBA's personal credentials, shared",
      "Write access to every table for future flexibility",
    ],
    answer: 1,
    explanation: "Least privilege grants only the access actually needed, so a service that reads one table gets read-only on that single table — nothing more — which keeps the blast radius tiny if it's compromised. DB admin, shared DBA credentials, and write access to all tables all hand out far more than the job requires.",
    hints: ["Match the grant exactly to what the service does.", "It reads one table — so what's the minimal grant?"],
    solutionText: "Read-only access to just that one table, and nothing more",
  },

  {
    id: "cap18", world: "w18", title: "Capstone: STRIDE the Design", xp: 190, kind: "quiz",
    story: `🏆 Two attacks on a login/session design. Classify them in STRIDE and name the primary controls.`,
    deepDive: `STRIDE maps threats to controls: impersonating a user is <b>Spoofing</b>, countered by strong authentication (MFA/mTLS). Tampering with a cookie to gain privileges is <b>Tampering</b> + <b>Elevation of Privilege</b>, countered by integrity-protected (signed) sessions and server-side authorization — never trusting client-set roles.`,
    why: `Threat modeling interviews ask you to name the STRIDE category and the matching control; getting both attacks right shows systematic secure-design thinking.`,
    keyPoints: ["Impersonation = Spoofing → strong authentication (MFA).", "Cookie tamper to elevate = Tampering + Elevation → signed sessions + server-side authZ.", "Never trust client-supplied roles/claims without verification."],
    references: [
      { title: "Microsoft — STRIDE", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    concept: `Map each attack to STRIDE categories and the primary control.`,
    task: `In a login + session design, an attacker (a) impersonates a user, and (b) tampers with a cookie to elevate privileges. Which STRIDE categories and primary controls?`,
    options: [
      "Both are Denial of Service — add rate limiting",
      "(a) Spoofing → strong authentication (MFA); (b) Tampering/Elevation of Privilege → integrity-protected signed sessions + server-side authorization",
      "Both are Repudiation — add logging",
      "(a) Information Disclosure; (b) Spoofing",
    ],
    answer: 1,
    explanation: "Impersonating a user is Spoofing, countered by strong authentication such as MFA. Tampering with a cookie to gain privileges is Tampering plus Elevation of Privilege, countered by signing/integrity-checking the session and enforcing authorization server-side rather than trusting a client-set role. Neither is primarily DoS, repudiation, nor information disclosure.",
    hints: [],
    solutionText: "(a) Spoofing → strong authentication (MFA); (b) Tampering/Elevation of Privilege → integrity-protected signed sessions + server-side authorization",
  },

  /* ================= W19: WEB EXPLOITATION ================= */
  {
    id: "n90", world: "w19", title: "CSRF", xp: 100, kind: "quiz",
    deepDive: `<b>CSRF</b> abuses a victim's <i>existing session</i>: a malicious page makes the victim's browser send a state-changing request (transfer money, change email) that rides their session cookie. Defenses:
<ul>
<li><b>Anti-CSRF tokens</b> — a secret per-session value the attacker can't know.</li>
<li><b>SameSite cookies</b> (Lax/Strict) — the session cookie isn't sent on cross-site requests.</li>
<li>Check <b>Origin/Referer</b>; keep state changes off GET.</li>
</ul>`,
    examples: [
      `<b>Attack:</b> an image/form on evil.com auto-submits <code>POST /transfer</code> to your bank using your cookie.`,
      `<b>Defense:</b> require a CSRF token + SameSite=Lax cookies.`,
    ],
    pitfalls: [
      `State changes on GET requests are inherently CSRF-prone — use POST/PUT/DELETE.`,
      `A CSRF token stored in a readable cookie and echoed can be defeated by XSS — bind it to the session.`,
      `SameSite alone isn't complete (some flows/old browsers) — layer token + SameSite.`,
    ],
    why: `CSRF is a classic web vuln; "token + SameSite + no-state-on-GET" is the expected fix. Knowing XSS can undermine CSRF defenses shows how vulns chain.`,
    keyPoints: [
      "CSRF rides the victim's session to force state changes.",
      "Defend with anti-CSRF tokens + SameSite cookies.",
      "Keep state changes off GET; check Origin/Referer.",
    ],
    references: [
      { title: "OWASP — CSRF Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html" },
      { title: "MDN — SameSite cookies", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie/SameSite" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `🕷️ The web-exploitation world. First: tricking a logged-in user's browser into acting for the attacker.`,
    concept: `<b>CSRF</b> (Cross-Site Request Forgery) abuses a user's existing session: a malicious page makes the victim's browser submit a state-changing request. Defenses: <b>anti-CSRF tokens</b> and <b>SameSite cookies</b> (plus checking Origin/Referer).`,
    task: `A logged-in user visits a malicious page that silently makes their browser POST a money transfer to your bank app, riding their session cookie. Which pair of defenses best stops this?`,
    options: [
      "Longer passwords and a CAPTCHA on the login page",
      "Anti-CSRF tokens plus SameSite cookies",
      "Disabling TLS to simplify the request path",
      "Rotating the server's public IP address",
    ],
    answer: 1,
    explanation: "This is CSRF — a forged state-changing request riding the victim's existing session. A per-session anti-CSRF token the attacker's page can't know, combined with SameSite cookies that aren't sent on cross-site requests, blocks it. Stronger login passwords or CAPTCHAs protect authentication, not an already-authenticated session, and TLS or IP changes are irrelevant to a forged cross-site request.",
    hints: ["The attack abuses a session the user is already logged into.", "You need a secret the attacker's page can't know, plus a cookie that won't ride cross-site."],
    solutionText: "Anti-CSRF tokens plus SameSite cookies",
  },
  {
    id: "n91", world: "w19", title: "IDOR", xp: 100, kind: "quiz",
    deepDive: `<b>IDOR</b> (Insecure Direct Object Reference), aka BOLA, is a missing <b>authorization</b> check: the app trusts a user-supplied object id without verifying the requester owns/may access it. Changing <code>/orders/123</code> → <code>/orders/124</code> leaks another user's data.
<p>Fix: enforce <b>per-object authorization server-side</b> on every access — don't rely on unguessable IDs.</p>`,
    examples: [
      `<b>Exploit:</b> incrementing an account/document/order id returns someone else's record.`,
      `<b>Fix:</b> <code>if resource.owner != current_user: 403</code> on fetch/update/delete.`,
    ],
    pitfalls: [
      `UUIDs instead of sequential IDs are obscurity, not access control — still authorize.`,
      `Checking list endpoints but not detail/update/delete leaves gaps.`,
      `Trusting a client-supplied tenant/owner id without verifying it belongs to the caller.`,
    ],
    why: `IDOR/BOLA tops the OWASP API Top 10 and is behind many real breaches. "Enforce per-object server-side authorization" is the answer.`,
    keyPoints: [
      "IDOR = missing per-object authorization.",
      "Authorize server-side on every object operation.",
      "Random IDs ≠ access control.",
    ],
    references: [
      { title: "OWASP — IDOR", url: "https://owasp.org/www-community/attacks/Insecure_Direct_Object_Reference" },
      { title: "OWASP API1 — Broken Object Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `Change the id in the URL, get someone else's data.`,
    concept: `<b>IDOR</b> (Insecure Direct Object Reference) is a missing <b>authorization</b> check: the app trusts a user-supplied object id without verifying ownership. Fix: enforce per-object access control server-side (don't rely on unguessable ids alone).`,
    task: `Your app serves <code>/orders/{id}</code>, and a user discovers they can read other people's orders just by changing the id. What's the primary fix?`,
    options: [
      "Switch to long, random order ids and hope nobody guesses them",
      "Enforce server-side authorization that the requester actually owns or may access the object",
      "Move the id into a cookie instead of the URL",
      "Return a 500 error for every order request",
    ],
    answer: 1,
    explanation: "This is IDOR — a missing authorization check — so the fix is to verify on the server, for every object access, that the requester is allowed this specific object. Unguessable ids are mere obscurity (still enumerable or leakable), hiding the id in a cookie doesn't add an ownership check, and erroring on everything breaks the feature rather than securing it.",
    hints: ["Obscure ids are not an access-control decision.", "Where and on what must the ownership check happen?"],
    solutionText: "Enforce server-side authorization that the requester actually owns or may access the object",
  },
  {
    id: "n92", world: "w19", title: "Open Redirect", xp: 100, kind: "quiz",
    deepDive: `An <b>open redirect</b> occurs when a redirect destination comes from user input without validation (<code>/login?next=https://evil.com</code>). Attackers use it for convincing phishing (the link starts on your trusted domain) and to abuse OAuth <code>redirect_uri</code>. Fix: only allow <b>relative same-site paths</b> or an <b>allowlist</b> of destinations.`,
    examples: [
      `<b>Phishing:</b> <code>https://trusted.com/go?url=https://evil.com</code> looks safe but lands on evil.com.`,
      `<b>Fix:</b> validate that the redirect target is a relative path (not <code>//</code> or absolute), or on an allowlist.`,
    ],
    pitfalls: [
      `Protocol-relative (<code>//evil.com</code>), backslash, and encoded bypasses defeat naive checks — normalize or allowlist.`,
      `Open redirects weaken OAuth — validate <code>redirect_uri</code> strictly against registered values.`,
      `Treating it as "low severity" ignores its phishing/token-theft impact.`,
    ],
    why: `Open redirect is a common phishing enabler and OAuth pitfall. "Allow only relative same-site paths or an allowlist" is the expected fix.`,
    keyPoints: [
      "User-controlled redirect targets enable phishing/token theft.",
      "Allow only relative same-site paths or an allowlist.",
      "Validate OAuth redirect_uri strictly.",
    ],
    references: [
      { title: "OWASP — Unvalidated Redirects & Forwards Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html" },
      { title: "CWE-601 — Open Redirect", url: "https://cwe.mitre.org/data/definitions/601.html" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `A trusted link that quietly bounces users to an attacker's site.`,
    concept: `An <b>open redirect</b> happens when a redirect target comes from user input without validation (<code>/login?next=https://evil.com</code>). Defense: allow only <b>relative, same-site</b> paths or an allowlist of destinations — never redirect to arbitrary absolute URLs.`,
    task: `Your login flow sends users to whatever URL is in <code>?next=</code> after they sign in, and an attacker crafts <code>/login?next=https://evil.com</code> for phishing. How do you fix the open redirect?`,
    options: [
      "Redirect to whatever URL the user supplies",
      "Allow only relative same-site paths, or validate against an allowlist of destinations",
      "Serve the login page over HTTP instead of HTTPS",
      "Append more query parameters to the redirect URL",
    ],
    answer: 1,
    explanation: "An open redirect comes from trusting a user-controlled destination, so the fix is to accept only relative same-site paths or check the target against an explicit allowlist, rejecting absolute and protocol-relative URLs. Blindly redirecting to user input is the bug itself, downgrading to HTTP weakens security, and extra parameters do nothing.",
    hints: ["The destination must not be arbitrary user input.", "Think relative paths only, or an explicit allowlist."],
    solutionText: "Allow only relative same-site paths, or validate against an allowlist of destinations",
  },
  {
    id: "n93", world: "w19", title: "Clickjacking", xp: 100, kind: "quiz",
    deepDive: `<b>Clickjacking</b> frames your site invisibly over an attacker page so the victim's clicks land on hidden buttons (e.g., "delete account", "authorize"). Defense: control who may frame your pages with <b>CSP <code>frame-ancestors</code></b> (modern) or the legacy <b>X-Frame-Options: DENY/SAMEORIGIN</b>.`,
    examples: [
      `<b>Attack:</b> a transparent iframe of your settings page over a "Click to win!" button.`,
      `<b>Defense:</b> <code>Content-Security-Policy: frame-ancestors 'none'</code> (or 'self').`,
    ],
    pitfalls: [
      `Relying only on legacy X-Frame-Options — prefer CSP frame-ancestors (more flexible, standard).`,
      `Allowing framing by <code>*</code> defeats the control.`,
      `Sensitive actions should also require re-authentication / confirmation, not just anti-framing.`,
    ],
    why: `Clickjacking defense (frame-ancestors / X-Frame-Options) is standard web hardening and a common headers question.`,
    keyPoints: [
      "Clickjacking tricks clicks via invisible framing.",
      "Defend with CSP frame-ancestors (or X-Frame-Options).",
      "Add confirmation/re-auth for sensitive actions.",
    ],
    references: [
      { title: "OWASP — Clickjacking Defense Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html" },
      { title: "MDN — frame-ancestors", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `Your page, invisibly framed over a trap, hijacks the user's clicks.`,
    concept: `<b>Clickjacking</b> frames your site in a transparent overlay so clicks hit hidden buttons. Defense: <code>X-Frame-Options: DENY/SAMEORIGIN</code> or, better, CSP <code>frame-ancestors</code> to control who may embed your pages.`,
    task: `An attacker loads your account-settings page in an invisible iframe over a decoy button, so victims' clicks land on your hidden controls. Which response header stops your pages from being framed like this?`,
    options: [
      "Content-Length",
      "CSP frame-ancestors (or legacy X-Frame-Options)",
      "Accept-Encoding",
      "Cache-Control",
    ],
    answer: 1,
    explanation: "Clickjacking relies on framing your page, so the defense is a header that controls who may embed you: CSP frame-ancestors (or the legacy X-Frame-Options) lets you deny framing or limit it to your own origin. Content-Length, Accept-Encoding, and Cache-Control govern body size, compression, and caching — none affect framing.",
    hints: ["The attack depends on putting your page in an iframe.", "Which header says who's allowed to frame you?"],
    solutionText: "CSP frame-ancestors (or legacy X-Frame-Options)",
  },
  {
    id: "n94", world: "w19", title: "Security Headers", xp: 100, kind: "quiz",
    deepDive: `A few HTTP response headers harden a web app cheaply:
<ul>
<li><b>Content-Security-Policy (CSP)</b> — restricts which scripts/resources can load → mitigates XSS.</li>
<li><b>Strict-Transport-Security (HSTS)</b> — forces HTTPS, prevents downgrade/SSL-strip.</li>
<li><b>X-Content-Type-Options: nosniff</b>, <b>frame-ancestors</b> (anti-clickjacking), <b>Referrer-Policy</b>.</li>
</ul>`,
    examples: [
      `<b>CSP:</b> <code>default-src 'self'</code> blocks inline/injected scripts from running — a strong XSS backstop.`,
      `<b>HSTS:</b> after the first visit, the browser refuses plain HTTP to your domain.`,
    ],
    pitfalls: [
      `A too-permissive CSP (<code>'unsafe-inline'</code>, <code>*</code>) provides little protection — tighten it.`,
      `HSTS is sticky (max-age) — test before enabling preload, or you can lock yourself out of HTTP.`,
      `Headers harden the browser side; they don't fix server-side bugs.`,
    ],
    why: `Security headers (especially CSP for XSS, HSTS for HTTPS) are standard web-hardening and a common "how would you reduce XSS impact?" answer.`,
    keyPoints: [
      "CSP restricts script/resource origins → mitigates XSS.",
      "HSTS forces HTTPS; nosniff/frame-ancestors/Referrer-Policy add more.",
      "Avoid permissive CSP ('unsafe-inline', *).",
    ],
    references: [
      { title: "MDN — Content Security Policy", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP" },
      { title: "OWASP — Secure Headers Project", url: "https://owasp.org/www-project-secure-headers/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `A few response headers harden a web app for free.`,
    concept: `<b>CSP</b> (Content-Security-Policy) restricts which scripts/resources load, mitigating XSS. <b>HSTS</b> (Strict-Transport-Security) forces HTTPS. Together with secure cookies and frame-ancestors, they're baseline web hardening.`,
    task: `You want a browser-enforced backstop that limits which script sources can run, so an injected <code>&lt;script&gt;</code> is far less likely to execute. Which header does that?`,
    options: [
      "Strict-Transport-Security (HSTS)",
      "Content-Security-Policy (CSP)",
      "X-Powered-By",
      "Server",
    ],
    answer: 1,
    explanation: "CSP restricts which origins scripts and other resources may load from, so a well-tuned policy blocks injected or inline scripts from running — a strong XSS backstop. HSTS only forces HTTPS, while X-Powered-By and Server are informational headers that, if anything, leak version details rather than add protection.",
    hints: ["Which header governs where scripts are allowed to come from?", "HSTS is about HTTPS, not script sources."],
    solutionText: "Content-Security-Policy (CSP)",
  },
  {
    id: "n95", world: "w19", title: "Cookie Flags", xp: 100, kind: "quiz",
    deepDive: `Session cookies are credentials — flag them properly:
<ul>
<li><b>HttpOnly</b> — JavaScript can't read the cookie, so XSS can't steal the session.</li>
<li><b>Secure</b> — sent only over HTTPS.</li>
<li><b>SameSite</b> (Lax/Strict) — not sent on cross-site requests → mitigates CSRF.</li>
</ul>
<p>Missing flags are a common, easily-exploited gap.</p>`,
    examples: [
      `<b>HttpOnly saves you:</b> even with an XSS bug, injected JS can't read <code>document.cookie</code>.`,
      `<b>Set-Cookie:</b> <code>session=...; HttpOnly; Secure; SameSite=Lax</code>.`,
    ],
    pitfalls: [
      `Omitting HttpOnly turns any XSS into instant session theft.`,
      `No Secure flag → the cookie can leak over an accidental HTTP request.`,
      `SameSite=None without Secure is rejected by modern browsers.`,
    ],
    why: `Cookie security flags are a quick-win hardening item and a common question. HttpOnly (anti-XSS-theft) + Secure + SameSite (anti-CSRF) is the trio to name.`,
    keyPoints: [
      "HttpOnly (no JS access), Secure (HTTPS only), SameSite (anti-CSRF).",
      "Missing HttpOnly turns XSS into session theft.",
      "Treat session cookies as credentials.",
    ],
    references: [
      { title: "OWASP — Session Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" },
      { title: "MDN — Set-Cookie", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    story: `Session cookies carry the keys to the kingdom — flag them properly.`,
    concept: `Session cookies should be <b>HttpOnly</b> (no JS access → limits XSS theft), <b>Secure</b> (HTTPS only), and <b>SameSite</b> (Lax/Strict → limits CSRF). Missing these is a common, easy-to-exploit gap.`,
    task: `Even if an XSS bug slips through, you want injected JavaScript to be unable to read the session cookie via <code>document.cookie</code>. Which cookie flag ensures that?`,
    options: ["Secure", "HttpOnly", "Domain", "Max-Age"],
    answer: 1,
    explanation: "HttpOnly makes a cookie invisible to JavaScript, so even a successful XSS can't read document.cookie to steal the session. Secure only restricts the cookie to HTTPS, Domain sets which hosts receive it, and Max-Age controls its lifetime — none of those stop script access.",
    hints: ["Which flag hides the cookie from client-side JavaScript?", "Secure is about HTTPS; you want to block document.cookie."],
    solutionText: "HttpOnly",
  },

  {
    id: "cap19", world: "w19", title: "Capstone: Edge Hardening Rules", xp: 190, kind: "l7", defaultAction: "allow",
    story: `🏆 Tidy up the web edge: kill a dangerous HTTP method, a reflected-XSS attempt, and an exposed source-control path.`,
    deepDive: `Single-condition L7 rules cover a lot: disable <code>TRACE</code> (cross-site tracing), block queries carrying <code>&lt;script&gt;</code> (reflected XSS), and block access to <code>/.git</code> (leaked source/history).`,
    why: `Dangerous methods, reflected XSS and exposed <code>.git</code> directories are bread-and-butter web findings — writing crisp edge rules for them shows practical hardening.`,
    keyPoints: ["Disable TRACE (method eq TRACE).", "Block <script in the query (reflected XSS).", "Block /.git exposure of source and history."],
    references: [
      { title: "OWASP — Testing for HTTP methods", url: "https://owasp.org/www-project-web-security-testing-guide/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy (free labs)", url: "https://portswigger.net/web-security" },
    ],
    concept: `Block the dangerous method, the XSS signature, and the source-exposure path; default-allow the rest.`,
    task: `Write rules so every request below gets its expected verdict.`,
    starter: `# harden the edge; default-allow the legit traffic\n`,
    requests: [
      { method: "GET", path: "/home", query: "", desc: "Normal page", expect: "allow" },
      { method: "TRACE", path: "/", query: "", desc: "Dangerous TRACE method", expect: "block" },
      { method: "GET", path: "/search", query: "q=<script>alert(1)</script>", desc: "Reflected XSS", expect: "block" },
      { method: "GET", path: "/.git/config", query: "", desc: "Exposed source control", expect: "block" },
      { method: "GET", path: "/products", query: "id=9", desc: "Normal query", expect: "allow" },
    ],
    hints: [],
    solution: `block when method eq TRACE\nblock when query contains <script\nblock when path contains /.git`,
    solutionText: `block when method eq TRACE\nblock when query contains <script\nblock when path contains /.git`,
  },

  /* ================= W20: COMPLIANCE & GOVERNANCE ================= */
  {
    id: "n96", world: "w20", title: "SOC 2", xp: 100, kind: "quiz",
    deepDive: `<b>SOC 2</b> is an independent attestation (by a CPA firm) that a service org's controls meet the AICPA <b>Trust Services Criteria</b>: Security (required), plus optionally Availability, Confidentiality, Processing Integrity, and Privacy.
<ul>
<li><b>Type I</b> — controls designed appropriately at a point in time.</li>
<li><b>Type II</b> — controls operated effectively over a period (months) — the one customers want.</li>
</ul>`,
    examples: [
      `<b>Customer ask:</b> enterprises require a SOC 2 Type II report before buying a SaaS.`,
      `<b>Evidence:</b> access reviews, change management, monitoring, incident response — demonstrated over the period.`,
    ],
    pitfalls: [
      `Confusing Type I (design) with Type II (operating effectiveness over time).`,
      `Thinking SOC 2 certifies the product is secure/bug-free — it attests controls, not code quality.`,
      `Treating it as a one-time push rather than continuous control operation.`,
    ],
    why: `SOC 2 is the attestation SaaS vendors are constantly asked for. Knowing Trust Services Criteria + Type I vs II is the expected GRC literacy.`,
    keyPoints: [
      "SOC 2 attests controls vs the Trust Services Criteria.",
      "Type I = design (point in time); Type II = operating effectiveness (period).",
      "It's about controls, not product bug-freeness.",
    ],
    references: [
      { title: "AICPA — SOC 2 / Trust Services", url: "https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services" },
      { title: "AICPA — Trust Services Criteria", url: "https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `📋 The report customers ask SaaS vendors for.`,
    concept: `<b>SOC 2</b> is an attestation (by a CPA firm) that a service org's controls meet the AICPA <b>Trust Services Criteria</b> — Security (required), plus optionally Availability, Confidentiality, Processing Integrity, Privacy. <b>Type II</b> tests controls over a period, not just a point in time.`,
    task: `An enterprise prospect won't buy your SaaS until you show a report from an independent auditor confirming your security controls operate effectively over time. Which report are they asking for, and what does it actually demonstrate?`,
    options: [
      "A certificate proving your source code is open source",
      "A guarantee that your product is completely bug-free",
      "A SOC 2 report — a CPA firm's independent attestation that your controls meet the Trust Services Criteria",
      "An audited statement that the company is profitable",
    ],
    answer: 2,
    explanation: "Enterprises ask for a SOC 2 report: an independent CPA firm attests that the service org's controls satisfy the AICPA Trust Services Criteria (and a Type II covers their operating effectiveness over a period). It attests controls — not that the product is bug-free, nothing about open source, and not financial profitability.",
    hints: ["Who signs it, and what does it measure — code quality or controls?", "Think Trust Services Criteria, independently attested."],
    solutionText: "A SOC 2 report — a CPA firm's independent attestation that your controls meet the Trust Services Criteria",
  },
  {
    id: "n97", world: "w20", title: "ISO 27001", xp: 100, kind: "quiz",
    deepDive: `<b>ISO/IEC 27001</b> is the international standard for an <b>ISMS</b> (Information Security Management System) — a risk-based framework of policies, processes, and controls with <b>continual improvement</b> (Plan-Do-Check-Act). <b>Annex A</b> lists reference controls; you select those your risk assessment justifies (documented in a Statement of Applicability).
<p>It certifies that you <i>manage</i> security systematically, not that any one product is secure.</p>`,
    examples: [
      `<b>ISMS:</b> risk assessment → select Annex A controls → implement → audit → improve.`,
      `<b>Certification:</b> an accredited body audits and certifies the ISMS (recertified periodically).`,
    ],
    pitfalls: [
      `Thinking ISO 27001 is a product cert — it certifies the management system.`,
      `Copy-pasting all Annex A controls without a risk basis (bloated, unmaintained).`,
      `Treating it as a one-off audit instead of continual improvement.`,
    ],
    why: `ISO 27001 vs SOC 2 is a common GRC comparison (international ISMS standard vs US attestation). Knowing it's a risk-based ISMS with Annex A controls is the point.`,
    keyPoints: [
      "ISO 27001 certifies a risk-based ISMS (PDCA, continual improvement).",
      "Annex A = reference controls, selected via risk (SoA).",
      "Management system, not a product certification.",
    ],
    references: [
      { title: "ISO/IEC 27001", url: "https://www.iso.org/standard/27001" },
      { title: "ISO — Information security management", url: "https://www.iso.org/isoiec-27001-information-security.html" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `The international standard for running security as a system.`,
    concept: `<b>ISO/IEC 27001</b> certifies an <b>ISMS</b> (Information Security Management System) — a risk-based framework of policies, controls, and continual improvement (Annex A controls). It's about <i>managing</i> security systematically, not a one-time checklist.`,
    task: `Your company wants certification showing it <b>manages</b> information security as an ongoing, risk-based system — selecting controls by risk and continually improving them — rather than certifying any single product. Which standard fits?`,
    options: [
      "A certification of one specific firewall product",
      "ISO/IEC 27001, which certifies an Information Security Management System (ISMS): risk-based and continually improved",
      "A programming-language conformance standard",
      "A cloud provider's billing model",
    ],
    answer: 1,
    explanation: "ISO/IEC 27001 certifies an ISMS — a risk-based framework of policies and controls (selected from Annex A via a risk assessment) with continual improvement through Plan-Do-Check-Act. It certifies how you manage security systematically, not a single firewall product, a language standard, or a billing model.",
    hints: ["It certifies a management system, not a product.", "Risk-based control selection plus continual improvement."],
    solutionText: "ISO/IEC 27001, which certifies an Information Security Management System (ISMS): risk-based and continually improved",
  },
  {
    id: "n98", world: "w20", title: "GDPR", xp: 100, kind: "quiz",
    deepDive: `<b>GDPR</b> protects EU residents' <b>personal data</b> and applies to anyone processing it (extraterritorial). Key obligations: a <b>lawful basis</b> for processing, <b>data-subject rights</b> (access, rectification, erasure/"right to be forgotten", portability), <b>data minimization</b> & storage limitation, privacy by design, and <b>~72-hour breach notification</b> to the supervisory authority. Fines reach up to 4% of global turnover.`,
    examples: [
      `<b>Erasure request:</b> a user asks you to delete their data — you must comply (incl. backups/processors), barring legal holds.`,
      `<b>Breach:</b> notify the regulator within 72 hours of becoming aware (and affected users if high risk).`,
    ],
    pitfalls: [
      `Assuming GDPR only applies to EU companies — it's based on the data subject's residency, not your HQ.`,
      `Personal data is broad (name, email, IP, device/location IDs) — not just obvious identifiers.`,
      `"Deleted" must include backups/replicas and data shared with processors.`,
    ],
    why: `GDPR is the benchmark privacy law with global reach and real fines. Data-subject rights + 72-hour breach notice + extraterritoriality are the must-know points.`,
    keyPoints: [
      "Protects EU residents' personal data; extraterritorial reach.",
      "Data-subject rights (incl. erasure) + 72-hour breach notice.",
      "Data minimization/storage limitation; fines up to 4% turnover.",
    ],
    references: [
      { title: "GDPR — Full text / info", url: "https://gdpr-info.eu/" },
      { title: "EU — Data protection rules", url: "https://commission.europa.eu/law/law-topic/data-protection_en" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `Europe's privacy law with global reach and real fines.`,
    concept: `<b>GDPR</b> protects EU residents' <b>personal data</b>: lawful basis for processing, <b>data-subject rights</b> (access, erasure/"right to be forgotten", portability), <b>data minimization</b>, and <b>72-hour breach notification</b> to regulators. Applies to anyone processing EU residents' data.`,
    task: `A user who lives in the EU asks your company to delete all the personal data you hold on them, and the same week you discover a data breach. Under GDPR, which obligations apply?`,
    options: [
      "You may keep the data forever and ignore the deletion request",
      "Honor the data-subject's rights (including erasure) and notify the supervisory authority of the breach within 72 hours",
      "You can share the personal data freely since there was a breach anyway",
      "GDPR doesn't apply unless your company is headquartered in the EU",
    ],
    answer: 1,
    explanation: "GDPR grants data subjects rights including access and erasure (the 'right to be forgotten'), so you must act on the deletion request, and it requires notifying the supervisory authority of a breach within about 72 hours of becoming aware. You can't retain indefinitely or share freely, and GDPR's reach is based on the data subject's residency, not where your company is headquartered.",
    hints: ["Think about the user's rights plus a hard breach-notification clock.", "Does GDPR depend on your HQ location or the person's residency?"],
    solutionText: "Honor the data-subject's rights (including erasure) and notify the supervisory authority of the breach within 72 hours",
  },
  {
    id: "n99", world: "w20", title: "PCI DSS", xp: 100, kind: "quiz",
    deepDive: `<b>PCI DSS</b> governs handling of <b>cardholder data</b> (anyone who stores/processes/transmits it). A central strategy is <b>scope reduction</b>: don't store the PAN, <b>tokenize</b> it, and <b>segment</b> the cardholder-data environment (CDE) so fewer systems fall under the (demanding) requirements.
<p>Never store sensitive authentication data (CVV, full track) after authorization.</p>`,
    examples: [
      `<b>Reduce scope:</b> use a payment processor/tokenization so your systems never see raw card numbers.`,
      `<b>Segment:</b> isolate the CDE so only a small, tightly-controlled zone is in scope.`,
    ],
    pitfalls: [
      `Storing full PAN/CVV "for convenience" massively expands scope and risk (and CVV storage is prohibited).`,
      `A flat network drags everything into PCI scope — segment the CDE.`,
      `Treating PCI as annual paperwork rather than continuous control.`,
    ],
    why: `PCI DSS and scope reduction (tokenize + segment) are standard if you touch payments. "How do you reduce PCI burden?" → minimize stored card data and segment the CDE.`,
    keyPoints: [
      "PCI DSS governs cardholder data handling.",
      "Reduce scope: tokenize/don't store PAN; segment the CDE.",
      "Never store CVV/track data after authorization.",
    ],
    references: [
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
      { title: "PCI — Document library (PCI DSS)", url: "https://www.pcisecuritystandards.org/document_library/" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
    ],
    story: `If you touch card numbers, this one's mandatory.`,
    concept: `<b>PCI DSS</b> governs handling of <b>cardholder data</b>. A key strategy is <b>scope reduction</b> — don't store card numbers, tokenize them, and segment the cardholder-data environment so fewer systems are "in scope" for the (demanding) requirements.`,
    task: `Your startup takes card payments and wants to keep its PCI DSS obligations as small as possible. What's the smartest strategy?`,
    options: [
      "Store full card numbers on every server so they're handy",
      "Reduce scope: don't store the PAN (tokenize via a processor) and segment the cardholder-data environment",
      "Email card numbers to the finance team as needed",
      "Ignore PCI DSS because the company is still small",
    ],
    answer: 1,
    explanation: "PCI scope is every system that stores, processes, or transmits cardholder data, so the way to shrink the burden is scope reduction: avoid storing the PAN (tokenize or hand it to a payment processor) and segment the cardholder-data environment so only a small, controlled zone is in scope. Storing or emailing card numbers expands scope and risk, and PCI applies regardless of company size.",
    hints: ["Fewer systems touching card data means fewer systems in scope.", "Think tokenize/don't store, and segment the CDE."],
    solutionText: "Reduce scope: don't store the PAN (tokenize via a processor) and segment the cardholder-data environment",
  },
  {
    id: "n100", world: "w20", title: "Classify & Retain", xp: 100, kind: "quiz",
    deepDive: `You can't protect data consistently without knowing its sensitivity. <b>Data classification</b> (public / internal / confidential / restricted) drives the controls applied — encryption, access, logging, DLP. <b>Retention policies</b> define how long to keep each class and when to securely delete; keeping data past need adds breach risk and can violate GDPR storage limitation.`,
    examples: [
      `<b>Classify → control:</b> "restricted" data gets encryption + strict access + audit; "public" needs none of that.`,
      `<b>Retain → delete:</b> logs kept 1 year then purged; PII deleted when no longer needed (barring legal holds).`,
    ],
    pitfalls: [
      `No classification → everything treated the same (over-spend on trivial data, under-protect the crown jewels).`,
      `Retention as a max only — some data has a legally-required <i>minimum</i> too.`,
      `"Deleted" must include backups/replicas to actually reduce risk.`,
    ],
    why: `Classification + retention underpin proportionate controls and are explicit GDPR/governance requirements. Knowing classification drives controls (and retention is max AND sometimes min) is the depth.`,
    keyPoints: [
      "Classification drives which controls/retention apply.",
      "Keep per-class retention; delete securely (incl. backups).",
      "Retention is a max — and sometimes a legal minimum.",
    ],
    references: [
      { title: "NIST — Data classification / categorization (FIPS 199)", url: "https://csrc.nist.gov/pubs/fips/199/final" },
      { title: "GDPR — Storage limitation (Art. 5)", url: "https://gdpr-info.eu/art-5-gdpr/" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `You can't protect data consistently if you don't label it.`,
    concept: `<b>Data classification</b> (public / internal / confidential / restricted) drives the controls applied (encryption, access, logging). <b>Retention policies</b> define how long to keep each class and when to securely delete — keeping data past need adds risk and can breach GDPR/retention rules.`,
    task: `Your org applies the same heavy encryption, access reviews, and logging to public marketing copy and to restricted customer PII alike — wasting effort on trivial data while risking under-protection of the sensitive data. What practice fixes this?`,
    options: [
      "Store every piece of data forever to be safe",
      "Classify data by sensitivity so the right controls and retention apply to each level",
      "Give all data the lightest controls to save money",
      "Pick controls at random per file",
    ],
    answer: 1,
    explanation: "Data classification (public / internal / confidential / restricted) is what lets you apply proportionate controls and retention — strong encryption, strict access, and audit for restricted data, little or nothing for public — so you stop over-spending on trivial data and under-protecting the crown jewels. Keeping everything forever, uniformly light controls, or random choices all ignore sensitivity.",
    hints: ["The problem is treating all data the same regardless of sensitivity.", "What drives which controls and how long you keep each kind of data?"],
    solutionText: "Classify data by sensitivity so the right controls and retention apply to each level",
  },
  {
    id: "n101", world: "w20", title: "Separation of Duties", xp: 110, kind: "quiz",
    deepDive: `<b>Separation of duties (SoD)</b> splits a sensitive process so no single person can both perform and approve a critical action — preventing fraud and catching errors. In security/DevOps: the person who writes code shouldn't be the sole approver and deployer to prod; whoever requests privileged access shouldn't also grant it.
<p>Related: <b>dual control / four-eyes</b> for the most sensitive operations (key management, production changes).</p>`,
    examples: [
      `<b>DevOps SoD:</b> developer writes code → a different reviewer approves → protected pipeline deploys.`,
      `<b>Finance analogy:</b> the person who creates a payment can't also approve it.`,
    ],
    pitfalls: [
      `Small teams struggle with strict SoD — compensate with logging, alerting, and break-glass review.`,
      `SoD on paper but shared admin accounts in practice defeats it — use individual, attributable identities.`,
      `Over-rigid SoD can stall work; balance with automation and clear roles.`,
    ],
    why: `Separation of duties is a named control in SOC 2/ISO/PCI and a core governance principle. "Why can't one person own a whole sensitive process?" → fraud/error prevention via SoD.`,
    keyPoints: [
      "SoD: no single person performs AND approves a sensitive action.",
      "Prevents fraud, catches errors; dual control for the most sensitive ops.",
      "Small teams compensate with logging/alerting/review.",
    ],
    references: [
      { title: "NIST — Separation of Duties (AC-5)", url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final" },
      { title: "OWASP — Access Control", url: "https://owasp.org/www-community/Access_Control" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `No single person should be able to commit and conceal fraud.`,
    concept: `<b>Separation of duties</b> splits sensitive processes so one person can't both perform and approve a critical action (e.g., the developer who writes code shouldn't solely approve and deploy it to prod). It's a core governance control against fraud and error.`,
    task: `You want to ensure the same engineer can't both write a production change and single-handedly approve and deploy it, so no one person can push unreviewed or fraudulent changes alone. Which control enforces that?`,
    options: [
      "Buying faster deployment servers",
      "Separation of duties — split the process so no single person both performs and approves a sensitive action",
      "Setting a cloud budget alert",
      "Fixing a DNS misconfiguration",
    ],
    answer: 1,
    explanation: "Separation of duties splits a sensitive process so the person performing an action isn't the one who approves it — the code author needs a different reviewer and a protected pipeline to deploy — which prevents fraud and catches errors. Faster servers, budget alerts, and DNS fixes address speed, cost, and resolution, not who is allowed to approve what.",
    hints: ["The goal is that performing and approving are done by different people.", "Which named governance control splits a sensitive process in two?"],
    solutionText: "Separation of duties — split the process so no single person both performs and approves a sensitive action",
  },
  {
    id: "cap20", world: "w20", title: "Capstone: Map the Controls", xp: 190, kind: "quiz",
    story: `🏆 One scenario touches GDPR and PCI DSS at once. Name every obligation that actually applies.`,
    deepDive: `GDPR protects EU data subjects regardless of where your company is based — you must honor the erasure right and notify the supervisory authority within <b>72 hours</b> of a breach. PCI DSS applies wherever you handle card data; the smartest move is to shrink scope by tokenizing the PAN and segmenting the cardholder-data environment. SOC 2 is an attestation, not a substitute for either.`,
    why: `Architects must map a situation to the right frameworks and concrete duties. Knowing GDPR's reach + 72h rule and PCI scope reduction is exactly that governance literacy.`,
    keyPoints: ["GDPR applies to EU data subjects regardless of HQ; 72h breach notice + erasure rights.", "PCI DSS: reduce scope — tokenize PAN, segment the CDE.", "SOC 2 is an independent attestation, not a replacement for GDPR/PCI."],
    references: [
      { title: "GDPR — Breach notification (Art. 33)", url: "https://gdpr-info.eu/art-33-gdpr/" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    concept: `Identify which obligations apply when EU PII and card data are both in play during a breach + erasure request.`,
    task: `You store EU customer PII and process card payments. A customer requests erasure the same week you detect a breach. Which obligations apply?`,
    options: [
      "PCI DSS only — GDPR doesn't apply outside the EU",
      "Honor the GDPR erasure right and notify the supervisory authority within 72h of the breach; reduce PCI scope by tokenizing PAN and segmenting the cardholder-data environment",
      "Ignore the erasure request while an incident is active",
      "SOC 2 covers everything — no further action needed",
    ],
    answer: 1,
    explanation: "GDPR applies to EU data subjects no matter where the company is headquartered, so you must act on the erasure request and notify the supervisory authority within 72 hours of the breach. PCI DSS applies to the card data, and the smart play is reducing scope by tokenizing the PAN and segmenting the cardholder-data environment. SOC 2 is an attestation of controls, not a substitute for these legal and contractual duties.",
    hints: [],
    solutionText: "Honor the GDPR erasure right and notify the supervisory authority within 72h of the breach; reduce PCI scope by tokenizing PAN and segmenting the cardholder-data environment",
  },
];
