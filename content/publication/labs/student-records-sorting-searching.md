---
title: "Student Records System: Sorting and Searching Algorithms"
tags:
  - type/lab
  - course/dsa
  - status/done
---

**Course:** Data Structures and Algorithms (DSA)
**Language:** Java

## $ overview

A Java console application (`Student_Records_System`) that manages parallel arrays of 38 student names and grades. It implements Bubble Sort (`sortStudentsAndGrades`) to order the records alphabetically while keeping index alignment, and compares the step counts of Linear Search (`linearSearch`) and Binary Search (`binarySearch`).

## $ code: binary search

```java
private static int binarySearch(String[] studentNames, double[] studentGrades, String targetName) {
    int stepCount = 0;
    int lowIndex = 0;
    int highIndex = studentNames.length - 1;

    while (lowIndex <= highIndex) {
        stepCount++;
        int middleIndex = (lowIndex + highIndex) / 2;
        int comparisonResult = studentNames[middleIndex].compareToIgnoreCase(targetName);

        if (comparisonResult == 0) {
            System.out.println(studentNames[middleIndex] + " - Grade: " + studentGrades[middleIndex]);
            return stepCount;
        } else if (comparisonResult < 0) {
            lowIndex = middleIndex + 1;
        } else {
            highIndex = middleIndex - 1;
        }
    }
    System.out.println(targetName + " not found.");
    return stepCount;
}
```

## $ results

- Prints the formatted, aligned unsorted class list with each student's grade.
- Sorts a copy of the parallel arrays alphabetically with Bubble Sort, then asks for a student to search (`Surname, First Name Mi.`).
- Runs Linear Search and Binary Search on the sorted list. It shows the student's grade (or a "not found" message) and prints a side-by-side step-count comparison showing Binary Search's O(log n) against Linear Search's O(n).

## $ concepts used

- [[publication/concepts/binary-search|Binary Search]]