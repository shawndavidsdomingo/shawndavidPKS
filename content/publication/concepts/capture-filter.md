---
title: Capture Filter
tags: [course/ias-1, type/tool, status/done]
---

**Definition:** Filters packets while traffic is being captured. It is based on criteria such as IP addresses, ports and protocols, reduces the captured data volume, improves analysis efficiency and prevents buffer overflows.

**Syntax / Usage:**

```text
tcp port 80          example from the slide
host x.x.x.x         only traffic for a certain host
net x.x.x.x/24       traffic to or from a network (slash notation sets the mask)
src net x.x.x.x/24   only traffic sourced from the network
dst net x.x.x.x/24   only traffic destined to the network
port #               filters out all traffic except the port you specify
not port #           captures everything except the port
port # and #         joins ports with AND
portrange x-x        all ports within the range only
```

**Parent concept:** [[publication/concepts/wireshark|Wireshark]]
**Related:** [[publication/concepts/display-filter|Display Filter]]
