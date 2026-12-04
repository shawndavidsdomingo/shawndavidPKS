---
title: Constructor Overloading
tags: [course/oop, type/concept, status/done]
aliases: [overloaded constructors]
---

**Definition:** Defining more than one constructor in the same class, each with a different parameter list, so objects can be created in different ways.

**Syntax / Usage:**

```java
// From the lab: no-argument constructor with default values
public Person() {
    name = "Juan";
    age = 18;
    favArtist = "none";
    favSong = "Happy Birthday";
    interest = "dancing";
}

// From the lab: constructor that takes every value
public Person(String name, int age, String favArtist, String favSong, String interest) {
    this.name = name;
    this.age = age;
    this.favArtist = favArtist;
    this.favSong = favSong;
    this.interest = interest;
}
```

**Lab application:** [[publication/labs/encapsulation-constructor-overloading-java|Encapsulation and Constructor Overloading]] -- the default constructor created `Person("Juan", 18)`. Other `Person` objects were then created and updated through setters.
**Parent concept:** [[publication/concepts/class|Class]]
**Related:** [[publication/concepts/encapsulation|Encapsulation]]