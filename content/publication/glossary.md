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

**[[publication/concepts/application-layer|Application Layer]]**
The top layer: the layer that the software on your computer interacts with. It tells your programs how to use the network layer, based on various protocols.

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

**[[publication/concepts/capture-filter|Capture Filter]]**
Filters packets while traffic is being captured. It is based on criteria such as IP addresses, ports and protocols, reduces the captured data volume, improves analysis efficiency and prevents buffer overflows.

**[[publication/concepts/casb|CASB]]**
Cloud Access Security Broker: ensures right device/right security, gives visibility into cloud use.

**[[publication/concepts/cdn|CDN]]**
Content Delivery Network: servers worldwide; users are served from the nearest one.

**[[publication/concepts/cellular-network|Cellular Network]]**
Network access for smartphones, tablets and wireless access points known as hotspots. Generations: 2G, 3G, LTE/4G and 5G. 5G is deployed in layers: low-band gives wide coverage, mid-band sits between, and high-band gives high speed.

**[[publication/concepts/certificate-authority|Certificate Authority]]**
Trusted entity that validates identity and issues signed digital certificates.

**[[publication/concepts/change-healthcare-breach|Change Healthcare Breach]]**
2024 BlackCat ransomware attack enabled by missing MFA on a Citrix server; ~$3.09B loss to UnitedHealth (per slide).

**[[publication/concepts/cia-triad|CIA Triad]]**
Confidentiality, Integrity, Availability: the core model for security policy and risk evaluation.

**[[publication/concepts/class|Class]]**
A blueprint that groups data (attributes) and behavior (methods) in one type. Objects are created from it.

**[[publication/concepts/cloud-computing|Cloud Computing]]**
Using a network of remote servers hosted on the internet to store, manage and process data instead of a local server or personal computer. Security benefits: public cloud providers have the resources to prevent physical theft of data, large providers employ 24/7 security teams, and high availability comes from large-scale redundancy of servers, load balancers and geographic distribution.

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

**[[publication/concepts/cross-site-scripting-xss|Cross-Site Scripting (XSS)]]**
CWE-79, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'). Attackers inject malicious JavaScript into a vulnerable page, and the victim's browser runs it in the context of the web server's domain, which violates the same-origin policy. It happens when untrusted data enters a web application, is used to generate a page, and the application does not stop the data from containing content a browser can execute (JavaScript, HTML tags, HTML attributes, mouse events, Flash, ActiveX).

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

**[[publication/concepts/dirbuster|DirBuster]]**
An OWASP tool that helps discover hidden directories and files.

**[[publication/concepts/display-filter|Display Filter]]**
Applied after traffic is captured. It is based on packet content (IP addresses, ports, protocols) and refines data that was already captured.

**[[publication/concepts/domain-name-system|Domain Name System (DNS)]]**
Helps a web browser find a website using human-readable names instead of numeric IP addresses, like a contact list on your phone. A DNS server turns names into numbers and numbers into names, then the browser reaches the web server at that IP address.

**[[publication/concepts/dom-based-xss|DOM-Based XSS]]**
A client-side vulnerability. The payload runs because of modifications to the DOM environment in the user's browser: JavaScript processes untrusted data from sources like the URL and uses it to update the DOM without proper sanitization. The malicious payload might never be sent to the server.

**[[publication/concepts/dos|DoS]]**
Denial of Service (and DDoS): overwhelming a system with traffic to make it unavailable.

**[[publication/concepts/dotdotpwn|DotDotPwn]]**
A tool designed specifically to test for directory traversal vulnerabilities.

**[[publication/concepts/dot-dot-slash|Dot-Dot-Slash]]**
In a file system tree, a single dot (.) is the current directory and a double dot (..) is the parent directory, the one right above. Path traversal exploits the parent-directory symbol: ../ on Unix/Linux and ..\ on Windows.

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

**[[publication/concepts/sql-escaping|Escaping User-Supplied Input (SQL)]]**
Adding backslashes or other characters before special SQL characters (for example, ' becomes \'). It is a fallback when prepared statements are not feasible, but it is complex, error-prone, often specific to the database type, and generally less secure than prepared statements. Use with extreme caution.

**[[publication/concepts/exception-handling|Exception Handling]]**
A way to catch errors that happen while a program runs, so the program can respond instead of crashing. In Python it uses `try`, `except`, `else`, and `finally`.

**[[publication/concepts/file-modes|File Modes ('w' and 'r')]]**
`'w'` opens a file for writing and overwrites existing content. `'r'` opens a file for reading.

**[[publication/concepts/file-synchronization|File Synchronization]]**
Keeps files in sync across devices through one account.

**[[publication/concepts/flutter-widget|Flutter Widget]]**
The basic building block of a Flutter interface. Every screen is a tree of widgets.

**[[publication/concepts/follow-tcp-stream|Follow TCP Stream]]**
Recreates a TCP stream in a readable format, which allows data such as images and files to be extracted from the capture. Right-click a packet and choose Follow → TCP Stream; a new window shows the entire conversation.

**[[publication/concepts/for-loop|for Loop]]**
Repeats a block of code once for each item in a sequence, such as a list. The indented code is the loop body, and the loop variable takes each item in turn.

**[[publication/concepts/four-layer-internet-model|Four-Layer Internet Model]]**
The Internet viewed as four layers that build on top of each other and constantly pass data back and forth: Application, Transport, Internet (or Network), and Network Interface.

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

**[[publication/concepts/internet-layer|Internet Layer]]**
The third layer (also called the Network layer): it takes outgoing data, separates it and puts it into small bundles called IP datagrams. Each datagram carries the source and destination addresses of the computers that are talking. Routing creates the datagrams, sorts them, then delivers them.

**[[publication/concepts/ip-address|IP Address]]**
A unique string of figures that identifies internet and network devices so they can send and receive messages. At the Internet layer these are logical addresses that are not permanently tied to a device like a MAC address, and a computer can have more than one IP address.

**[[publication/concepts/ip-routing|IP Routing]]**
Moving IP datagrams from source to destination: datagrams are created, sorted and delivered. The slides name three main ways to route data: packet switching, message switching and circuit switching. Packet switching is explained with the analogy of posting a letter to your mom.

**[[publication/concepts/ipv4|IPv4]]**
The IP address version established in 1981, with a 32-bit address. It is written in dotted-octet notation: four sets of numbers separated by dots. There are 65,535 ports associated with every IPv4 address.

**[[publication/concepts/ipv6|IPv6]]**
The IP address version established in 2012 (per the slide), with a 128-bit address.

**[[publication/concepts/left-join|LEFT JOIN]]**
A join that keeps every row from the left table and adds matching rows from the right table. Unmatched right-side columns are NULL.

**[[publication/concepts/lets-encrypt|Let's Encrypt]]**
Free, automated CA for website certificates.

**[[publication/concepts/list|List]]**
An ordered collection of items created with square brackets `[]`. Each item is accessed by its index (position), which starts at 0.

**[[publication/concepts/maas|MaaS]]**
Malware-as-a-Service: malware (e.g., RedLine Stealer) sold/rented to criminals.

**[[publication/concepts/mac-address|MAC Address]]**
A link-layer address that is permanently tied to a device's network interface, unlike an IP address. On a local network a device asks which MAC address belongs to an IP address (for example 10.0.0.4) and that device answers with its own MAC address. Every computer on the Internet has at least one MAC address and at least one IP address.

**[[publication/concepts/malvertising|Malvertising]]**
Malicious ads (LinkedIn, Facebook, YouTube) and 'Black SEO' poisoning used to distribute malware, increasingly with AI-made content.

**[[publication/concepts/metasploit|Metasploit]]**
A penetration testing framework with modules for testing and exploiting directory traversal.

**[[publication/concepts/mfa|MFA]]**
Multi-factor authentication; its absence on a Citrix server was the key weakness in the case study.

**[[publication/concepts/mitre-attck|MITRE ATT&CK]]**
Knowledge base of adversary Tactics, Techniques and Common Knowledge from real-world observation; post-compromise view.

**[[publication/concepts/modern-web|Modern Web]]**
Interactive, dynamic web (HTML5, CSS3, JS frameworks, HTTPS/2/3).

**[[publication/concepts/network-interface-layer|Network Interface Layer]]**
The bottom layer: it deals with the physical and electrical characteristics of your network connection and converts datagrams into signals. The 1s and 0s become electrical signals on wires, radio waves on Wi-Fi, or light pulses on fibre optic cables.

**[[publication/concepts/network-media|Network Media]]**
The three types of network media: wired Ethernet, Wi-Fi and cellular.

**[[publication/concepts/network-tap|Network Tap]]**
A device that copies network traffic for analysis. It can be in-line or out of band.

**[[publication/concepts/network-traffic-analysis|Network Traffic Analysis]]**
The act of examining network traffic. It characterizes the common ports and protocols in use, establishes a baseline for the network environment, monitors and responds to threats, and gives the greatest possible insight into an organization's network.

**[[publication/concepts/network-traffic-analysis-approaches|Network Traffic Analysis Approaches]]**
Four ways to analyze network traffic: descriptive, diagnostic, predictive and prescriptive analysis.

**[[publication/concepts/network-traffic-analysis-process|Network Traffic Analysis Process]]**
A four-step process: ingest traffic, reduce noise by filtering, analyze and explore, then detect and alert.

**[[publication/concepts/ngrep|NGrep]]**
Pattern-matching tool for network traffic, similar to grep but for packets.

**[[publication/concepts/nikto|Nikto]]**
A web server scanner that checks for dangerous files and outdated software.

**[[publication/concepts/non-repudiation|Non-repudiation]]**
Prevents parties from denying actions or messages (digital signatures).

**[[publication/concepts/os-command-injection|OS Command Injection]]**
CWE-78: attacker executes arbitrary OS commands via a vulnerable app passing unsafe input to a shell.

**[[publication/concepts/osi-model|OSI Model]]**
A 7-layer reference model for network communications. Layer 7 (Application) is the user interface (HTTP, FTP); layer 6 (Presentation) formats data (SSL, TLS); layer 5 (Session) manages connections; layer 4 (Transport) gives end-to-end connections (TCP, UDP); layer 3 (Network) handles addressing and routing (IP); layer 2 (Data Link) moves frames between devices (Ethernet).

**[[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]]**
Primary mitigation: quote arguments and escape special characters; strictest option is an allowlist.

**[[publication/concepts/owasp|OWASP]]**
Open Web Application Security Project; publishes the Top 10 web risks.

**[[publication/concepts/owasp-zap|OWASP ZAP]]**
Zed Attack Proxy: a free, open-source web application security scanner.

**[[publication/concepts/packet-switching|Packet Switching]]**
Data broken into small packets for transmission.

**[[publication/concepts/parameter-and-argument|Parameter and Argument]]**
Parameters are the inputs named in a function definition. Arguments are the actual values passed in the call.

**[[publication/concepts/parameterization|Parameterization]]**
Use structured APIs that separate data from commands.

**[[publication/concepts/path-traversal|Path Traversal]]**
A security vulnerability that lets attackers access files and directories outside the intended or restricted directory on a web server or application. The software builds file names or paths from external input and does not check that input carefully, so an attacker adds dot-dot-slash (../) sequences to move up the file system and reach sensitive files such as system files and user credentials. Also called directory traversal. The slides label it CWE-35.

**[[publication/concepts/path-traversal-prevention|Path Traversal Prevention]]**
Six defenses: validate and sanitize user input with an "accept known good" approach (allowlisting); use allow lists for file access; avoid using user input directly in file paths; use built-in path normalization functions to neutralize traversal sequences; apply access control and the principle of least privilege; and isolate execution environments by confining the application to a limited file system.

**[[publication/concepts/path-traversal-techniques|Path Traversal Techniques]]**
The ways a traversal sequence can be written: plain dot-dot-slash, different path separators, and several encodings.

**[[publication/concepts/penetration-testing|Penetration Testing]]**
Simulated cyber attack to check for exploitable vulnerabilities; actively exploits to prove a finding is genuine.

**[[publication/concepts/penetration-testing-life-cycle|Penetration Testing Life Cycle]]**
Six phases: Recon, Enumeration/Scanning, Gaining Access, Maintaining Access, Covering Tracks, Reporting.

**[[publication/concepts/phishing|Phishing]]**
Deceptive message that tricks a user into revealing credentials or running malware; a common initial foothold.

**[[publication/concepts/port|Port]]**
There are 65,535 ports associated with every single IPv4 address, and each port is allocated to a protocol.

**[[publication/concepts/prepared-statement|Prepared Statement (Parameterized Query)]]**
The database compiles the SQL query structure first, then adds user input as separate parameters that are treated as data only, never as executable code. It is the most effective way to prevent SQL injection.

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

**[[publication/concepts/reflected-xss|Reflected XSS]]**
Malicious script is injected into a website's response to a user's request, through manipulated parameters in URLs, forms or other client-side requests. The unsanitized input is included in the generated page and the victim's browser executes it. It is non-persistent (the payload is not stored on the server) and only affects users through specific, crafted requests.

**[[publication/concepts/risk|Risk]]**
Probability of a threat exploiting a vulnerability and the resulting business impact.

**[[publication/concepts/root-ca|Root CA]]**
Top of a trust chain: Root CA → Intermediate CA → site certificate.

**[[publication/concepts/rsa|RSA]]**
Asymmetric algorithm for encryption, key exchange and signatures; security rests on difficulty of factoring large primes; 2048/4096-bit keys.

**[[publication/concepts/safe-execution-apis|Safe Execution APIs]]**
Run programs with argument arrays instead of a shell string.

**[[publication/concepts/same-origin-policy|Same-Origin Policy]]**
A browser rule stating that scripts in one domain should not be able to access resources or run code in a different domain. XSS violates its intention because the script runs in the context of the web server's domain.

**[[publication/concepts/security-analyst|Security Analyst]]**
SOC role: monitors/responds to events, triages alerts, opens tickets for Tier 2 / IR review, configures monitoring tools.

**[[publication/concepts/self-xss|Self-XSS]]**
Tricks users into running malicious JavaScript in their own browser console. Attackers impersonate tech support or offer enticing "hacks", and code pasting is usually required. No direct website vulnerability is exploited, but successful attacks lead to account compromise, data theft or other malicious actions.

**[[publication/concepts/sha-256|SHA-256]]**
Widely used hash function; used for password storage, integrity and blockchains (Bitcoin, Ethereum).

**[[publication/concepts/single-tenancy-and-multitenancy|Single Tenancy and Multitenancy]]**
Single tenancy: dedicated resources per customer; multitenancy: shared infrastructure among customers.

**[[publication/concepts/soc|SOC]]**
Security Operations Center: monitors and analyzes security events, identifies and responds to threats.

**[[publication/concepts/span-port|Span Port]]**
A port on a networking device that copies frames and sends them to a collection point.

**[[publication/concepts/sql|SQL]]**
Structured Query Language: the standard language for interacting with relational databases. It is used to retrieve, insert, update and delete data.

**[[publication/concepts/sql-injection|SQL Injection]]**
CWE-89: improper neutralization of special elements used in an SQL command. It happens when an application builds an SQL query from untrusted data, such as user input, without cleaning it, so attackers can inject their own SQL code into the query. Impact: data breach, data loss or corruption, loss of accountability, denial of service, and in some cases full compromise of the database or web server.

**[[publication/concepts/sql-view|SQL View]]**
A saved query that behaves like a virtual table. It stores the query, not the data.

**[[publication/concepts/stored-procedure|Stored Procedure]]**
A named block of SQL saved inside the database and run on demand with `CALL`. It can take parameters and can return result sets.

**[[publication/concepts/stored-xss|Stored XSS]]**
Malicious script is stored on the server, commonly in databases, message forums, comment sections or user profiles. When a user views the page the browser executes the script. It is a significant threat because it affects multiple users and persists until the payload is removed.

**[[publication/concepts/string|String]]**
Text data wrapped in quotes (`"..."` or `'...'`). An f-string is a string prefixed with `f` that inserts variable values inside `{ }`.

**[[publication/concepts/switch-statement|Switch Statement]]**
A control statement that picks one block of code to run by comparing a value against a list of `case` labels.

**[[publication/concepts/symmetric-encryption|Symmetric Encryption]]**
One shared secret key encrypts and decrypts; fast, good for bulk data.

**[[publication/concepts/tangled-architecture|Tangled Architecture]]**
Security duties split between client and server make complexity hard to assess.

**[[publication/concepts/tcpdump|tcpdump]]**
Captures and analyzes network traffic from the command line.

**[[publication/concepts/tcpick|tcpick]]**
Command-line packet sniffer that specializes in TCP stream tracking and reassembly.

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

**[[publication/concepts/transport-layer|Transport Layer]]**
The second layer: it provides reliable communication between your computer and another computer. It defines the priority of service each software program receives and the status of the connections. Above all, it prioritizes network traffic.

**[[publication/concepts/tshark|Tshark]]**
Command-line network packet analyzer. It captures from a live network or from a file.

**[[publication/concepts/type-1-hypervisor|Type 1 Hypervisor]]**
Native/bare-metal: runs directly on hardware, OSes on top.

**[[publication/concepts/type-2-hypervisor|Type 2 Hypervisor]]**
Hosted: runs as an application on a host OS.

**[[publication/concepts/universal-xss|Universal XSS (uXSS)]]**
Exploits flaws in the web browser or browser extensions so malicious script can run on any website the user visits. It circumvents the security of individual web applications and is critical because of its wide-ranging impact.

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

**[[publication/concepts/wi-fi|Wi-Fi]]**
Wireless networking with three physical modes of operation: infrastructure, ad hoc, and mesh topology.

**[[publication/concepts/wired-ethernet|Wired Ethernet]]**
A flexible standard that can operate over many different types of cables. The challenge is giving devices access to transmit on a shared medium. Two options avoid collisions: collision detection and collision avoidance.

**[[publication/concepts/wireshark|Wireshark]]**
A free, open-source network traffic analyzer with a graphical interface. It is multi-platform, captures live data from many interface types, inspects hundreds of protocols in depth, and has both graphical and TTY interfaces plus decryption capabilities.

**[[publication/concepts/wireshark-packet-panes|Wireshark Packet Panes]]**
Wireshark uses a color-coded layout. The Packet List (orange) summarizes each packet with customizable columns. Packet Details (blue) gives in-depth protocol inspection as an OSI model breakdown. Packet Bytes (green) shows ASCII or hex output and highlights the selected field.

**[[publication/concepts/wireshark-statistics|Wireshark Statistics]]**
Gives insight into the examined data with many built-in plugins: detailed reports on network traffic, top talkers, conversations between two specific hosts, and a breakdown by IP and protocol.

**[[publication/concepts/with-statement|with Statement]]**
Opens a file and closes it automatically when the block ends.

**[[publication/concepts/writing-to-files|Writing to Files]]**
Open a file in write mode (`'w'`) and use `.write()`. `'w'` creates the file if it does not exist but completely overwrites it if it does.

**[[publication/concepts/x509-certificate|X.509 Certificate]]**
Standard digital certificate binding an identity to a public key, signed by a CA.

**[[publication/concepts/xss-prevention|XSS Prevention]]**
Five defenses: input validation, contextual output encoding/escaping, sanitization, HttpOnly cookies, and a Content Security Policy (CSP).

---

Back to the [[publication/az-index|A-Z Index]]. Back to [[publication/index|Publication home]].