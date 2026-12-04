---
title: Library Management System (NEULib)
tags:
  - type/project
  - course/information-management-2
---

**Date:** Mar 2026
**Team:** Solo
**Course:** Information Management 2
**Stack:** Next.js 15, Firebase Auth and Firestore, TypeScript, Tailwind CSS
**GitHub:** [shawndavidsdomingo/NEULib](https://github.com/shawndavidsdomingo/NEULib)

A real-time, serverless library visitor management system.

## What I built

All of it:

- Self-service kiosk with an RFID simulation and Google sign-in limited to @neu.edu.ph accounts
- Automatic registration
- Real-time admin dashboard
- Role-based access control
- Immutable audit logs
- PDF and CSV reports with multiple templates
- Gemini-powered AI visit insights, with a client-side statistical fallback

## Challenge solved

- **Silent batch-update failure.** When a Student ID changed, the update cascade failed without an error. The Firestore security rule on `/blocked_attempts` (`allow update: if false`) rejected the atomic batch. I fixed it and matched the mismatched document keys by querying both the numeric `studentId` field and the email-keyed document IDs.
- **Missed tap-outs.** I used deterministic log IDs and a midnight session cut-off so visits without a tap-out are closed cleanly.

---

Back to [[portfolio/index|Portfolio]].