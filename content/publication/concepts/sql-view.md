---
title: SQL View
tags: [course/information-management-1, type/concept, status/done]
aliases: [view, views]
---

**Definition:** A saved query that behaves like a virtual table. It stores the query, not the data, so complex logic is written once and reused.

**Syntax / Usage:**

```sql
-- From the lab: price in effect on the sales date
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

-- From the lab: a view built on another view
CREATE VIEW VW_TOTAL_SALES_PER_TRANSACTION AS
SELECT
    transNo,
    SUM(v.quantity * v.unitPrice) AS total_sales
FROM VW_SALES_WITH_CORRECT_PRICE v
GROUP BY transNo;
```

**Lab application:** [[publication/labs/lab-7-stored-procedures-udf|Lab Assignment 7]] -- two views feed `PAYMENT_SHORT`, so the pricing logic is written once.
**Parent concept:** [[publication/concepts/stored-procedure|Stored Procedure]]
**Related:** [[publication/concepts/stored-procedure|Stored Procedure]], [[publication/concepts/left-join|LEFT JOIN]], [[publication/concepts/user-defined-function|User-Defined Function]]