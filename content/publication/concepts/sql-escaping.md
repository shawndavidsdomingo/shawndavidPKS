---
title: Escaping User-Supplied Input (SQL)
tags: [course/ias-1, type/concept, status/done]
---

**Definition:** Adding backslashes or other characters before special SQL characters (for example, ' becomes \'). It is a fallback when prepared statements are not feasible, but it is complex, error-prone, often specific to the database type, and generally less secure than prepared statements. Use with extreme caution.

**Related:** [[publication/concepts/sql-injection|SQL Injection]], [[publication/concepts/prepared-statement|Prepared Statement (Parameterized Query)]], [[publication/concepts/output-encoding-and-escaping|Output Encoding and Escaping]]
