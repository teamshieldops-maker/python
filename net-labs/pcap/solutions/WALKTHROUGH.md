# Walkthrough — Catch the Intruder (spoilers)

## 1. Leaked credentials
Plaintext HTTP carries the login in the clear. Scan every packet with a `Raw`
layer, decode the payload, and the POST body `username=jdoe&password=Summ3r!2024`
is right there. Lesson: this is why HTTP-without-TLS is fatal — anyone on-path
sees the password.

## 2. C2 beacon
Malware "phones home" on a schedule, so its domain shows up far more often than
anything else. Count every `DNSQR` question name and take the most common:
`cdn-telemetry.beacon-net.xyz` (8 queries vs 1–2 for real sites). Frequency +
an odd name/TLD is the tell.

## 3. DNS exfiltration
DNS is often allowed outbound unfiltered, so data gets tunnelled inside query
names. Here the flag was hex-encoded into the first label of a name under
`exfil.evil.com`. Match `^([0-9a-f]+)\.exfil\.evil\.com$`, take the hex label,
`bytes.fromhex(...).decode()` → the flag. (Real tunnels chunk data across many
labels/queries and reassemble.)

## Defender takeaways
- TLS everywhere — plaintext creds are game over.
- Alert on DNS anomalies: high-frequency queries to one domain, long/high-entropy
  subdomains, odd TLDs. That catches both the beacon and the exfil.
