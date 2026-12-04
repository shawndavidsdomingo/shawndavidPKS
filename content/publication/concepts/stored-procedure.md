---
title: Stored Procedure
tags: [course/information-management-1, type/concept, status/done]
aliases: [stored procedures, SP, procedure]
---

**Definition:** A named block of SQL saved inside the database and run on demand with `CALL`. It can take parameters and can return result sets.

**Syntax / Usage:**

```sql
-- Calling procedures (from the lab)
CALL SHOWSTATE('CA');
CALL DISPLAYTRANS('TR000039');

-- Creating one in Db2 (from the lab)
--#SET TERMINATOR @
CREATE PROCEDURE PAYMENT_SHORT()
DYNAMIC RESULT SETS 1
BEGIN ATOMIC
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
END @
--#SET TERMINATOR ;
```

**Lab application:** [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]] -- created `SHOWSTATE`, `DISPLAYTRANS`, and `PAYMENT_SHORT` in IBM Db2 on Cloud on the HOPEDB schema. `PAYMENT_SHORT()` returned 124 transaction records with total sales, total payments, and balance differences.
**Related:** [[publication/concepts/user-defined-function|User-Defined Function]], [[publication/concepts/sql-view|SQL View]], [[publication/concepts/cursor|Cursor]], [[publication/concepts/left-join|LEFT JOIN]]