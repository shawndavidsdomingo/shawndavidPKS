---
title: Binary Search
tags: [course/dsa, type/concept, status/done]
aliases: [binary-search, half-interval search]
---

**Definition:** A search algorithm for a sorted list. It compares the target with the middle element and discards the half that cannot contain it, repeating until the target is found or no elements remain. It runs in O(log n), compared with O(n) for Linear Search.

**Syntax / Usage:**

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

**Lab application:** [[publication/labs/student-records-sorting-searching|Student Records System: Sorting and Searching Algorithms]] -- searched the alphabetically sorted records (sorted with Bubble Sort) and compared the step count against Linear Search.