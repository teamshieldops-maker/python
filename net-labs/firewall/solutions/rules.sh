#!/usr/bin/env bash
# Reference solution — enforce the required policy in chain LABFW.
set -e

# Allow the two management/web ports first (order matters)...
iptables -A LABFW -p tcp --dport 18080 -j ACCEPT
iptables -A LABFW -p tcp --dport 18022 -j ACCEPT

# ...then deny the whole internal service range.
iptables -A LABFW -p tcp --dport 19000:19999 -j DROP

echo "rules.sh finished"
