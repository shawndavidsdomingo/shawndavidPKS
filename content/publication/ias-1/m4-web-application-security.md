---
title: "M4: Introduction to Web Application Security"
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/web-security|Web Security]] protects sites and apps from unauthorized access, use, disclosure, disruption, modification or destruction. The web evolved from ARPANET to an interactive, complex platform whose tangled client/server architecture and human factors make it hard to secure. The Change Healthcare breach and the OWASP Top 10 show why basics like MFA and access control matter.

## $ 1. a brief history

| Feature | ARPANET (1969) | Old Web (Web 1.0) | Modern Web |
|---|---|---|---|
| Purpose | Research collaboration | Information sharing | Commerce, social, entertainment, apps |
| Users | Researchers | People with computers | Global population, many devices |
| Technologies | Packet switching, IMPs, NCP, TCP/IP | HTML, HTTP, URLs | HTML5, CSS3, JS frameworks, HTTPS/2/3, cloud |
| Interactivity | Remote login, file transfer, email | Minimal, read-only | High: forms, apps, real-time |

- [[publication/concepts/arpanet|ARPANET]]: decentralized, robust network for Pentagon-funded researchers, built on [[publication/concepts/packet-switching|Packet Switching]].
- Web invented by Tim Berners-Lee at CERN (1989), first page 1991 → [[publication/concepts/web-10|Web 1.0]] (static HTML) → [[publication/concepts/modern-web|Modern Web]].



## $ 2. why it matters: CIA in a bank
- **Confidentiality:** login and account data encrypted; only authorized staff see full history.
- **Integrity:** digital signatures and transaction logs ensure the amount sent is the amount received.
- **Availability:** redundant servers/backup power, 24/7 access, DoS resilience.
(See [[publication/concepts/confidentiality|Confidentiality]], [[publication/concepts/integrity|Integrity]], [[publication/concepts/availability|Availability]].)


## $ 3. case study: change healthcare breach
- BlackCat (ALPHV) ransomware group used compromised credentials and an unprotected Citrix server.
- Root cause: **no [[publication/concepts/mfa|MFA]] on a Citrix server**. [[publication/concepts/ransomware|Ransomware]] impact ≈ **$3.09 billion** loss to UnitedHealth Group (per slide).
- Timeline: Feb 21 2024 ransomware detected/systems disconnected → Mar 7 exfiltration confirmed → Apr 22 broad impact acknowledged → Jul 19 breach reported (initial 500 affected) → Jan 2025 ~190 million individuals exposed → recovery ongoing. (Figures are as stated in the slides; check the linked UnitedHealth page for updates.)
- Proactive measures: MFA on critical/remote access, awareness training, vulnerability assessment + pen testing, patching, network segmentation, tested incident response plan.


## $ 4. anatomy of the web: the URL
`scheme://login.password@address:port/path/to/resource?query_string#fragment`

| Part | Notes |
|---|---|
| Scheme/protocol | http (standard), https (encrypted, prefer it), ftp, mailto |
| Authority | optional credentials + host + optional port |
| Hostname | subdomain.domainname.TLD (.com .org .net .edu .gov .ph) |
| Path | location on server, e.g., products/details.php |
| Port | virtual doorway; HTTP 80, HTTPS 443 usually omitted |
| [[publication/concepts/query-parameters\|Query Parameters]] | after `?`, name=value, joined by `&` |
| [[publication/concepts/fragment\|Fragment]] | after `#`; scrolls to element ID |


## $ 5. challenges of modern web apps
- **Human factor:** users lack expertise; security vs usability conflict; jargon (PKI, SSL/TLS, attack types).
- **[[publication/concepts/tangled-architecture|Tangled Architecture]]:** responsibilities split between client and server; JavaScript blurred the old divide; irreducible complexity when evaluating components and the whole.

## $ 6. OWASP
- [[publication/concepts/owasp|OWASP]] Top 10 = benchmark/common language, starting point, updated periodically, saves money and reputation.
- Top 10 trend (per slide): 2021 list → 2025 list. 2025: A01 [[publication/concepts/broken-access-control|Broken Access Control]], A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 [[publication/concepts/injection|Injection]], A06 Insecure Design, A07 Authentication Failures, A08 Software and Data Integrity Failures, A09 Logging & Alerting Failures, A10 Mishandling of Exceptional Conditions.


## $ key takeaways
- Missing MFA on one remote-access server can cause a multi-billion-dollar incident.
- Know every part of a URL; query parameters are the usual attack surface.
- Injection stays in the Top 10 → see [[publication/concepts/os-command-injection|OS Command Injection]].

---

## $ key terms

- [[publication/concepts/web-security|Web Security]]
- [[publication/concepts/arpanet|ARPANET]]
- [[publication/concepts/packet-switching|Packet Switching]]
- [[publication/concepts/web-10|Web 1.0]]
- [[publication/concepts/modern-web|Modern Web]]
- [[publication/concepts/change-healthcare-breach|Change Healthcare Breach]]
- [[publication/concepts/mfa|MFA]]
- [[publication/concepts/ransomware|Ransomware]]
- [[publication/concepts/url|URL]]
- [[publication/concepts/query-parameters|Query Parameters]]
- [[publication/concepts/fragment|Fragment]]
- [[publication/concepts/owasp|OWASP]]
- [[publication/concepts/injection|Injection]]
- [[publication/concepts/broken-access-control|Broken Access Control]]
- [[publication/concepts/tangled-architecture|Tangled Architecture]]

---

Previous: [[publication/ias-1/m3-cloud-and-virtualization|M3: Cloud and Virtualization Fundamentals]] · Next: [[publication/ias-1/m5-burp-suite|M5: Burp Suite Introduction]]
