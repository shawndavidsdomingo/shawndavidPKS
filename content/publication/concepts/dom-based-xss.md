---
title: DOM-Based XSS
tags: [course/ias-1, type/concept, status/done]
aliases: [type 0 XSS]
---

**Definition:** A client-side vulnerability. The payload runs because of modifications to the DOM environment in the user's browser: JavaScript processes untrusted data from sources like the URL and uses it to update the DOM without proper sanitization. The malicious payload might never be sent to the server.

**Parent concept:** [[publication/concepts/cross-site-scripting-xss|Cross-Site Scripting (XSS)]]
