---
title: Cross-Site Scripting (XSS)
tags: [course/ias-1, type/notes, status/done]
---

> **Summary:** [[publication/concepts/cross-site-scripting-xss|Cross-Site Scripting (XSS)]] (CWE-79) lets an attacker run script in a victim's browser in the context of the vulnerable site, violating the [[publication/concepts/same-origin-policy|Same-Origin Policy]]. It comes in reflected, stored, DOM-based, universal and self forms, and is prevented with validation, output encoding, sanitization, HttpOnly cookies and CSP.

## $ what xss is

- XSS is a web security vulnerability where attackers compromise users' interactions with a vulnerable application.
- Improper neutralization of user input is a cause.
- CWE-79: Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting').
- Goal: circumvent the same-origin policy.

## $ how xss works

![[images/ias-1/xss-flow.png|Attacker posts a script, the website serves it to Alice]]

- Attackers inject malicious JavaScript into a vulnerable web page.
- The victim's browser executes the malicious script.
- The attacker compromises the user's interaction with the application, and the same-origin policy is violated.
- Example in the slides: a welcome message that is displayed from a URL parameter without proper input handling.
- In the diagram, Mallory posts a message containing a script to a website; the website then shows Alice a page that includes Mallory's script, and Alice's browser runs it.

## $ when xss vulnerabilities occur

1. Untrusted data enters a web application, typically from a web request.
2. The application dynamically generates a web page that contains this untrusted data.
3. During page generation, the application does not prevent the data from containing content a browser can execute, such as JavaScript, HTML tags, HTML attributes, mouse events, Flash or ActiveX.
4. A victim visits the generated page in a browser, and the page contains the malicious script injected through the untrusted data.
5. Because the script comes from a page sent by the web server, the victim's browser executes it in the context of the web server's domain.
6. This effectively violates the intention of the [[publication/concepts/same-origin-policy|Same-Origin Policy]]: scripts in one domain should not be able to access resources or run code in a different domain.

## $ types of xss attacks

| Type | Also called | Key point |
| ---- | ----------- | --------- |
| [[publication/concepts/reflected-xss\|Reflected XSS]] | non-persistent, type 1 | payload comes back in the response to a crafted request and is not stored on the server |
| [[publication/concepts/stored-xss\|Stored XSS]] | persistent, type 2 | payload is stored on the server (databases, forums, comments, profiles) and hits every viewer |
| [[publication/concepts/dom-based-xss\|DOM-Based XSS]] | type 0 | client-side; JavaScript updates the DOM from untrusted data such as the URL, possibly without ever reaching the server |
| [[publication/concepts/universal-xss\|Universal XSS (uXSS)]] | uXSS | exploits flaws in the browser or its extensions, so script can run on any website |
| [[publication/concepts/self-xss\|Self-XSS]] | | tricks users into pasting malicious JavaScript into their own console; no website flaw exploited |

## $ consequences

- Session hijacking, data theft, defacement of the website, malware distribution, account takeover, unauthorized actions and further attacks.
- Cookie theft and webpage defacement.
- An iFrame overlay to facilitate phishing and credential theft.
- A hidden iFrame that loads malicious JavaScript to attempt exploits on the victim's machine.
- Redirection to other websites to facilitate malware delivery.
- Injecting malicious JavaScript to turn the compromised site into a drive-by download site.

## $ reflected xss

- Malicious scripts are injected into a website's response to a user's request, through manipulated parameters in URLs, forms or other client-side requests.
- Unsanitized input containing the script is included in the generated page, and the victim's browser executes it.
- Non-persistent: the payload is not stored on the server, so it only affects users through specific, crafted requests.

## $ stored xss

- Malicious scripts are stored on the server, commonly in databases, message forums, comment sections and user profiles.
- When a user views the page, the browser executes the script.
- A significant threat because it affects multiple users, and it persists until the payload is removed.

## $ dom-based xss

- A client-side vulnerability: the payload runs because of modifications to the DOM environment in the user's browser.
- JavaScript code processes untrusted data from sources like the URL and uses it to update the DOM without proper sanitization.
- The malicious payload might not be sent to the server at all.

## $ universal xss and self-xss

- **uXSS:** exploits flaws in the web browser or browser extensions; enables script execution on any website visited; circumvents the security of individual web applications; critical because of its wide-ranging impact.
- **Self-XSS:** tricks users into running malicious JavaScript in their browser console. Attackers impersonate tech support or offer enticing "hacks", code pasting is usually required, and successful attacks lead to account compromise, data theft or other malicious actions.

## $ exploitation example: forkcms

The deck walks through the Fork CMS advisory HTB23075 (CVE-2012-1188), a cross-site scripting vulnerability in Fork CMS before version 3.2.7 that lets remote attackers inject arbitrary web script or HTML through specific parameters.

- **Cookie theft:** a malicious user can steal cookies and use them to gain access to the application. Exploitation needs a logged-in user to follow a specially crafted link to the vulnerable site.
- The slides also show the crafted link, the page source where the injected script appears, and a sample attacker script and collector page. That attack code is not reproduced in these notes.

## $ xss prevention

[[publication/concepts/xss-prevention|XSS Prevention]]:

- Input validation. See [[publication/concepts/input-validation-security|Input Validation (Security)]].
- Contextual output encoding/escaping. See [[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]].
- Sanitization.
- HttpOnly cookies.
- Content Security Policy (CSP).

## $ key terms

- [[publication/concepts/cross-site-scripting-xss|Cross-Site Scripting (XSS)]]
- [[publication/concepts/same-origin-policy|Same-Origin Policy]]
- [[publication/concepts/reflected-xss|Reflected XSS]]
- [[publication/concepts/stored-xss|Stored XSS]]
- [[publication/concepts/dom-based-xss|DOM-Based XSS]]
- [[publication/concepts/universal-xss|Universal XSS (uXSS)]]
- [[publication/concepts/self-xss|Self-XSS]]
- [[publication/concepts/xss-prevention|XSS Prevention]]

---

Back to the [[publication/ias-1/index|course page]].
