---
title: "M5: Burp Suite Introduction"
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/burp-suite|Burp Suite]] is an integrated web security testing platform. Proxy captures traffic, Repeater resends edited requests, Intruder automates attacks, Sequencer tests token randomness, Scanner (Pro) auto-finds flaws. Practice legally on [[publication/concepts/dvwa|DVWA]] and the Web Security Academy.

## $ 1. components

| Tool | Function |
|---|---|
| [[publication/concepts/burp-proxy\|Burp Proxy]] | Intercepts/modifies traffic |
| [[publication/concepts/burp-repeater\|Burp Repeater]] | Manual modify-and-resend of one request |
| [[publication/concepts/burp-intruder\|Burp Intruder]] | Automated customized attacks (SQLi, XSS payload lists, etc.) |
| [[publication/concepts/burp-scanner\|Burp Scanner]] | Automatic flaw discovery (Professional) |
| [[publication/concepts/burp-sequencer\|Burp Sequencer]] | Session token randomness analysis |


## $ 2. installing
- Editions: Community (free), Professional (paid). Download Community from PortSwigger; Java required; follow platform-specific steps.

## $ 3. proxy workflow (lab steps)
1. Configure browser to use Burp's proxy.
2. Toggle **Intercept** on to hold requests; edit; Forward/Drop. Toggle off to just log.
3. **HTTP history** logs all traffic even when interception is off.
4. Right-click a request → Send to Repeater/Intruder.



## $ 4. repeater
- Modify and send HTTP/WebSocket messages repeatedly; test multi-step sequences, connection-state issues, and varying parameter values for input-based vulnerabilities.

## $ 5. intruder
- Mark payload positions with §…§; choose attack type:

| Type | Behavior |
|---|---|
| Sniper | One payload set, one position at a time |
| Battering ram | Same payload in all positions |
| Pitchfork | Parallel payload sets, one per position |
| Cluster bomb | All combinations across sets |

- Use only on systems you are authorized to test.


## $ 6. sequencer
- Samples tokens to estimate entropy; weak tokens can be predicted → session hijacking.


## $ 7. practice environments
- Web Security Academy (free training + labs).
- [[publication/concepts/dvwa|DVWA]]: PHP/MySQL deliberately vulnerable app; run via TryHackMe room, VirtualBox VM from VulnHub (see [[publication/concepts/type-2-hypervisor|Type 2 Hypervisor]]), or Docker image `vulnerables/web-dvwa`; log in once running. Do not expose it to the internet.


## $ key takeaways
- Proxy first: you cannot test what you cannot see.
- Repeater = precision, Intruder = scale.
- HTTP history lets you replay past interactions.

---

## $ key terms

- [[publication/concepts/burp-suite|Burp Suite]]
- [[publication/concepts/burp-proxy|Burp Proxy]]
- [[publication/concepts/burp-repeater|Burp Repeater]]
- [[publication/concepts/burp-intruder|Burp Intruder]]
- [[publication/concepts/burp-sequencer|Burp Sequencer]]
- [[publication/concepts/burp-scanner|Burp Scanner]]
- [[publication/concepts/dvwa|DVWA]]
- [[publication/concepts/web-security-academy|Web Security Academy]]

---

Previous: [[publication/ias-1/m4-web-application-security|M4: Introduction to Web Application Security]] · Next: [[publication/ias-1/m6-os-command-injection|M6: OS Command Injection (CWE-78)]]
