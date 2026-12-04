---
title: Reading from Files
tags: [course/ias-1, type/concept, status/done]
aliases: [read mode]
---

**Definition:** Open a file in read mode (`'r'`). The `.read()` method returns the entire content as a single string.

**Syntax / Usage:**

```python
# Assume 'config.txt' contains the line "mode=active"
with open('config.txt', 'r') as f:
  settings = f.read()

print(settings)
```

**Lab application:** [[publication/labs/python-fundamentals|Python Fundamentals (Lab)]] -- read `config.txt` back and printed `mode=active`.
**Related:** [[publication/concepts/writing-to-files|Writing to Files]], [[publication/concepts/file-modes|File Modes ('w' and 'r')]], [[publication/concepts/with-statement|with Statement]]
