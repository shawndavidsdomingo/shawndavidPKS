---
title: "M6: OS Command Injection (CWE-78)"
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/os-command-injection|OS Command Injection]] happens when an application passes unsafe user input to a system shell, letting attackers run arbitrary OS commands with the application's privileges. Fix it by avoiding shells, quoting/escaping, parameterization, allowlist validation and least privilege.

## $ learning objectives
Define CWE-78; describe the two variants; identify consequences; recognize vulnerable code patterns.

## $ 1. why it is dangerous
- Arbitrary commands on the host; reachable through web apps without direct OS access.
- If the app runs with elevated privileges (e.g., setuid root), injected commands inherit them → violates [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]].

## $ 2. how it works
- Untrusted input (forms, cookies, headers) is concatenated into a command string.
- [[publication/concepts/command-separators|Command Separators]] (`; & && | ||`, newline) are interpreted by the shell (Unix, Windows cmd.exe) if not escaped, filtered or removed.


## $ 3. subtypes

| Variant | Description | Example |
|---|---|---|
| [[publication/concepts/argument-injection\|Argument Injection]] | Fixed program, attacker controls arguments; separators add commands after it | `system("nslookup [HOSTNAME]")` |
| [[publication/concepts/command-name-injection\|Command Name Injection]] | Input selects the program/command; `exec()`/`CreateProcess()` make chaining harder than shell calls | `exec([COMMAND])` |


## $ 4. code examples analyzed
**Example 1 (PHP ping, argument injection)**
```php
$host = $_GET['host'];
$command = 'ping -c 4 ' . $host;
exec($command);
```
Flaw: `$host` concatenated unvalidated. Test input `127.0.0.1; ls -l` runs `ls -l` after ping. Also try `&`, `&&`, `|`, `||`, `%0a`.


**Example 2 (C, env variable)**
```c
char* app_home = getenv("APP_HOME");
sprintf(command, "%s/scripts/startup.sh", app_home);
system(command);
```
Flaw: environment-controlled path to `system()`; an attacker who controls `APP_HOME` can point to a malicious `startup.sh` (command name/path injection). Also `sprintf` into 256 bytes risks overflow.


**Example 3 (Python)** `command = input("Enter command: "); os.system(command)` — input is the command; any command runs.

**Example 4 (PHP)**
`system('ls -l /home/' . $_POST["user"])` — appended `; <cmd>` runs extra commands (slide diagram: `LIST /home/;DELETE ALL FILES` as a conceptual example).

**Example 5 (Perl DNS lookup)**
`open($fh, "$nslookup $name|")` — `$name` is placed in a shell pipe-open. `escapeHTML()` only protects the *output* page; it does nothing to stop injection into the command.

## $ 5. mitigations
**Primary:** [[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]] — quote arguments, escape specials, strict allowlist (alphanumeric + whitespace), quote after escaping. [[publication/concepts/parameterization|Parameterization]] and [[publication/concepts/safe-execution-apis|Safe Execution APIs]] — `execl/execve` with argument arrays instead of `system()`, Perl `system` with a list, Windows `CreateProcess`, Java `Runtime.exec` without a shell. Pass sensitive data via file or stdin when supported.

**Defense in depth:** [[publication/concepts/input-validation-security|Input Validation]] (accept known good; validate length/type/range/syntax; never rely on denylists alone), attack-surface reduction (keep sensitive data server-side), vetted libraries, enforcement by conversion (map numeric IDs to filenames), least privilege.

**Fixed versions (study examples)**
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

## $ 6. lab application (DVWA)
1. Start DVWA ([[publication/concepts/dvwa|DVWA]]), set security level low, open *Command Injection*.
2. Proxy the ping form through [[publication/concepts/burp-proxy|Burp Proxy]]; send to [[publication/concepts/burp-repeater|Burp Repeater]].
3. Try benign probes (`127.0.0.1; whoami`) to confirm the vulnerability, then compare behaviors at higher DVWA security levels.
4. Write up the fix using the mitigations above. Only test on your own lab instance.

## $ further reading (from slides)
CWE-78 (cwe.mitre.org/data/definitions/78.html), PortSwigger OS command injection, Indusface, Bitdefender advisory on CVE-2024-4577, OWASP Command Injection.

## $ key takeaways
- Root cause: untrusted input inside a command string.
- Best fix: don't invoke a shell; pass arguments as arrays; escape/allowlist; least privilege.

---

## $ key terms

- [[publication/concepts/os-command-injection|OS Command Injection]]
- [[publication/concepts/argument-injection|Argument Injection]]
- [[publication/concepts/command-name-injection|Command Name Injection]]
- [[publication/concepts/command-separators|Command Separators]]
- [[publication/concepts/safe-execution-apis|Safe Execution APIs]]
- [[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]]
- [[publication/concepts/parameterization|Parameterization]]
- [[publication/concepts/input-validation-security|Input Validation (Security)]]

---

Previous: [[publication/ias-1/m5-burp-suite|M5: Burp Suite Introduction]] · Lab: [[publication/labs/dvwa-command-injection|DVWA Command Injection with Burp Suite]]
