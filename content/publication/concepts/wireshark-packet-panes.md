---
title: Wireshark Packet Panes
tags: [course/ias-1, type/tool, status/done]
aliases: [packet list, packet details, packet bytes]
---

**Definition:** Wireshark uses a color-coded layout. The Packet List (orange) summarizes each packet with customizable columns. Packet Details (blue) gives in-depth protocol inspection as an OSI model breakdown. Packet Bytes (green) shows ASCII or hex output and highlights the selected field.

**Syntax / Usage:**

```text
Frame     the packet as it was captured (OSI layers 2, and potentially 1)
Ethernet  Ethernet frame information (layer 2)
IP        IP packet details, including source and destination addresses (layer 3)
TCP/UDP   the transport layer protocol used (layer 4)
Data      the actual data carried by the packet (layer 7)
```

**Parent concept:** [[publication/concepts/wireshark|Wireshark]]
**Related:** [[publication/concepts/osi-model|OSI Model]]
