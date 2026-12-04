---
title: Stored procedures, views and a UDF in Db2
description: What I built in Lab Assignment 7 on IBM Db2 on Cloud, and how the pieces fit together.
tags: [course/information-management-1, type/blog, status/done]
---

This post covers [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]] from Information Management 1 (Lab). I worked in IBM Db2 on Cloud on the HOPEDB schema.

## $ the task

The lab asked for stored procedures, views, and a user-defined function. I avoided cross joins in `WHERE` clauses and used column aliases for readable output.

## $ four pieces

1. **`SHOWSTATE`** takes a two-character state code and lists matching customers, using `UPPER` and `LIKE`. `CALL SHOWSTATE('CA');` returned 42 customer records.
2. **`DISPLAYTRANS`** takes a transaction number and joins `SALES`, `SALESDETAIL`, and `PRODUCT` with `LEFT JOIN`. For `TR000039` it returned 4 line items.
3. **`GET_TOTAL_PAYMENT`** is a user-defined function. It sums the payments for a transaction and returns 0.00 when there are none. `VALUES GET_TOTAL_PAYMENT('TR000022');` returned 5410.45.
4. **`PAYMENT_SHORT`** combines everything above.

## $ how PAYMENT_SHORT fits together

The first view, `VW_SALES_WITH_CORRECT_PRICE`, joins each sale line to the price that was in effect on the sales date. A subquery picks the latest `effDate` that is not after `salesDate`. The second view, `VW_TOTAL_SALES_PER_TRANSACTION`, sums quantity times unit price per transaction.

`PAYMENT_SHORT` then joins that second view with the customer table and calls `GET_TOTAL_PAYMENT` to show total sales, total payment, and the difference for every transaction. `CALL PAYMENT_SHORT();` returned 124 transaction records.

## $ takeaways

- A stored procedure is saved in the database and run with `CALL`. See [[publication/concepts/stored-procedure|Stored Procedure]].
- A function returns a value, so it can be reused inside other queries, as `GET_TOTAL_PAYMENT` is inside `PAYMENT_SHORT`.
- Views keep the pricing logic in one place, so the final procedure stays short.

Full code and results: [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]].

---

Back to the [[blog/index|Blog]].