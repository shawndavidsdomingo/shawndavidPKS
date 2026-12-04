---
title: Writing to Files
tags: [course/ias-1, type/concept, status/done]
aliases: [write mode]
---

**Definition:** Open a file in write mode (`'w'`) and use `.write()`. `'w'` creates the file if it does not exist but completely overwrites it if it does.

**Syntax / Usage:**

```python
# Open 'config.txt' in write mode and write a single line.
with open('config.txt', 'w') as f:
  f.write("mode=active")
```

**Lab application:** [[publication/labs/python-fundamentals|Python Fundamentals (Lab)]] -- wrote `mode=active` to `config.txt`.
**Related:** [[publication/concepts/reading-from-files|Reading from Files]], [[publication/concepts/file-modes|File Modes ('w' and 'r')]], [[publication/concepts/with-statement|with Statement]]
