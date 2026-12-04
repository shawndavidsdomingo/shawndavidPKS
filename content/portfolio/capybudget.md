---
title: CapyBudget
tags:
  - type/project
  - course/applications-development-emerging-tech
---

**Date:** Nov 2026
**Team:** Group of 2
**Course:** Applications Development & Emerging Tech
**Stack:** Flutter 3.50, Dart 3.14, SQLite (sqflite), Provider. Runs on Windows desktop and Android.

Budget tracking.

## What I built

- Co-designed the UI/UX, mascot, and icons in Figma
- Led the Logic and Data layer:
  - SQLite repositories for expenses, categories, and multi-budget management
  - Provider state management
  - Centavo-based currency handling
  - Budget period and threshold calculators
  - Custom chart calculations
  - Input validators
  - Unit and widget test suites

## Challenge solved

- **Rounding errors in budget tracking.** I removed floating-point inaccuracies by storing every money value as integer centavos.
- **Monthly billing cycles.** I handled edge cases such as a 31st start date in a shorter month by clamping it to the last day.
- **Cross-platform storage.** SQLite persistence works on both the Android and Windows desktop builds.

---

Back to [[portfolio/index|Portfolio]].