---
title: User-Defined Function
tags: [course/information-management-1, type/concept, status/done]
aliases: [UDF, user-defined function]
---

**Definition:** A function you write yourself in the database. It takes parameters and returns a value, so it can be used inside queries and procedures.

**Syntax / Usage:**

```sql
-- Calling the function directly (from the lab)
VALUES GET_TOTAL_PAYMENT('TR000022');

-- Using it inside a query (from the lab)
GET_TOTAL_PAYMENT(s.transNo) AS "Total Payment",
v.total_sales - GET_TOTAL_PAYMENT(s.transNo) AS "Difference"
```

**Lab application:** [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]] -- `GET_TOTAL_PAYMENT` sums `amount` from the `PAYMENT` table for a transaction number and returns 0.00 if the sum is NULL. `GET_TOTAL_PAYMENT('TR000022')` returned 5410.45.
**Parent concept:** [[publication/concepts/stored-procedure|Stored Procedure]]
**Related:** [[publication/concepts/stored-procedure|Stored Procedure]], [[publication/concepts/sql-view|SQL View]]