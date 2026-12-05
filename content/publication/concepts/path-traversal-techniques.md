---
title: Path Traversal Techniques
tags: [course/ias-1, type/concept, status/done]
---

**Definition:** The ways a traversal sequence can be written: plain dot-dot-slash, different path separators, and several encodings.

**Syntax / Usage:**

```text
Simple dot-dot-slash        ../
Path separator variations   /  \
Percent encoding            %2e%2e%2f
Double encoding             %252e%252e%252f
Unicode encoding            %u002e%u002e%u002f
Mangled paths               ....//...
NULL bytes                  %00
```

**Parent concept:** [[publication/concepts/path-traversal|Path Traversal]]
**Related:** [[publication/concepts/dot-dot-slash|Dot-Dot-Slash]]
