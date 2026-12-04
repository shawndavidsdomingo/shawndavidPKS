---
title: for Loop
tags: [course/ias-1, type/concept, status/done]
aliases: [loop]
---

**Definition:** Repeats a block of code once for each item in a sequence, such as a list. The indented code is the loop body, and the loop variable takes each item in turn.

**Syntax / Usage:**

```python
# This loop will print a message for each item in the 'tasks' list.
tasks = ["backup", "scan", "report"]
for task in tasks:
  print(f"Running task: {task}")
```

**Lab application:** [[publication/labs/python-fundamentals|Python Fundamentals (Lab)]] -- looped over the `tasks` list and printed a message for each one.
**Related:** [[publication/concepts/list|List]], [[publication/concepts/string|String]]
