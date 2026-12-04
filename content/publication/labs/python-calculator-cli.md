---
title: Python Calculator Application (CLI)
tags:
  - type/lab
  - course/sia-1
  - status/done
---

**Course:** System Integration and Architecture 1 (SIA 1)
**Language:** Python

## $ overview

A menu-driven command-line calculator supporting addition, subtraction, multiplication, and division. It uses modular helper functions, input validation, and exception handling for non-numeric input and division by zero.

## $ code

```python
def get_number(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print(separator)
            print("Error: Invalid input. Please enter numbers only.")
            print(separator)

# Division handling inside calculator():
        elif choice == "d":
            print("\nDIVISION")
            num1, num2 = get_values()
            try:
                print(separator)
                print(f"{num1} ÷ {num2}")
                result = num1 / num2
            except ZeroDivisionError:
                print("UNDEFINED: Cannot divide by zero!")
            else:
                print(f"Result: {result}")
            finally:
                print(separator)
```

## $ results

- Shows an interactive console menu ("CALCULATOR APP ni Shawn") with A (Add), B (Subtract), C (Multiply), D (Divide), and E (Exit).
- Validates menu choices, numeric inputs (catching `ValueError`), and division by zero (catching `ZeroDivisionError` with the message "UNDEFINED: Cannot divide by zero!").
- Shows the formatted expression and result, then asks whether to continue ([Y/N]) or exit with a "Thank You" message.

## $ concepts used

- [[publication/concepts/exception-handling|Exception Handling]]
- [[publication/concepts/input-validation|Input Validation]]

---

Written up as a post: [[blog/python-calculator-exception-handling|Exception handling and input validation in a Python CLI calculator]].
