---
title: LEFT JOIN
tags: [course/information-management-1, type/concept, status/done]
aliases: [LEFT OUTER JOIN, left outer join]
---

**Definition:** A join that keeps every row from the left table and adds matching rows from the right table. Where there is no match, the right-side columns are NULL.

**Syntax / Usage:**

```sql
-- From the lab
FROM sales s
LEFT JOIN VW_TOTAL_SALES_PER_TRANSACTION v ON s.transNo = v.transNo
LEFT JOIN customer c ON s.custNo = c.custNo
```

**Lab application:** [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]] -- `DISPLAYTRANS` joins `SALES`, `SALESDETAIL`, and `PRODUCT` with `LEFT JOIN`. `PAYMENT_SHORT` and the views use the same join, with explicit `ON` conditions and no cross joins in `WHERE`.
**Parent concept:** [[publication/concepts/stored-procedure|Stored Procedure]]
**Related:** [[publication/concepts/sql-view|SQL View]], [[publication/concepts/stored-procedure|Stored Procedure]]