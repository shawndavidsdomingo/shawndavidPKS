---
title: Four-Layer Internet Model
tags: [course/ias-1, type/concept, status/done]
---

**Definition:** The Internet viewed as four layers that build on top of each other and constantly pass data back and forth: Application, Transport, Internet (or Network), and Network Interface.

**Syntax / Usage:**

```text
Application        what your software interacts with; protocols such as HTTP, DNS, SMTP, FTP, TELNET, SSL/TLS
Transport          reliable communication between two computers; prioritizes traffic
Internet/Network   splits data into IP datagrams with source and destination addresses
Network Interface  converts datagrams into signals (electrical, radio, light)
```

**Related:** [[publication/concepts/osi-model|OSI Model]], [[publication/concepts/application-layer|Application Layer]], [[publication/concepts/transport-layer|Transport Layer]], [[publication/concepts/internet-layer|Internet Layer]], [[publication/concepts/network-interface-layer|Network Interface Layer]]
