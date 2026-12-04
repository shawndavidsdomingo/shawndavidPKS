---
title: OS Command Injection
tags: [course/ias-1, type/concept, status/done]
aliases: [CWE-78, command injection]
---

**Definition:** CWE-78: attacker executes arbitrary OS commands via a vulnerable app passing unsafe input to a shell.

**Syntax / Usage:**

```bash
ping -c 4 127.0.0.1; ls -l
```

**Lab application:** [[publication/labs/dvwa-command-injection|DVWA Command Injection with Burp Suite]] -- DVWA → Command Injection
**Parent concept:** [[publication/concepts/injection|Injection]]
**Related:** [[publication/concepts/argument-injection|Argument Injection]], [[publication/concepts/command-name-injection|Command Name Injection]]
