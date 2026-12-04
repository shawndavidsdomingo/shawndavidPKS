---
title: Exception handling and input validation in a Python CLI calculator
description: How the menu-driven calculator from my SIA 1 lab handles bad input and division by zero.
tags: [course/sia-1, type/blog, status/done]
---

This post covers [[publication/labs/python-calculator-cli|Python Calculator Application (CLI)]] from System Integration and Architecture 1 (SIA 1). It is a menu-driven command-line calculator for addition, subtraction, multiplication, and division.

## $ the task

The calculator had to keep running when the user typed something wrong. I used helper functions, input validation, and exception handling so a bad entry shows a message instead of crashing the program.

## $ bad input

`get_number` keeps asking until the user enters a number. A non-numeric entry raises `ValueError`, which the function catches before asking again.

```python
def get_number(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print(separator)
            print("Error: Invalid input. Please enter numbers only.")
            print(separator)
```

The menu choices are validated the same way, so only the listed options are accepted.

## $ division by zero

Division has its own `try` block. Dividing by zero raises `ZeroDivisionError`, and the program prints a message instead. The `else` block prints the result, and `finally` prints the separator either way.

```python
try:
    result = num1 / num2
except ZeroDivisionError:
    print("UNDEFINED: Cannot divide by zero!")
else:
    print(f"Result: {result}")
finally:
    print(separator)
```

After each calculation the program asks whether to continue ([Y/N]) or exit.

## $ takeaways

- Exception handling catches errors while the program runs, so it can respond instead of crashing. See [[publication/concepts/exception-handling|Exception Handling]].
- Input validation checks what the user typed before the program uses it. See [[publication/concepts/input-validation|Input Validation]].
- `else` and `finally` keep the success path and the cleanup separate from the error path.

Full code and results: [[publication/labs/python-calculator-cli|Python Calculator Application (CLI)]].

---

Back to the [[blog/index|Blog]].
