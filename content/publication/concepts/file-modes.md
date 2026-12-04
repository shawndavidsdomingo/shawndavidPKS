---
title: "File Modes ('w' and 'r')"
tags: [course/ias-1, type/concept, status/done]
aliases: [file mode]
---

**Definition:** `'w'` opens a file for writing and overwrites existing content. `'r'` opens a file for reading.

**Syntax / Usage:**

```python
open('config.txt', 'w')   # write (overwrites)
open('config.txt', 'r')   # read
```

**Lab application:** [[publication/labs/python-fundamentals|Python Fundamentals (Lab)]] -- used `'w'` to save `config.txt` and `'r'` to load it.
**Related:** [[publication/concepts/writing-to-files|Writing to Files]], [[publication/concepts/reading-from-files|Reading from Files]]
