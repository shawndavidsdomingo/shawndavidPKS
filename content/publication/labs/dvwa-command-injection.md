---
title: DVWA Command Injection with Burp Suite
tags:
  - type/lab
  - course/ias-1
  - status/done
---

**Course:** Information Assurance and Security 1 (Lab)
**Platform:** DVWA (Damn Vulnerable Web Application) and Burp Suite
**Weakness:** OS Command Injection (CWE-78)

## $ overview

Practice finding and fixing an OS command injection flaw in DVWA. Burp Suite captures the ping form request and Burp Repeater resends it with edited input. Only test on your own lab instance.

## $ setup

- DVWA is a PHP/MySQL app made to be attacked legally. Run it from a TryHackMe room, a VirtualBox VM from VulnHub, or the Docker image `vulnerables/web-dvwa`, then log in. Do not expose it to the internet.
- Configure the browser to use Burp's proxy. Turn **Intercept** on to hold a request, edit it, then Forward or Drop. HTTP history logs all traffic even when interception is off.

## $ steps

1. Start DVWA, set the security level to low, and open *Command Injection*.
2. Proxy the ping form through Burp Proxy, then send the request to Burp Repeater.
3. Try benign probes such as `127.0.0.1; whoami` to confirm the vulnerability, then compare the behavior at higher DVWA security levels.
4. Write up the fix using the mitigations below.

## $ code: vulnerable pattern (study example)

```php
$host = $_GET['host'];
$command = 'ping -c 4 ' . $host;
exec($command);
```

`$host` is concatenated into the command without validation, so a separator such as `;` lets extra commands run after `ping`.

## $ code: fixed versions (study examples)

```php
// PHP: validate then escape
$host = $_GET['host'] ?? '';
if (!filter_var($host, FILTER_VALIDATE_IP) && !preg_match('/^[A-Za-z0-9.-]{1,253}$/', $host)) { die('Invalid host'); }
exec('ping -c 4 ' . escapeshellarg($host), $out);
```

```python
# Python: no shell, argument list
import subprocess
subprocess.run(["ping", "-c", "4", host], check=True, shell=False)
```

## $ concepts used

- [[publication/concepts/os-command-injection|OS Command Injection]]
- [[publication/concepts/argument-injection|Argument Injection]]
- [[publication/concepts/command-name-injection|Command Name Injection]]
- [[publication/concepts/command-separators|Command Separators]]
- [[publication/concepts/safe-execution-apis|Safe Execution APIs]]
- [[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]]
- [[publication/concepts/parameterization|Parameterization]]
- [[publication/concepts/input-validation-security|Input Validation (Security)]]
- [[publication/concepts/burp-suite|Burp Suite]]
- [[publication/concepts/burp-proxy|Burp Proxy]]
- [[publication/concepts/burp-repeater|Burp Repeater]]
- [[publication/concepts/dvwa|DVWA]]
- [[publication/concepts/query-parameters|Query Parameters]]
- [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]]

---

Course notes: [[publication/ias-1/m6-os-command-injection|M6: OS Command Injection]] and [[publication/ias-1/m5-burp-suite|M5: Burp Suite Introduction]].
