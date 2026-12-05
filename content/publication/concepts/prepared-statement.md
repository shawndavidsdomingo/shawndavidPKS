---
title: Prepared Statement (Parameterized Query)
tags: [course/ias-1, type/concept, status/done]
aliases: [prepared statements, parameterized query]
---

**Definition:** The database compiles the SQL query structure first, then adds user input as separate parameters that are treated as data only, never as executable code. It is the most effective way to prevent SQL injection.

**Syntax / Usage:**

```sql
SELECT * FROM users WHERE username = ? AND status = ?;   -- then bind the user input to each ?
```

**Parent concept:** [[publication/concepts/parameterization|Parameterization]]
**Related:** [[publication/concepts/sql-injection|SQL Injection]]
