---
title: Reflected XSS
tags: [course/ias-1, type/concept, status/done]
aliases: [non-persistent XSS, type 1 XSS]
---

**Definition:** Malicious script is injected into a website's response to a user's request, through manipulated parameters in URLs, forms or other client-side requests. The unsanitized input is included in the generated page and the victim's browser executes it. It is non-persistent (the payload is not stored on the server) and only affects users through specific, crafted requests.

**Parent concept:** [[publication/concepts/cross-site-scripting-xss|Cross-Site Scripting (XSS)]]
