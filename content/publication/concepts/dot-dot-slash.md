---
title: Dot-Dot-Slash
tags: [course/ias-1, type/concept, status/done]
aliases: [parent directory sequence]
---

**Definition:** In a file system tree, a single dot (.) is the current directory and a double dot (..) is the parent directory, the one right above. Path traversal exploits the parent-directory symbol: ../ on Unix/Linux and ..\ on Windows.

**Syntax / Usage:**

```text
.     current directory
..    parent directory
../   parent-directory sequence on Unix/Linux
..\   parent-directory sequence on Windows
```

**Parent concept:** [[publication/concepts/path-traversal|Path Traversal]]
