---
title: Encapsulation and Constructor Overloading (Java)
tags:
  - type/lab
  - course/oop
  - status/done
---

**Course:** Object-Oriented Programming (OOP)
**Language:** Java
**Package:** `Encapsulation1`

## $ overview

A `Person` class that shows encapsulation through private attributes, public getters and setters, overloaded constructors, and behavior methods. Several `Person` objects are created and tested in the `Main` driver class.

## $ code

```java
package Encapsulation1;
public class Person {
    private String name;
    private int age;
    private String favArtist;
    private String favSong;
    private String interest;

    public Person() {
        name = "Juan";
        age = 18;
        favArtist = "none";
        favSong = "Happy Birthday";
        interest = "dancing";
    }

    public Person(String name, int age, String favArtist, String favSong, String interest) {
        this.name = name;
        this.age = age;
        this.favArtist = favArtist;
        this.favSong = favSong;
        this.interest = interest;
    }

    // getters & setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    // ... (age, favArtist, favSong, interest)

    public void introduce() {
        System.out.println("Hi there! I am " + name + ". I am currently " + age + " years old.");
    }
    public void shareArtist() {
        System.out.println("My favourite song artist is " + favArtist + ".");
    }
    public void shareMusic() {
        System.out.println("My favourite song from " + favArtist + " is '" + favSong + "'.");
    }
    public void express() {
        System.out.println("My interests are " + interest + ".");
    }
    public void sing() {
        System.out.println("I, " + name + " cant sing well.");
    }
}
```

## $ results

- Creates a default `Person` ("Juan", 18) and prints its starting values through the getter methods, next to the behavior outputs.
- Creates four more `Person` objects, changes their private fields through setter methods, and prints each one's introduction, favorite artist, song, and interests, separated by horizontal dividers.

## $ concepts used

- [[publication/concepts/encapsulation|Encapsulation]]
- [[publication/concepts/constructor-overloading|Constructor Overloading]]
- [[publication/concepts/class|Class]]