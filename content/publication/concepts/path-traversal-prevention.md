---
title: Path Traversal Prevention
tags: [course/ias-1, type/concept, status/done]
---

**Definition:** Six defenses: validate and sanitize user input with an "accept known good" approach (allowlisting); use allow lists for file access; avoid using user input directly in file paths; use built-in path normalization functions to neutralize traversal sequences; apply access control and the principle of least privilege; and isolate execution environments by confining the application to a limited file system.

**Parent concept:** [[publication/concepts/path-traversal|Path Traversal]]
**Related:** [[publication/concepts/input-validation-security|Input Validation (Security)]], [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]]
