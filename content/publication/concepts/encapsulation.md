---
title: Encapsulation
tags: [course/oop, type/concept, status/done]
aliases: [getters and setters, data hiding]
---

**Definition:** Keeping an object's data private and allowing access only through public methods (getters and setters), so the class controls how its data is read and changed.

**Syntax / Usage:**

```java
// From the lab
public class Person {
    private String name;
    private int age;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
```

**Lab application:** [[publication/labs/encapsulation-constructor-overloading-java|Encapsulation and Constructor Overloading]] -- a `Person` class with private attributes and public getters and setters. The `Main` class read and updated the fields only through those methods.
**Parent concept:** [[publication/concepts/class|Class]]
**Related:** [[publication/concepts/constructor-overloading|Constructor Overloading]]