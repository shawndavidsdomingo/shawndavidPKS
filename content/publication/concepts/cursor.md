---
title: Cursor
tags: [course/information-management-1, type/concept, status/done]
aliases: [SQL cursor]
---

**Definition:** A database object that points to the result of a query. In Db2, a cursor declared `WITH RETURN` inside a procedure sends its result set back to the caller.

**Syntax / Usage:**

```sql
-- From the lab
DECLARE payment_cursor CURSOR WITH RETURN FOR
    SELECT
        s.transNo AS "Transaction Number",
        c.custName AS "Customer Name",
        v.total_sales AS "Total Sales",
        GET_TOTAL_PAYMENT(s.transNo) AS "Total Payment",
        v.total_sales - GET_TOTAL_PAYMENT(s.transNo) AS "Difference"
    FROM sales s
    LEFT JOIN VW_TOTAL_SALES_PER_TRANSACTION v ON s.transNo = v.transNo
    LEFT JOIN customer c ON s.custNo = c.custNo
    ORDER BY s.transNo;

OPEN payment_cursor;
```

**Lab application:** [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]] -- `PAYMENT_SHORT` (declared with `DYNAMIC RESULT SETS 1`) opens `payment_cursor` and returns 124 transaction records.
**Parent concept:** [[publication/concepts/stored-procedure|Stored Procedure]]
**Related:** [[publication/concepts/stored-procedure|Stored Procedure]]