# 🧱 Firewall Room — "Lock Down the Host" (real iptables)

Turn firewall *theory* into a working ruleset. You write real `iptables` rules
and a grader proves they enforce the policy by actually testing connectivity.

Difficulty: **🟠 advanced.** Prereqs (Network Quest): the whole **Firewalls &
ACLs** world (w3) — Default Deny, Order Matters, Outbound ≠ Inbound, Egress.
This lab is where those rules become real kernel rules.

> Needs **root** for iptables. In a Codespace you have `sudo`. Don't run it on a
> machine whose firewall you care about — though the grader scopes everything to
> its own chain and removes it afterwards.

```bash
cd net-labs/firewall
sudo python grade.py       # creates an isolated chain, runs your rules.sh, tests + cleans up
```

## Your task — edit `rules.sh`
Enforce this policy (add rules to the `LABFW` chain the grader sets up):
- **ALLOW** inbound TCP to **18080** (web) and **18022** (mgmt SSH)
- **BLOCK** the internal range **19000–19999** (metrics/debug; 19090 & 19099 are tested)

Order matters: put the `ACCEPT`s before the broad range `DROP`. Goal: **4/4**.

Reference: `solutions/rules.sh`; explanation in
[`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
