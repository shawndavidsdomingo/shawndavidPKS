---
title: "M1: Career Opportunities in IT Security"
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** Cybersecurity protects systems, networks and data. The field splits into offensive (Red) and defensive (Blue) work, has strong demand, and is built on a learning path of fundamentals → security concepts → hands-on practice. The module closes with a primer on assets, vulnerabilities, threats, risk, the CIA Triad and the MITRE ATT&CK framework.

## $ 1. what is cybersecurity?
- Practice of protecting computer systems, networks and sensitive data from theft, damage or unauthorized access (see [[publication/concepts/cybersecurity|Cybersecurity]]).
- Reference: NIST Cybersecurity Framework.

## $ 2. red vs. blue teams

| | [[publication/concepts/red-team\|Red Team]] (offensive) | [[publication/concepts/blue-team\|Blue Team]] (defensive) |
|---|---|---|
| Goal | Hack things before threat actors do | Fix gaps before adversaries find them |
| Activity | Simulate real attacks, find weaknesses | Monitor traffic, deploy firewalls and controls |
| Shared aim | Improve overall security posture | Improve overall security posture |

## $ 3. career opportunities
- Growing demand: US BLS projects **33%** growth for information security analysts, 2023–2033.
- Flexible/remote work; competitive salaries; rising investment (Gartner: **$212B** global spend in 2025, +15% from $183.9B in 2024).

### Roles

| Role | Core job |
|---|---|
| [[publication/concepts/vulnerability-assessor\|Vulnerability Assessor]] | Scan, validate results, remediate, stay current |
| Penetration Tester (Network/Systems) | Ethical hacker; PoC testing; breach mindset |
| Security Researcher | Discovers new vulnerabilities; follows threat intel |
| Web Application Penetration Tester | Web tech + secure-coding knowledge; web programming background |
| [[publication/concepts/red-team-operator\|Red Team Operator]] | Simulates adversary tactics; builds red-team tooling |
| [[publication/concepts/security-analyst\|Security Analyst]] (SOC) | Monitors events, triages alerts, tickets to Tier 2/IR, configures monitoring |
| [[publication/concepts/threat-hunter\|Threat Hunter]] | Proactive hunting, PoC testing, breach mindset |
| Malware / Reverse Engineering Analyst | Breaks down malware; Python, PowerShell, C++, Assembly; Linux & Windows |
| [[publication/concepts/dfir\|DFIR]] | Examine digital evidence, determine what happened, document |
| Cyber Threat Intelligence Analyst | Analyze threats/attackers, write plain-language reports, track trends |

![[images/ias-1/roles-1.png|Roles (1 of 2)]]

![[images/ias-1/roles-2.png|Roles (2 of 2)]]

### Salary brackets (slides 7–8)
Estimates from the instructor's experience and community feedback (not official data). Values below are read from the chart labels; check the images.

| Level | Philippines (PHP/month, min–max) | Abroad / Middle East (min–max, per slide) |
|---|---|---|
| Junior | 30k–50k | 12k–20k |
| Mid | 50k–100k | 20k–40k |
| Senior | 80k–180k | 32k–72k |
| Principal | 150k–300k | 60k–120k |
| Director | 200k–400k | 80k–160k |
| VP | 250k–500k | 100k–200k |

![[images/ias-1/salary-ph.png|Salary bracket, Philippines]]

![[images/ias-1/salary-me.png|Salary bracket, Middle East]]

## $ 4. security operations center (SOC)
- [[publication/concepts/soc|SOC]] monitors and analyzes events, identifies/responds to threats and maintains security posture.
- **Typical org chart:** Tier 1 alert analysts (front line) → Tier 2 incident responders → Tier 3 SMEs/hunters → SOC manager.

![[images/ias-1/three-pillars.png|Three pillars]]

## $ 5. vulnerability scanning vs. penetration testing

| | [[publication/concepts/vulnerability-scanning\|Vulnerability Scanning]] | [[publication/concepts/penetration-testing\|Penetration Testing]] |
|---|---|---|
| Method | Automated tools check known signatures | Simulated attack, active exploitation |
| Purpose | Find weaknesses | Prove a vulnerability is genuine; test staff response and policy |
| Caveat | Report must be manually validated | — |

### Pen-test phases
1. **[[publication/concepts/recon|Recon]]** – "Discovering the target" (passive: Whois, sublist3r, Google Dorks, web tech)
2. **Enumeration/Scanning** – "Probing the defenses" (active: port scan, VA scan, host discovery)
3. **Gaining Access** – exploit the vulnerability; foothold/initial access
4. **Maintaining Access** – backdoors, infected executables, C2 connection
5. **Covering Tracks** – delete logs/history/artifacts
6. **Reporting** – documentation and countermeasures for management

![[images/ias-1/pentest-lifecycle.png|Penetration testing life cycle]]

## $ 6. learning roadmap ("towards specialization")
- **0x1 Fundamentals:** operating systems (Windows/Linux internals, hardening, CIS Benchmarks, virtualization), programming (Bash/PowerShell, Python, Go, JavaScript, C++), networking (OSI/TCP model, HTTP/SSH/FTP/SMB/SMTP, TCP three-way handshake, UDP, Cisco Packet Tracer).
- **0x2 Cybersecurity:** terminology, NIST, RMF, CIS, defense in depth, frameworks (PTES, MITRE ATT&CK, Cyber Kill Chain, OWASP Top 10), read public pentest reports.
- **0x3 Getting hands dirty:** CTFs and practice platforms (VulnHub, picoCTF, TryHackMe, Hack The Box, Hacker101, LetsDefend, SANS, CTFtime). Slide caution: "Skipping fundamentals will makes things hard."

## $ 7. how do attackers gain a foothold?
- [[publication/concepts/phishing|Phishing]] (demo: classic phishing email, victim's POV) and [[publication/concepts/drive-by-compromise|Drive-by Compromise]] (demo).
- AI-assisted lures: AI-made fake tutorials/deepfake videos, malicious LinkedIn/Facebook ads, YouTube and "Black SEO" poisoning ([[publication/concepts/malvertising|Malvertising]]).
- [[publication/concepts/infostealer|Infostealer]]s (Vidar, RedLine, Raccoon) sold as [[publication/concepts/maas|MaaS]]; infection chain ends with data sent to a C2 server.

## $ 8. primer: security models and threat frameworks
- [[publication/concepts/asset|Asset]] (the "what"): tangible (servers, laptops, buildings) vs intangible (customer data, IP, reputation).
- [[publication/concepts/vulnerability|Vulnerability]] (the "weakness"): technical (unpatched software, misconfigured firewalls, zero-days) vs human (untrained staff, weak passwords, social engineering).
- [[publication/concepts/threat|Threat]] (the "danger"): intentional (hackers, insiders, ransomware gangs) vs accidental/natural (mistakes, outages, floods).
- [[publication/concepts/risk|Risk]] (the "calculation"): **Risk = Threat × Vulnerability × Impact**.

### The CIA Triad in detail

| Pillar | Objective | Controls | Violation examples |
|---|---|---|---|
| [[publication/concepts/confidentiality\|Confidentiality]] | Only authorized access | Least privilege, IAM + MFA, AES-256 at rest, TLS 1.3 in transit | Data breaches, phishing, MITM, exposed S3 bucket (Twitter 5.4M-account zero-day case) |
| [[publication/concepts/integrity\|Integrity]] | Accurate, untampered | SHA-256, checksums, digital signatures, FIM, change management | Altered records, injected code, spoofing/impersonation |
| [[publication/concepts/availability\|Availability]] | Timely, reliable access | HA/load balancing, DR + immutable backups, DDoS mitigation, RAID | Ransomware (LockBit slide), DoS/DDoS, outages, overload |

![[images/ias-1/cia-triad.png|CIA Triad]]

### Frameworks and ATT&CK in practice
- Frameworks help you **Analyze → Categorize → Mitigate**.
- ATT&CK shifts focus from *what we protect* (CIA) to *how attackers operate*.
- **Tactics** = the "why" (e.g., Initial Access, Privilege Escalation); **Techniques** = the "how" (e.g., Phishing, Token Manipulation).
- Uses: adversary emulation (realistic pentests), SOC alert mapping, gap analysis.


## $ key takeaways
- Red = attack to learn, Blue = defend and detect; both improve posture.
- Scanning finds; pen testing proves.
- Risk needs all three of threat, vulnerability and impact.
- Every attack maps to a CIA violation and an ATT&CK tactic.

---

## $ key terms

- [[publication/concepts/cybersecurity|Cybersecurity]]
- [[publication/concepts/red-team|Red Team]]
- [[publication/concepts/blue-team|Blue Team]]
- [[publication/concepts/soc|SOC]]
- [[publication/concepts/three-pillars-of-cybersecurity|Three Pillars of Cybersecurity]]
- [[publication/concepts/security-analyst|Security Analyst]]
- [[publication/concepts/vulnerability-assessor|Vulnerability Assessor]]
- [[publication/concepts/red-team-operator|Red Team Operator]]
- [[publication/concepts/threat-hunter|Threat Hunter]]
- [[publication/concepts/dfir|DFIR]]
- [[publication/concepts/vulnerability-scanning|Vulnerability Scanning]]
- [[publication/concepts/penetration-testing|Penetration Testing]]
- [[publication/concepts/penetration-testing-life-cycle|Penetration Testing Life Cycle]]
- [[publication/concepts/recon|Recon]]
- [[publication/concepts/phishing|Phishing]]
- [[publication/concepts/drive-by-compromise|Drive-by Compromise]]
- [[publication/concepts/malvertising|Malvertising]]
- [[publication/concepts/infostealer|Infostealer]]
- [[publication/concepts/maas|MaaS]]
- [[publication/concepts/asset|Asset]]
- [[publication/concepts/vulnerability|Vulnerability]]
- [[publication/concepts/threat|Threat]]
- [[publication/concepts/risk|Risk]]
- [[publication/concepts/cia-triad|CIA Triad]]
- [[publication/concepts/confidentiality|Confidentiality]]
- [[publication/concepts/integrity|Integrity]]
- [[publication/concepts/availability|Availability]]
- [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]]
- [[publication/concepts/threat-framework|Threat Framework]]
- [[publication/concepts/mitre-attck|MITRE ATT&CK]]
- [[publication/concepts/dos|DoS]]

---

Back to the [[publication/ias-1/index|course page]] · Next: [[publication/ias-1/m2-encryption-fundamentals|M2: Encryption Fundamentals]]
