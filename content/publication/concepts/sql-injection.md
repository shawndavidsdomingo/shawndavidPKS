---
title: SQL Injection
tags: [course/ias-1, type/concept, status/done]
aliases: [SQLi, CWE-89]
---

**Definition:** CWE-89: improper neutralization of special elements used in an SQL command. It happens when an application builds an SQL query from untrusted data, such as user input, without cleaning it, so attackers can inject their own SQL code into the query. Impact: data breach, data loss or corruption, loss of accountability, denial of service, and in some cases full compromise of the database or web server.

**Syntax / Usage:**

```sql
-- vulnerable: user input is concatenated into the query
query = "SELECT * FROM products WHERE name = '" + userInputName + "';"

-- intended login query
SELECT * FROM users WHERE username = 'USER_INPUT' AND password = 'PASSWORD_INPUT';

-- username entered as: ' OR '1'='1   ('1'='1' is always true)
SELECT * FROM users WHERE username = '' OR '1'='1' AND password = 'PASSWORD_INPUT';
```

**Parent concept:** [[publication/concepts/injection|Injection]]
**Related:** [[publication/concepts/sql|SQL]], [[publication/concepts/prepared-statement|Prepared Statement (Parameterized Query)]], [[publication/concepts/sql-escaping|Escaping User-Supplied Input (SQL)]], [[publication/concepts/input-validation-security|Input Validation (Security)]], [[publication/concepts/principle-of-least-privilege|Principle of Least Privilege]], [[publication/concepts/stored-procedure|Stored Procedure]]
