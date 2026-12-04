---
title: Flutter Widget
tags: [course/applications-development-emerging-tech, type/concept, status/done]
aliases: [widget, widgets]
---

**Definition:** The basic building block of a Flutter interface. Every screen is a tree of widgets, and a reusable piece of the screen can be written as a function or class that returns a widget.

**Syntax / Usage:**

```dart
// From the lab: Material 3 theme
theme: ThemeData(useMaterial3: true, colorSchemeSeed: Colors.indigo),

// From the lab: a reusable section card
Widget _buildSectionCard({
  required String title,
  required IconData icon,
  required List<Widget> children,
}) {
  return Card(
    elevation: 2.0,
    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    child: Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: Colors.indigo),
              const SizedBox(width: 8),
              Text(
                title,
                style: const TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          ...children,
        ],
      ),
    ),
  );
}
```

**Lab application:** [[publication/labs/personal-profile-flutter|Personal Profile Mobile Application (Flutter)]] -- `_buildSectionCard` was reused for the Education, Projects & Research, Hobbies & Interests, and Contact Details sections of the profile screen.