---
title: Path Traversal
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/path-traversal|Path Traversal]] (CWE-35 on the slides) lets an attacker reach files outside the intended directory by feeding crafted paths to software that builds file names from external input. Defend with allowlists, path normalization, least privilege and isolation.

## $ file system

File systems are organized like a tree, with directories (folders) inside other directories. Special symbols navigate the tree: a single dot (.) is the current directory and a double dot (..) is the parent directory. Directory traversal attacks often exploit this parent directory symbol, `../` on Unix/Linux or `..\` on Windows. See [[publication/concepts/dot-dot-slash|Dot-Dot-Slash]].

## $ directory traversal attacks

1. A directory traversal attack is also known as a path traversal attack.
2. Input is not checked carefully enough.
3. An attacker accesses unauthorized files or directories.
4. The software builds file names or paths using external input.

## $ cwe-35: path traversal

- Allows attackers to access restricted files and directories.
- Manipulates user input to construct file paths.
- Inserts "dot-dot-slash" (`../`) sequences to navigate up the file system.
- Accesses sensitive information such as system files and user credentials.

> Slide note: the deck labels this weakness CWE-35. MITRE's entry titled "Path Traversal" is usually listed as CWE-22, so check which number your course expects before quoting it.

## $ how the attack works

![[images/ias-1/path-traversal-diagram.png|Directory traversal attack in four steps]]

- Attackers input malicious path traversal sequences (for example `../` or `%2e%2e%2f`).
- The malicious input is used to construct file paths, and a lack of input sanitization allows the traversal.
- Attackers then access files outside the intended directory.
- Example: `/safedir/../etc/passwd` resolves to `/etc/passwd`.

The diagram's four steps: (1) the attacker finds a web application with insufficient filtering of browser input; (2) a valid GET request retrieves an expected file; (3) the attacker modifies the URL with `../` to reach a file in a higher directory; (4) the request succeeds and exposes a file with sensitive information because there was no proper validation.

## $ consequences

- **Unauthorized access to sensitive information:** confidential files outside the web root, such as system configuration files, password files (`/etc/passwd` on Unix-like systems), database credentials or application source code, leading to data breaches and privacy violations.
- **Modification or deletion of files:** in some cases critical files can be changed or deleted, causing malfunctions, service disruption, data loss and financial impact.
- **Further system compromise:** the files reveal the server's architecture, configuration and security measures, which can be used to plan more sophisticated attacks and possibly a full system compromise.

## $ techniques

[[publication/concepts/path-traversal-techniques|Path Traversal Techniques]]:

| Technique | Form |
| --------- | ---- |
| Simple dot-dot-slash | `../` |
| Path separator variations | `/` and `\` |
| Percent encoding | `%2e%2e%2f` |
| Double encoding | `%252e%252e%252f` |
| Unicode encoding | `%u002e%u002e%u002f` |
| Mangled paths | `....//...` |
| NULL bytes | `%00` |

## $ preventing directory traversal

[[publication/concepts/path-traversal-prevention|Path Traversal Prevention]]:

- Validate and sanitize user input with an "accept known good" approach (allowlisting). See [[publication/concepts/input-validation-security|Input Validation (Security)]].
- Use allow lists for file access: explicitly define the allowed files or directories.
- Avoid using user input directly in file paths: construct file paths carefully.
- Use built-in functions for path normalization to neutralize traversal sequences.
- Implement access control measures: apply the [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]].
- Isolate execution environments: confine the application to a limited file system.

## $ tools

- [[publication/concepts/burp-suite|Burp Suite]]: web application security testing platform whose scanner can automatically detect directory traversal.
- [[publication/concepts/owasp-zap|OWASP ZAP]]: free and open-source web application security scanner.
- [[publication/concepts/nikto|Nikto]]: web server scanner that checks for dangerous files and outdated software.
- [[publication/concepts/dotdotpwn|DotDotPwn]]: tool designed specifically to test for directory traversal vulnerabilities.
- [[publication/concepts/metasploit|Metasploit]]: penetration testing framework with modules for testing and exploiting directory traversal.
- [[publication/concepts/dirbuster|DirBuster]]: OWASP tool that helps discover hidden directories and files.

## $ examples from the slides

**Example 1.** Pages that take a file or page name as a parameter (for example `get-files.jsp?file=report.pdf`, `get-page.php?home=aaa.html`, `some-page.asp?page=index.html`) let an attacker insert a malicious string as the parameter to reach files outside the web publish directory, for example by prefixing the file name with several `../` sequences. The same idea reaches password files on \*NIX systems such as `/etc/shadow` and `/etc/passwd`. On Windows an attacker can only navigate within the partition that holds the web root; on Linux they can navigate the whole disk.

**Example 2.** It is also possible to make the application include files and scripts located on an external website by passing that site's address as the page parameter.

**Example 4** (from the Wikipedia article on directory traversal). A typical vulnerable application:

```php
<?php
$template = 'blue.php';
if ( is_set( $_COOKIE['TEMPLATE'] ) )
   $template = $_COOKIE['TEMPLATE'];
include ( "/home/users/phpguru/templates/" . $template );
?>
```

A request that sets the `TEMPLATE` cookie to a long run of `../` followed by `etc/passwd` makes `include()` traverse to the root directory and include the UNIX password file `/etc/passwd`, which is a common file for demonstrating directory traversal because crackers use it to try to crack passwords.

## $ key terms

- [[publication/concepts/path-traversal|Path Traversal]]
- [[publication/concepts/dot-dot-slash|Dot-Dot-Slash]]
- [[publication/concepts/path-traversal-techniques|Path Traversal Techniques]]
- [[publication/concepts/path-traversal-prevention|Path Traversal Prevention]]
- [[publication/concepts/owasp-zap|OWASP ZAP]]
- [[publication/concepts/nikto|Nikto]]
- [[publication/concepts/dotdotpwn|DotDotPwn]]
- [[publication/concepts/metasploit|Metasploit]]
- [[publication/concepts/dirbuster|DirBuster]]

---

Back to the [[publication/ias-1/index|course page]].
