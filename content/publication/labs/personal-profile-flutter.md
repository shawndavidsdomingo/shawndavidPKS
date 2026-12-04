---
title: Personal Profile Mobile Application (Flutter)
tags:
  - type/lab
  - course/applications-development-emerging-tech
  - status/done
---

**Course:** Applications Development & Emerging Tech
**Framework:** Flutter (Material 3)

## $ overview

A Material 3 personal profile screen with a circular network avatar, a header bio, and reusable section cards (`_buildSectionCard`). The cards organize education, software projects, hobby chips, and contact details in a scrollable layout.

## $ code

```dart
class ProfileApp extends StatelessWidget {
  const ProfileApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(useMaterial3: true, colorSchemeSeed: Colors.indigo),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('My Profile'),
          backgroundColor: Colors.indigo,
          foregroundColor: Colors.white,
          centerTitle: true,
        ),
        body: const ProfilePage(),
      ),
    );
  }
}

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

## $ results

- Shows a responsive, scrollable "My Profile" screen with an Indigo Material 3 theme.
- Shows a bordered circular profile avatar loaded with `NetworkImage`, next to the student's name, academic year, and specialization summary.
- Groups the content into rounded `Card` widgets with `ListTile` items and `Wrap` chip tags under Education, Projects & Research, Hobbies & Interests, and Contact Details.

## $ concepts used

- [[publication/concepts/flutter-widget|Flutter Widget]]