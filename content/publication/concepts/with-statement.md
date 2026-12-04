---
title: with Statement
tags: [course/ias-1, type/concept, status/done]
---

**Definition:** Opens a file and closes it automatically when the block ends.

**Syntax / Usage:**

```python
with open('config.txt', 'r') as f:
  settings = f.read()
```

**Lab application:** [[publication/labs/python-fundamentals|Python Fundamentals (Lab)]] -- used `with open(...)` for both writing and reading, so the file closed automatically.
**Related:** [[publication/concepts/writing-to-files|Writing to Files]], [[publication/concepts/reading-from-files|Reading from Files]]
