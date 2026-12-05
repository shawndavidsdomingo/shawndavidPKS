---
title: Cross-Site Scripting (XSS)
tags: [course/ias-1, type/concept, status/done]
aliases: [XSS, CWE-79]
---

**Definition:** CWE-79, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'). Attackers inject malicious JavaScript into a vulnerable page, and the victim's browser runs it in the context of the web server's domain, which violates the same-origin policy. It happens when untrusted data enters a web application, is used to generate a page, and the application does not stop the data from containing content a browser can execute (JavaScript, HTML tags, HTML attributes, mouse events, Flash, ActiveX).

**Syntax / Usage:**

```text
<script>BOMB</script>    placeholder payload from the slide's diagram
```

**Parent concept:** [[publication/concepts/injection|Injection]]
**Related:** [[publication/concepts/same-origin-policy|Same-Origin Policy]], [[publication/concepts/xss-prevention|XSS Prevention]], [[publication/concepts/input-validation-security|Input Validation (Security)]], [[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]], [[publication/concepts/reflected-xss|Reflected XSS]], [[publication/concepts/stored-xss|Stored XSS]], [[publication/concepts/dom-based-xss|DOM-Based XSS]], [[publication/concepts/universal-xss|Universal XSS (uXSS)]], [[publication/concepts/self-xss|Self-XSS]]
