---
title: Class
tags: [course/sia-1, type/concept, status/done]
aliases: [classes, Python class]
---

**Definition:** A blueprint that groups data (attributes) and behavior (methods) in one type. Objects are created from it.

**Syntax / Usage:**

```python
# From the lab
class Student:
    def __init__(self, name, math_grade, science_grade, english_grade):
        self.name = name
        self.math_grade = math_grade
        self.science_grade = science_grade
        self.english_grade = english_grade

    def compute_average(self):
        return float((self.math_grade + self.science_grade + self.english_grade) / 3)
```

**Lab application:** [[publication/labs/student-grade-evaluation-python|Student Grade Evaluation System]] -- a `Student` class stores the name and three grades and computes the average used in the report. The same idea in Java: [[publication/labs/encapsulation-constructor-overloading-java|Encapsulation and Constructor Overloading]].
**Related:** [[publication/concepts/encapsulation|Encapsulation]], [[publication/concepts/constructor-overloading|Constructor Overloading]]