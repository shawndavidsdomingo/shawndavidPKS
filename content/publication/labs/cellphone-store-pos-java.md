---
title: Cellphone Store POS and Installment Calculator (Java)
tags:
  - type/lab
  - course/fundamentals-of-programming
  - status/done
---

**Course:** Fundamentals of Programming
**Language:** Java

## $ overview

A Java console point-of-sale application (`Cellphone`). It takes three product names and prices, sets the payment terms (cash discount and 3-, 6-, and 12-month installment interest rates) with `try-catch` input validation, handles the item and payment mode choices with `switch` statements, and prints a formatted purchase receipt.

## $ code: payment modes

```java
switch (mop) {
    case 1:
        paymentModeText = "Cash";
        discount = price * (discountRate / 100.0);
        total = price - discount;
        break;

    case 2:
        paymentModeText = "3 Months Installment";
        interest = price * (installment3 / 100.0);
        total = price + interest;
        amortization = total / 3;
        break;

    case 3:
        paymentModeText = "6 Months Installment";
        interest = price * (installment6 / 100.0);
        total = price + interest;
        amortization = total / 6;
        break;

    case 4:
        paymentModeText = "12 Months Installment";
        interest = price * (installment12 / 100.0);
        total = price + interest;
        amortization = total / 12;
        break;

    default:
        System.out.println("Invalid option selected.");
        input.close();
        return;
}
```

## $ results

- Asks for three cellphone products and their prices, plus the discount and installment interest rates. Invalid non-numeric entries are caught (`NumberFormatException`).
- Shows an interactive product menu (`I/i`, `S/s`, `X/x`) and a payment mode menu (`1` to `4`) to compute the final price.
- Prints a "CUSTOMERS PURCHASE" receipt with the chosen item, payment mode, base price, cash discount or installment interest, total payable, and the monthly amortization (installment plans only), rounded to two decimal places.

## $ concepts used

- [[publication/concepts/switch-statement|Switch Statement]]