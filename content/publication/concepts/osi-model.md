---
title: OSI Model
tags: [course/ias-1, type/concept, status/done]
aliases: [OSI]
---

**Definition:** A 7-layer reference model for network communications. Layer 7 (Application) is the user interface (HTTP, FTP); layer 6 (Presentation) formats data (SSL, TLS); layer 5 (Session) manages connections; layer 4 (Transport) gives end-to-end connections (TCP, UDP); layer 3 (Network) handles addressing and routing (IP); layer 2 (Data Link) moves frames between devices (Ethernet).

**Syntax / Usage:**

```text
OSI layer          TCP/IP layer    PDU                 Examples
7 Application      4 Application   Data                FTP, HTTP
6 Presentation     4 Application   Data                JPG, PNG, SSL, TLS
5 Session          4 Application   Data                NetBIOS
4 Transport        3 Transport     Segment / Datagram  TCP, UDP
3 Network          2 Internet      Packet              Router, L3 switch
2 Data-Link        1 Link          Frame               Switch, bridge
1 Physical         1 Link          Bit                 Network card
```

**Related:** [[publication/concepts/wireshark-packet-panes|Wireshark Packet Panes]], [[publication/concepts/four-layer-internet-model|Four-Layer Internet Model]], [[publication/concepts/network-traffic-analysis|Network Traffic Analysis]]
