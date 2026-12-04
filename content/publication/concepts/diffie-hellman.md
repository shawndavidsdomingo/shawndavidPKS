---
title: Diffie-Hellman
tags: [course/ias-1, type/concept, status/done]
aliases: [key exchange]
---

**Definition:** Key exchange letting two parties derive a shared secret over an insecure channel without transmitting it.

**Syntax / Usage:**

```text
a* = q^a mod p; b* = q^b mod p; x = (b*)^a mod p = (a*)^b mod p
```

**Related:** [[publication/concepts/public-key|Public Key]], [[publication/concepts/symmetric-encryption|Symmetric Encryption]]
