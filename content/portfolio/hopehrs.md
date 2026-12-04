---
title: Human Resource Management System (HopeHRS)
tags:
  - type/project
  - course/information-management-2
---

**Date:** May 2026
**Team:** Group of 5
**Role:** Project lead
**Course:** Information Management 2
**Stack:** React 19, Vite, Tailwind CSS, Supabase (PostgreSQL and Auth), Vitest
**GitHub:** [shawndavidsdomingo/HopeHRS](https://github.com/shawndavidsdomingo/HopeHRS)

HRMS for Hope, a fictional company (course requirement: build an HRMS).

## What I built

- Led the 5-person team: designed the system workflow, managed Git branching and pull request reviews (dev to main), and handled the Vercel deployment
- Core HR modules: employees, job history, jobs, and departments
- Google OAuth session guarding
- Role-based access control in two layers: the UI and PostgreSQL Row-Level Security
- Soft-delete and recovery cascades

## Challenge solved

- **Infinite recursion in Row-Level Security.** The policies on the `hr_user` table called themselves. I fixed it with `SECURITY DEFINER` helper functions and a self-read `SELECT` clause for login verification.
- **Auth UID deadlocks.** I fixed Auth UID synchronization deadlocks in the trigger that auto-provisions new users.
- **Last editor of a record.** Showing who last edited a record.

---

Back to [[portfolio/index|Portfolio]].