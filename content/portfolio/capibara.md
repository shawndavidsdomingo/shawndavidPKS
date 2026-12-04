---
title: "cAPIbara: Your Handy Capybara"
tags:
  - type/project
  - course/sia2
---

**Date:** Nov 2026
**Team:** Group of 2
**Role:** Data and Services lead (Member A)
**Course:** SIA2
**Stack:** Python 3.10+, PySide6, SQLite, Requests, OpenPyXL, Pytest, PyInstaller
**GitHub:** [shawndavidsdomingo/cAPIbara-Your-Handy-Capybara-](https://github.com/shawndavidsdomingo/cAPIbara-Your-Handy-Capybara-)

URL shortener, email and SMS, and fake data generator tool.

## What I built

- SQLite schema and a parameterized query layer
- Salted password hashing
- Unit test suite with pytest
- Service integrations:
  - Brevo: transactional email and OTP flows
  - TextBee: SMS
  - Ulvis and is.gd: URL shortening with local click tracking
  - FakerAPI: batch mock data generation with Excel, CSV and JSON export
- SQL-driven dashboard analytics

## Challenge solved

- **Fallback and demo modes.** The desktop executable works without external API keys. Without keys, URL shortening switches to is.gd and OTPs are shown on screen.
- **Forgot-password flow.** It prevents account enumeration.
- **GUI thread.** Database operations are kept separate from the GUI thread.

---

Back to [[portfolio/index|Portfolio]].