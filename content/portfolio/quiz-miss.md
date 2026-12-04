---
title: "Quiz-Miss: Online Quiz App"
tags:
  - type/project
  - course/mobile-app-dev
---

**Date:** May 2026
**Team:** Group of 5
**Role:** Project lead
**Course:** Mobile App Dev
**Stack:** React Native with Expo, React Navigation, Supabase (Auth and PostgreSQL), The Trivia API v2

An online quiz app game with API: a mobile trivia app.

## What I built

- Supabase authentication with an 8-digit OTP password reset flow and a custom numeric keypad
- Dynamic quiz sessions powered by The Trivia API v2: 10 categories, 3 difficulty levels, optional countdown timers, and pause and resume controls
- Persistent score and answer review history
- Profile nickname cooldown enforcement
- A filterable global leaderboard

## Challenge solved

- **Leaderboard access rules.** I configured Row Level Security (RLS) policies on Supabase so authenticated users can read the global leaderboard scores, while inserts and updates are limited strictly to their own records.
- **Running inside Expo Snack.** I built an in-memory session store with graceful API retry handling, so the app runs cleanly in Expo Snack without native AsyncStorage dependencies.

---

Back to [[portfolio/index|Portfolio]].