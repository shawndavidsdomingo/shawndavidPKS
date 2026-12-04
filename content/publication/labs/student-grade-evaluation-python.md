---
title: Object-Oriented Student Grade Evaluation System (CLI)
tags:
  - type/lab
  - course/sia-1
  - status/done
---

**Course:** System Integration and Architecture 1 (SIA 1)
**Language:** Python

## $ overview

An object-oriented Python command-line application. A `Student` class computes semester averages across Mathematics, Science, and English, finds the equivalent grade point and description from the NEU Student Manual grading system, and validates every input (non-empty names, numeric grades within 0 to 100).

## $ code

```python
class Student:
    def __init__(self, name, math_grade, science_grade, english_grade):
        self.name = name
        self.math_grade = math_grade
        self.science_grade = science_grade
        self.english_grade = english_grade

    def compute_average(self):
        return float((self.math_grade + self.science_grade + self.english_grade) / 3)

    def display_info(self):
        average = self.compute_average()
        grade_point, description = get_evaluation(average)

        print("")
        print("─" * 53)
        print("SEMESTER GRADE")
        print(f"  Student Name ......................... {self.name}")
        print()
        print("SUBJECT GRADES:")
        print(f"    • Mathematics ...................... {self.math_grade:.2f}")
        print(f"    • Science .......................... {self.science_grade:.2f}")
        print(f"    • English .......................... {self.english_grade:.2f}")
        print()
        print("FINAL EVALUATION:")
        print(f"    • Average .......................... {average:.2f}")
        print(f"    • Equivalent Grade Point ........... {grade_point:.2f}")
        print(f"    • Description ...................... {description}")
        print("─" * 53)
```

## $ results

- Prompts for a student's name and the Math, Science, and English grades. It rejects blank names, non-numeric entries, and grades below 0 or above 100.
- Shows a formatted "SEMESTER GRADE" report with each subject grade, the average, the NEU equivalent grade point (1.00 to 5.00), and a description (for example Excellent, Superior, Passed, Failed).
- Loops through a (Y/N) prompt so several students can be evaluated in a row, and exits with "Done. Thank you!".

## $ concepts used

- [[publication/concepts/class|Class]]
- [[publication/concepts/input-validation|Input Validation]]