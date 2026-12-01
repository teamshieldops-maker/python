#!/usr/bin/env bash
# 🧱 FIREWALL RULES — ✏️ PRACTICE FILE (real iptables)
#
# Write iptables rules to enforce this policy on the host:
#   • ALLOW inbound TCP to 18080 (web)  and 18022 (mgmt SSH)
#   • BLOCK inbound TCP to the internal range 19000-19999 (metrics/debug)
#
# The grader has already created an empty chain called LABFW and pointed INPUT
# at it, and it cleans the chain up afterwards. Add YOUR rules to LABFW only
# (so you never touch the host's real firewall). Order matters — put the
# ACCEPTs before the broad DROP.
#
# Useful syntax:
#   iptables -A LABFW -p tcp --dport <PORT> -j ACCEPT
#   iptables -A LABFW -p tcp --dport <LO>:<HI> -j DROP
#
# Run it via:  sudo python grade.py   (the grader calls this script)

set -e

# TODO: add your iptables -A LABFW ... rules below

echo "rules.sh finished"
