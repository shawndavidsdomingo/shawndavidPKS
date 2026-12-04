---
title: Input Validation
tags: [course/sia-1, type/concept, status/done]
aliases: [validation, input checking]
---

**Definition:** Checking what a user types before the program uses it, and asking again or showing an error when it is not acceptable (wrong type, blank, out of range).

**Syntax / Usage:**

```python
# From the lab: keep asking until a number is entered
def get_number(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print(separator)
            print("Error: Invalid input. Please enter numbers only.")
            print(separator)
```

**Lab application:** [[publication/labs/python-calculator-cli|Python Calculator Application (CLI)]] -- validated menu choices and numeric input. [[publication/labs/student-grade-evaluation-python|Student Grade Evaluation System]] -- rejected blank names, non-numeric entries, and grades below 0 or above 100.
**Parent concept:** [[publication/concepts/exception-handling|Exception Handling]]
**Related:** [[publication/concepts/exception-handling|Exception Handling]], [[publication/concepts/input-validation-security|Input Validation (Security)]]