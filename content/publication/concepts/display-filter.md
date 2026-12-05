---
title: Display Filter
tags: [course/ias-1, type/tool, status/done]
---

**Definition:** Applied after traffic is captured. It is based on packet content (IP addresses, ports, protocols) and refines data that was already captured.

**Syntax / Usage:**

```text
http.request.method == GET    example from the slide
ip.addr == x.x.x.x            traffic for a certain host (an OR statement: source or destination)
ip.addr == x.x.x.x/24         traffic for a network (an OR statement)
ip.src == x.x.x.x             traffic from a specific host
ip.dst == x.x.x.x             traffic to a specific host
dns / tcp / ftp / arp / ip    filter by protocol (many more options)
tcp.port == x                 filter by a TCP port
tcp.port != x / udp.port != x everything except the port
and / or / not                AND joins, OR finds either, NOT excludes
```

**Parent concept:** [[publication/concepts/wireshark|Wireshark]]
**Related:** [[publication/concepts/capture-filter|Capture Filter]]
