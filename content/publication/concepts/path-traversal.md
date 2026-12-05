---
title: Path Traversal
tags: [course/ias-1, type/concept, status/done]
aliases: [directory traversal, CWE-35]
---

**Definition:** A security vulnerability that lets attackers access files and directories outside the intended or restricted directory on a web server or application. The software builds file names or paths from external input and does not check that input carefully, so an attacker adds dot-dot-slash (../) sequences to move up the file system and reach sensitive files such as system files and user credentials. Also called directory traversal. The slides label it CWE-35.

**Syntax / Usage:**

```text
/safedir/../etc/passwd                              resolves to /etc/passwd
https://example.com/?file=filename.php              expected request
https://example.com/?file=../../../etc/passwd       modified request that climbs to a higher directory
```

**Related:** [[publication/concepts/dot-dot-slash|Dot-Dot-Slash]], [[publication/concepts/path-traversal-techniques|Path Traversal Techniques]], [[publication/concepts/path-traversal-prevention|Path Traversal Prevention]], [[publication/concepts/input-validation-security|Input Validation (Security)]], [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]], [[publication/concepts/burp-suite|Burp Suite]], [[publication/concepts/owasp-zap|OWASP ZAP]], [[publication/concepts/nikto|Nikto]], [[publication/concepts/dotdotpwn|DotDotPwn]], [[publication/concepts/metasploit|Metasploit]], [[publication/concepts/dirbuster|DirBuster]]
