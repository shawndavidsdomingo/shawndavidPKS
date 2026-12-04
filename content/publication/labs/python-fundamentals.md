---
title: Python Fundamentals (Lab)
tags:
  - type/lab
  - course/ias-1
  - status/done
---

**Course:** Information Assurance and Security 1 (Lab), ITL312-18
**Language:** Python

## $ overview

A Python fundamentals lab in three parts: core concepts (`print()` and variables), data structures and control flow (lists, `for` loops, `if/else`), and functions with file input and output. Python uses indentation, not braces, to define blocks.

## $ code: part 1, core concepts

```python
# The print() function displays whatever is inside the parentheses.
print("System status: OK")

# Assign the number 25 to a variable named 'user_age'.
user_age = 25
print(user_age)
```

## $ code: part 2, data structures and control flow

```python
# A list of file names.
file_names = ["report.docx", "data.csv", "image.jpg"]

# Access the item at index 1
print(file_names[1])

# This loop will print a message for each item in the 'tasks' list.
tasks = ["backup", "scan", "report"]
for task in tasks:
  print(f"Running task: {task}")

# Check if a number is positive.
temperature = -5

if temperature > 0:
  print("Status: Normal")
else:
  print("Status: CRITICAL")
```

## $ code: part 3, functions and file I/O

```python
# Define a function that calculates a final price.
def calculate_price(cost, tax_rate):
  total = cost + (cost * tax_rate)
  return total

# Call the function with cost=100 and tax_rate=0.10
final_price = calculate_price(100, 0.10)
print(final_price)

# Open 'config.txt' in write mode and write a single line.
with open('config.txt', 'w') as f:
  f.write("mode=active")

# Assume 'config.txt' contains the line "mode=active"
with open('config.txt', 'r') as f:
  settings = f.read()

print(settings)
```

## $ results

- `file_names[1]` prints `data.csv`: index 0 is `report.docx`, index 1 is `data.csv`, index 2 is `image.jpg`.
- With `temperature = -5` the condition is false, so the `else` block runs and prints `Status: CRITICAL`.
- `calculate_price(100, 0.10)` returns `110.0` (100 + 100 x 0.10).
- Write mode (`'w'`) creates `config.txt` or completely overwrites it. Reading it back prints `mode=active`.

## $ concepts used

- [[publication/concepts/print-function|print() Function]]
- [[publication/concepts/variable|Variable]]
- [[publication/concepts/string|String]]
- [[publication/concepts/list|List]]
- [[publication/concepts/list-index|Index (List)]]
- [[publication/concepts/for-loop|for Loop]]
- [[publication/concepts/condition|Condition]]
- [[publication/concepts/if-else-statement|if/else Statement]]
- [[publication/concepts/function|Function]]
- [[publication/concepts/parameter-and-argument|Parameter and Argument]]
- [[publication/concepts/writing-to-files|Writing to Files]]
- [[publication/concepts/reading-from-files|Reading from Files]]
- [[publication/concepts/file-modes|File Modes ('w' and 'r')]]
- [[publication/concepts/with-statement|with Statement]]
