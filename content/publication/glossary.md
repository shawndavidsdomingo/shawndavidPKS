---
title: Glossary
tags:
  - type/index
  - status/done
---

Short definitions of every finished term. Full notes (syntax and lab application) are linked from each term.

## $ terms

**[[publication/concepts/aes|AES]]**
Current global symmetric standard; 128/192/256-bit keys; fast in hardware and software.

**[[publication/concepts/argument-injection|Argument Injection]]**
App runs a fixed program but puts attacker input in its arguments; separators let attacker append commands.

**[[publication/concepts/arpanet|ARPANET]]**
1969 precursor of the internet; decentralized, packet-switched research network.

**[[publication/concepts/asset|Asset]]**
Anything of value that needs protecting; tangible (servers, buildings) or intangible (data, IP, reputation).

**[[publication/concepts/asymmetric-encryption|Asymmetric Encryption]]**
Mathematically linked public/private key pair; public encrypts, private decrypts.

**[[publication/concepts/authentication|Authentication]]**
Verifies the identity of users or systems.

**[[publication/concepts/availability|Availability]]**
Timely, reliable access for authorized users. Controls: HA/load balancing, DR and immutable backups, DDoS mitigation, redundancy (RAID).

**[[publication/concepts/binary-search|Binary Search]]**
A search algorithm for a sorted list. It compares the target with the middle element and discards the half that cannot contain it. It runs in O(log n), compared with O(n) for Linear Search.

**[[publication/concepts/blue-team|Blue Team]]**
Defensive security: monitor traffic, deploy firewalls/controls and close gaps before adversaries find them.

**[[publication/concepts/broken-access-control|Broken Access Control]]**
#1 risk in OWASP Top 10 2021 and 2025.

**[[publication/concepts/burp-intruder|Burp Intruder]]**
Automates customized attacks with payload positions marked §…§.

**[[publication/concepts/burp-proxy|Burp Proxy]]**
Intercepting middleman between browser and server; view/modify requests and responses.

**[[publication/concepts/burp-repeater|Burp Repeater]]**
Modify and resend a single HTTP/WebSocket message repeatedly.

**[[publication/concepts/burp-scanner|Burp Scanner]]**
Automatically finds security flaws (Professional edition).

**[[publication/concepts/burp-sequencer|Burp Sequencer]]**
Analyzes randomness quality of session tokens.

**[[publication/concepts/burp-suite|Burp Suite]]**
Integrated platform for web security testing used by pros and bug bounty hunters.

**[[publication/concepts/casb|CASB]]**
Cloud Access Security Broker: ensures right device/right security, gives visibility into cloud use.

**[[publication/concepts/cdn|CDN]]**
Content Delivery Network: servers worldwide; users are served from the nearest one.

**[[publication/concepts/certificate-authority|Certificate Authority]]**
Trusted entity that validates identity and issues signed digital certificates.

**[[publication/concepts/change-healthcare-breach|Change Healthcare Breach]]**
2024 BlackCat ransomware attack enabled by missing MFA on a Citrix server; ~$3.09B loss to UnitedHealth (per slide).

**[[publication/concepts/cia-triad|CIA Triad]]**
Confidentiality, Integrity, Availability: the core model for security policy and risk evaluation.

**[[publication/concepts/class|Class]]**
A blueprint that groups data (attributes) and behavior (methods) in one type. Objects are created from it.

**[[publication/concepts/cloud-storage|Cloud Storage]]**
Space on cloud servers; 3 varieties: storage apps, file synchronization, CDN.

**[[publication/concepts/command-name-injection|Command Name Injection]]**
Attacker input selects the program/command to run.

**[[publication/concepts/command-separators|Command Separators]]**
Shell metacharacters that chain commands.

**[[publication/concepts/community-cloud|Community Cloud]]**
Resources/costs shared by organizations with a common need; connecting inherits their risks.

**[[publication/concepts/condition|Condition]]**
An expression that is true or false, such as the comparison `temperature > 0`.

**[[publication/concepts/confidentiality|Confidentiality]]**
Data is accessed only by authorized entities. Controls: least privilege, IAM/MFA, encryption (AES-256 at rest, TLS 1.3 in transit).

**[[publication/concepts/constructor-overloading|Constructor Overloading]]**
Defining more than one constructor in the same class, each with a different parameter list.

**[[publication/concepts/csr|CSR]]**
Certificate Signing Request: identifying info + public key submitted to a CA.

**[[publication/concepts/cursor|Cursor]]**
A database object that points to the result of a query. In Db2, a cursor declared `WITH RETURN` sends its result set back to the caller.

**[[publication/concepts/cybersecurity|Cybersecurity]]**
Practice of protecting computer systems, networks and sensitive data from theft, damage or unauthorized access.

**[[publication/concepts/des|DES]]**
Legacy symmetric cipher, 64-bit blocks, 56-bit key; brute-forceable; replaced by AES. Feistel structure.

**[[publication/concepts/dfir|DFIR]]**
Digital Forensics / Incident Response: examine digital evidence, work out what happened and how to prevent recurrence.

**[[publication/concepts/diffie-hellman|Diffie-Hellman]]**
Key exchange letting two parties derive a shared secret over an insecure channel without transmitting it.

**[[publication/concepts/digital-signature|Digital Signature]]**
Proves origin and integrity of a message using the signer's private key.

**[[publication/concepts/dos|DoS]]**
Denial of Service (and DDoS): overwhelming a system with traffic to make it unavailable.

**[[publication/concepts/drive-by-compromise|Drive-by Compromise]]**
Infection that occurs merely by visiting a malicious/compromised page or ad.

**[[publication/concepts/dsa|DSA]]**
Digital Signature Standard: signatures only, based on modular exponentiation/discrete logs.

**[[publication/concepts/dvwa|DVWA]]**
Damn Vulnerable Web Application: PHP/MySQL app for legally practicing web attacks.

**[[publication/concepts/ecdsa|ECDSA]]**
Elliptic-curve DSA; same security with smaller keys (256-bit ≈ 3072-bit RSA).

**[[publication/concepts/encapsulation|Encapsulation]]**
Keeping an object's data private and allowing access only through public getters and setters.

**[[publication/concepts/encryption|Encryption]]**
Converts data into unreadable ciphertext to protect it.

**[[publication/concepts/end-to-end-encryption|End-to-End Encryption]]**
Only the sender and final recipient hold keys (Signal, PGP).

**[[publication/concepts/exception-handling|Exception Handling]]**
A way to catch errors that happen while a program runs, so the program can respond instead of crashing. In Python it uses `try`, `except`, `else`, and `finally`.

**[[publication/concepts/file-modes|File Modes ('w' and 'r')]]**
`'w'` opens a file for writing and overwrites existing content. `'r'` opens a file for reading.

**[[publication/concepts/file-synchronization|File Synchronization]]**
Keeps files in sync across devices through one account.

**[[publication/concepts/flutter-widget|Flutter Widget]]**
The basic building block of a Flutter interface. Every screen is a tree of widgets.

**[[publication/concepts/for-loop|for Loop]]**
Repeats a block of code once for each item in a sequence, such as a list. The indented code is the loop body, and the loop variable takes each item in turn.

**[[publication/concepts/fragment|Fragment]]**
Section anchor after #; scrolls to element ID.

**[[publication/concepts/function|Function]]**
A named, reusable block of code created with `def`. It performs a specific task when it is called, which organizes code and avoids repetition. `return` sends a result back to whoever called the function.

**[[publication/concepts/hash-function|Hash Function]]**
One-way function giving a fixed-length digest; tiny input change gives a completely different digest.

**[[publication/concepts/hybrid-cloud|Hybrid Cloud]]**
Mix of private and public; strict rules needed for data in each portion.

**[[publication/concepts/hypervisor|Hypervisor]]**
Software that creates and runs virtual machines by virtualizing hardware.

**[[publication/concepts/if-else-statement|if/else Statement]]**
Lets code make decisions. It checks whether a condition is true and runs a specific block based on the result.

**[[publication/concepts/list-index|Index (List)]]**
The position of an item in a list. The first item is at index 0.

**[[publication/concepts/infostealer|Infostealer]]**
Malware (e.g., Vidar, RedLine, Raccoon) that harvests credentials and data and sends them to a C2 server.

**[[publication/concepts/injection|Injection]]**
Untrusted data interpreted as code/commands (SQLi, XSS, OS command injection).

**[[publication/concepts/input-validation|Input Validation]]**
Checking what a user types before the program uses it, and asking again or showing an error when it is not acceptable.

**[[publication/concepts/input-validation-security|Input Validation (Security)]]**
Defense in depth: allowlist ('accept known good') validation; denylists alone are bypassable.

**[[publication/concepts/integrity|Integrity]]**
Data is accurate, complete and untampered. Controls: hashing (SHA-256), digital signatures, FIM, change management.

**[[publication/concepts/left-join|LEFT JOIN]]**
A join that keeps every row from the left table and adds matching rows from the right table. Unmatched right-side columns are NULL.

**[[publication/concepts/lets-encrypt|Let's Encrypt]]**
Free, automated CA for website certificates.

**[[publication/concepts/list|List]]**
An ordered collection of items created with square brackets `[]`. Each item is accessed by its index (position), which starts at 0.

**[[publication/concepts/maas|MaaS]]**
Malware-as-a-Service: malware (e.g., RedLine Stealer) sold/rented to criminals.

**[[publication/concepts/malvertising|Malvertising]]**
Malicious ads (LinkedIn, Facebook, YouTube) and 'Black SEO' poisoning used to distribute malware, increasingly with AI-made content.

**[[publication/concepts/mfa|MFA]]**
Multi-factor authentication; its absence on a Citrix server was the key weakness in the case study.

**[[publication/concepts/mitre-attck|MITRE ATT&CK]]**
Knowledge base of adversary Tactics, Techniques and Common Knowledge from real-world observation; post-compromise view.

**[[publication/concepts/modern-web|Modern Web]]**
Interactive, dynamic web (HTML5, CSS3, JS frameworks, HTTPS/2/3).

**[[publication/concepts/non-repudiation|Non-repudiation]]**
Prevents parties from denying actions or messages (digital signatures).

**[[publication/concepts/os-command-injection|OS Command Injection]]**
CWE-78: attacker executes arbitrary OS commands via a vulnerable app passing unsafe input to a shell.

**[[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]]**
Primary mitigation: quote arguments and escape special characters; strictest option is an allowlist.

**[[publication/concepts/owasp|OWASP]]**
Open Web Application Security Project; publishes the Top 10 web risks.

**[[publication/concepts/packet-switching|Packet Switching]]**
Data broken into small packets for transmission.

**[[publication/concepts/parameter-and-argument|Parameter and Argument]]**
Parameters are the inputs named in a function definition. Arguments are the actual values passed in the call.

**[[publication/concepts/parameterization|Parameterization]]**
Use structured APIs that separate data from commands.

**[[publication/concepts/penetration-testing|Penetration Testing]]**
Simulated cyber attack to check for exploitable vulnerabilities; actively exploits to prove a finding is genuine.

**[[publication/concepts/penetration-testing-life-cycle|Penetration Testing Life Cycle]]**
Six phases: Recon, Enumeration/Scanning, Gaining Access, Maintaining Access, Covering Tracks, Reporting.

**[[publication/concepts/phishing|Phishing]]**
Deceptive message that tricks a user into revealing credentials or running malware; a common initial foothold.

**[[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]]**
Give each user/process only the access it needs.

**[[publication/concepts/print-function|print() Function]]**
Displays output (text or variable values) on the screen. Text, called a string, must be enclosed in quotes.

**[[publication/concepts/private-cloud|Private Cloud]]**
Internal environment; the organization designs, implements and operates it.

**[[publication/concepts/private-key|Private Key]]**
Kept secret; used to decrypt (or sign).

**[[publication/concepts/public-cloud|Public Cloud]]**
Most common/inexpensive model; provider offers resources over the internet.

**[[publication/concepts/public-key|Public Key]]**
Shared openly; used to encrypt (or verify signatures).

**[[publication/concepts/query-parameters|Query Parameters]]**
name=value pairs after ?, separated by &.

**[[publication/concepts/ransomware|Ransomware]]**
Malware that encrypts files and demands payment (an availability attack).

**[[publication/concepts/reading-from-files|Reading from Files]]**
Open a file in read mode (`'r'`). The `.read()` method returns the entire content as a single string.

**[[publication/concepts/recon|Recon]]**
First pen-test phase ('Discovering the Target'): passive information gathering.

**[[publication/concepts/red-team|Red Team]]**
Offensive security: hack things before threat actors do; simulate real-world attacks to find weaknesses.

**[[publication/concepts/red-team-operator|Red Team Operator]]**
Simulates adversary tactics to test defenses; builds tools and infrastructure for red-team exercises.

**[[publication/concepts/risk|Risk]]**
Probability of a threat exploiting a vulnerability and the resulting business impact.

**[[publication/concepts/root-ca|Root CA]]**
Top of a trust chain: Root CA → Intermediate CA → site certificate.

**[[publication/concepts/rsa|RSA]]**
Asymmetric algorithm for encryption, key exchange and signatures; security rests on difficulty of factoring large primes; 2048/4096-bit keys.

**[[publication/concepts/safe-execution-apis|Safe Execution APIs]]**
Run programs with argument arrays instead of a shell string.

**[[publication/concepts/security-analyst|Security Analyst]]**
SOC role: monitors/responds to events, triages alerts, opens tickets for Tier 2 / IR review, configures monitoring tools.

**[[publication/concepts/sha-256|SHA-256]]**
Widely used hash function; used for password storage, integrity and blockchains (Bitcoin, Ethereum).

**[[publication/concepts/single-tenancy-and-multitenancy|Single Tenancy and Multitenancy]]**
Single tenancy: dedicated resources per customer; multitenancy: shared infrastructure among customers.

**[[publication/concepts/soc|SOC]]**
Security Operations Center: monitors and analyzes security events, identifies and responds to threats.

**[[publication/concepts/sql-view|SQL View]]**
A saved query that behaves like a virtual table. It stores the query, not the data.

**[[publication/concepts/stored-procedure|Stored Procedure]]**
A named block of SQL saved inside the database and run on demand with `CALL`. It can take parameters and can return result sets.

**[[publication/concepts/string|String]]**
Text data wrapped in quotes (`"..."` or `'...'`). An f-string is a string prefixed with `f` that inserts variable values inside `{ }`.

**[[publication/concepts/switch-statement|Switch Statement]]**
A control statement that picks one block of code to run by comparing a value against a list of `case` labels.

**[[publication/concepts/symmetric-encryption|Symmetric Encryption]]**
One shared secret key encrypts and decrypts; fast, good for bulk data.

**[[publication/concepts/tangled-architecture|Tangled Architecture]]**
Security duties split between client and server make complexity hard to assess.

**[[publication/concepts/threat|Threat]]**
Any circumstance or event with the potential to harm an asset; intentional, accidental or natural.

**[[publication/concepts/threat-framework|Threat Framework]]**
Standardized method to analyze, categorize and mitigate threats.

**[[publication/concepts/threat-hunter|Threat Hunter]]**
Ethical hacker who proactively searches for threats; does PoC testing with a breach mindset.

**[[publication/concepts/three-pillars-of-cybersecurity|Three Pillars of Cybersecurity]]**
People, Process, Technology; all three are required for effective defense.

**[[publication/concepts/tls|TLS]]**
Protocol securing web traffic (HTTPS); relies on certificates.

**[[publication/concepts/transport-encryption|Transport Encryption]]**
Encrypts data only between device and server; provider can read it (HTTPS/TLS).

**[[publication/concepts/type-1-hypervisor|Type 1 Hypervisor]]**
Native/bare-metal: runs directly on hardware, OSes on top.

**[[publication/concepts/type-2-hypervisor|Type 2 Hypervisor]]**
Hosted: runs as an application on a host OS.

**[[publication/concepts/url|URL]]**
Uniform Resource Locator: address of a resource.

**[[publication/concepts/user-defined-function|User-Defined Function]]**
A function you write yourself in the database. It takes parameters and returns a value, so it can be used inside queries and procedures.

**[[publication/concepts/variable|Variable]]**
A name used to store a piece of data so you can label information and refer to it later. Assignment (`=`) stores the value on the right into the name on the left; it does not mean "equals" here.

**[[publication/concepts/virtualization|Virtualization]]**
Running virtualized OSes on shared physical hardware.

**[[publication/concepts/vulnerability|Vulnerability]]**
Flaw in security procedures, design, implementation or internal controls; technical or human.

**[[publication/concepts/vulnerability-assessor|Vulnerability Assessor]]**
Role that scans systems for weaknesses, validates scan results and applies remediation.

**[[publication/concepts/vulnerability-scanning|Vulnerability Scanning]]**
Systematic, automated review of security weaknesses using known-vulnerability signatures; results must be manually validated.

**[[publication/concepts/web-10|Web 1.0]]**
The old/static web: static HTML pages, read-only.

**[[publication/concepts/web-security|Web Security]]**
Protecting websites, web apps and services from unauthorized access, use, disclosure, disruption, modification or destruction.

**[[publication/concepts/web-security-academy|Web Security Academy]]**
PortSwigger's free online training with labs.

**[[publication/concepts/with-statement|with Statement]]**
Opens a file and closes it automatically when the block ends.

**[[publication/concepts/writing-to-files|Writing to Files]]**
Open a file in write mode (`'w'`) and use `.write()`. `'w'` creates the file if it does not exist but completely overwrites it if it does.

**[[publication/concepts/x509-certificate|X.509 Certificate]]**
Standard digital certificate binding an identity to a public key, signed by a CA.

---

Back to the [[publication/az-index|A-Z Index]]. Back to [[publication/index|Publication home]].