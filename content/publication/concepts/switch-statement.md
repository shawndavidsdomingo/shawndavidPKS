---
title: Switch Statement
tags: [course/fundamentals-of-programming, type/concept, status/done]
aliases: [switch, switch case]
---

**Definition:** A control statement that picks one block of code to run by comparing a value against a list of `case` labels. `break` ends a case, and `default` runs when no case matches.

**Syntax / Usage:**

```java
// From the lab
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

    default:
        System.out.println("Invalid option selected.");
        input.close();
        return;
}
```

**Lab application:** [[publication/labs/cellphone-store-pos-java|Cellphone Store POS and Installment Calculator]] -- one `switch` handled the four payment modes (cash, 3, 6, and 12 months installment). Cases 3 and 4 follow the same pattern as case 2.