---
title: Function
tags: [course/ias-1, type/concept, status/done]
aliases: [functions]
---

**Definition:** A named, reusable block of code created with `def`. It performs a specific task when it is called, which organizes code and avoids repetition. `return` sends a result back to whoever called the function.

**Syntax / Usage:**

```python
# Define a function that calculates a final price.
def calculate_price(cost, tax_rate):
  total = cost + (cost * tax_rate)
  return total

# Call the function with cost=100 and tax_rate=0.10
final_price = calculate_price(100, 0.10)
print(final_price)
```

**Lab application:** [[publication/labs/python-fundamentals|Python Fundamentals (Lab)]] -- wrote `calculate_price` and called it with 100 and 0.10; the result was `110.0`.
**Related:** [[publication/concepts/user-defined-function|User-Defined Function]], [[publication/concepts/parameter-and-argument|Parameter and Argument]]
