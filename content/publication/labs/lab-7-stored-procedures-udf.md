---
title: "Lab Assignment 7: Stored Procedures and UDF"
tags:
  - type/lab
  - course/information-management-1
  - status/done
---

**Course:** Information Management 1 (Lab)
**Platform:** IBM Db2 on Cloud
**Database:** HOPEDB (based on its schema/ERD)

## $ overview

Created and executed SQL stored procedures, views, and a user-defined function (UDF) in IBM Db2 on Cloud, based on the HOPEDB schema/ERD. Cross joins in `WHERE` clauses were avoided, and column aliases were used.

## $ tasks

1. **SHOWSTATE** (stored procedure): filters the `CUSTOMER` table using `UPPER` and `LIKE` to list customers matching a two-character state code parameter.
2. **DISPLAYTRANS** (stored procedure): joins `SALES`, `SALESDETAIL`, and `PRODUCT` with `LEFT JOIN` to return transaction number, sales date, product code, description, unit, and quantity for a given transaction number.
3. **GET_TOTAL_PAYMENT** (user-defined function): sums `amount` from the `PAYMENT` table for a given transaction number and returns 0.00 if the sum is NULL.
4. **PAYMENT_SHORT** (stored procedure and views): two views plus `GET_TOTAL_PAYMENT()` display transaction numbers, customer names, total sales, total payments, and the balance difference.

## $ calls

```sql
CALL SHOWSTATE('CA');
CALL DISPLAYTRANS('TR000039');
VALUES GET_TOTAL_PAYMENT('TR000022');
CALL PAYMENT_SHORT();
```

## $ code: views and PAYMENT_SHORT

```sql
CREATE VIEW VW_SALES_WITH_CORRECT_PRICE AS
SELECT
    s.transNo,
    s.salesDate,
    sd.prodCode,
    sd.quantity,
    ph.unitPrice
FROM sales s
LEFT JOIN salesDetail sd ON s.transNo = sd.transNo
LEFT JOIN priceHist ph ON sd.prodCode = ph.prodCode
    AND ph.effDate = (
        SELECT MAX(effDate)
        FROM priceHist ph2
        WHERE ph2.prodCode = sd.prodCode
        AND ph2.effDate <= s.salesDate
    );

CREATE VIEW VW_TOTAL_SALES_PER_TRANSACTION AS
SELECT
    transNo,
    SUM(v.quantity * v.unitPrice) AS total_sales
FROM VW_SALES_WITH_CORRECT_PRICE v
GROUP BY transNo;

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

CALL PAYMENT_SHORT();
```

## $ results

- `SHOWSTATE('CA')` returned 42 matching customer records in California.
- `DISPLAYTRANS('TR000039')` returned 4 product line items (NB0004, NH0002, PF0001, PF0006) dated 2010-09-23.
- `GET_TOTAL_PAYMENT('TR000022')` returned 5410.45.
- `PAYMENT_SHORT()` returned 124 transaction records showing each customer's total sales, total payments, and remaining balance difference (for example, TR000001 with a 0.0000 difference and TR000004 with a 1999.6400 difference).

## $ concepts used

- [[publication/concepts/stored-procedure|Stored Procedure]]
- [[publication/concepts/user-defined-function|User-Defined Function]]
- [[publication/concepts/sql-view|SQL View]]
- [[publication/concepts/left-join|LEFT JOIN]]
- [[publication/concepts/cursor|Cursor]]

---

Written up as a post: [[blog/stored-procedures-views-udf-db2|Stored procedures, views and a UDF in Db2]].