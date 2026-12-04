---
title: Exception Handling
tags: [course/sia-1, type/concept, status/done]
aliases: [try-except, error handling]
---

**Definition:** A way to catch errors that happen while a program runs, so the program can respond (print a message, ask again) instead of crashing. In Python it uses `try`, `except`, `else`, and `finally`.

**Syntax / Usage:**

```python
# Invalid input: keep asking until a number is entered (from the lab)
def get_number(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print(separator)
            print("Error: Invalid input. Please enter numbers only.")
            print(separator)

# Division by zero (from the lab)
try:
    result = num1 / num2
except ZeroDivisionError:
    print("UNDEFINED: Cannot divide by zero!")
else:
    print(f"Result: {result}")
finally:
    print(separator)
```

**Lab application:** [[publication/labs/python-calculator-cli|Python Calculator Application (CLI)]] -- caught `ValueError` for non-numeric input and `ZeroDivisionError` for division by zero in a menu-driven calculator.
**Related:** [[publication/concepts/input-validation|Input Validation]]