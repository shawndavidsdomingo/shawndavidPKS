---
title: Simple Inventory and Price System
tags:
  - type/project
  - course/own-project
---

**Date:** Nov 2026
**Type:** Own project, built for our small store
**Team:** Solo
**Stack:** Flutter, Dart, Drift (SQLite), Riverpod, GoRouter, fl_chart. Runs on Windows desktop and localhost web.
**GitHub:** [shawndavidsdomingo/simple_Inventory](https://github.com/shawndavidsdomingo/simple_Inventory)

Items and their prices with logs and details. An offline-first inventory, pricing, and stock tracking app for a local vegetable store.

## What I built

All of it:

- Screens: Items, Item Details, Archived supplies, Bulk update, Price History, Dashboard, Settings
- Drift SQLite schema with 5 versions, with append-only price history and stock movement logs
- 3-role secret-code permission system, enforced in both the service layer and the UI
- Bulk transactional updates
- Soft-delete archiving and restoration
- Validated JSON device-sync snapshots, with an automatic backup before every import
- CSV and XLSX import and export engines with zero dependencies

## Challenge solved

Preventing silent data loss and cross-device overwrite conflicts without cloud infrastructure:

- A timestamp-gated JSON snapshot validator blocks older or corrupted imports and saves an automatic rollback before each import.
- CSV imports and bulk updates run as a single transaction.
- A code-entry rate limiter uses salted SHA-256, and its lockouts persist across app restarts.

---

Back to [[portfolio/index|Portfolio]].