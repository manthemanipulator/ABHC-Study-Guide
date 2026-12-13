# ABHC (E-7) Exam Study Guide — January 2027 Cycle

A clean, zero-backend, shareable **GitHub Pages** study guide built specifically for **E-7 (ABHC) candidates** preparing for the **January 2027** advancement exam.

> **Unofficial Study Aid:** Always verify technical specifications, tolerances, and procedures against official, current U.S. Navy publications.

## Features

- **Dashboard** — Exam countdown, 175-question topic blueprint, mastery progress bars, and live alert for pending/missing bibliography manuals.
- **Practice Quiz (175 E-7 Questions — Full Mock Exam Bank)** — Chief-level supervisory judgment and technical fundamentals matched 1:1 to the real 175-question exam blueprint across all 7 topics, with manual citations, rationales, and **Weighted to My Profile** mode.
- **Active Recall Flashcards (35 Cards)** — Flip cards with keyboard shortcuts (`Space`, `←`/`→`, `K`, `R`) and review filtering.
- **Quick-Reference Cheat Sheets** — High-yield study bullets for all 7 topics plus a color-coded Flight Deck Jersey guide.
- **January 2027 Bibliography Tracker (22 Refs)** — Exact chapter/appendix/work-package scope, archive verification status, search/filter, and per-user completion checkboxes.
- **Private Profile Sheet Calibrator** — Any E-7 candidate can plug in *their own* 7 NSIPS topic percentiles to personalize quiz weighting. **100% browser-local (`localStorage`) — zero PII uploaded or stored in Git.**

## Important OPSEC / Privacy Rules

- **Do NOT add raw Navy PDFs** to this repository (several bib references carry **CUI** or **Distribution Statement C / Export Controlled** markings).
- **Do NOT add personal profile sheets**, names, UICs, or exam serial numbers to this repository.

## Deploy on GitHub Pages (Free, ~2 Minutes)

1. Create a new GitHub repository (e.g., `abhc-study-guide`).
2. Push this folder's contents to the `main` branch:
   ```bash
   cd abhc-study-guide
   git init
   git add .
   git commit -m "Initial ABHC E-7 Study Guide"
   git branch -M main
   git remote add origin https://github.com/<your-username>/abhc-study-guide.git
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, **Branch** to `main`, and folder to `/ (root)`.
5. Click **Save**. Within a minute, share your live URL (`https://<your-username>.github.io/abhc-study-guide/`) with fellow E-7 eligible ABH1s!

## Current Bibliography Status Notes (Jan 2027)

- **Pending Update:**
  - `NAVSEA S9086-S3-STM-010 Vol-1 Ch-555` (Bib lists **Rev 17**, Section 1)
  - `NAVSEA S9086-VG-STM-010 Vol-1 Ch-634` (Bib lists **Rev 4**)
- **Missing from local reference folder (verify you obtain these):**
  - `NAVAIR 19-1-163 (2023)` — WP 003 00 (A/S32A-49 Tow Tractor)
  - `NAVAIR 51-5-31 (2020)` — WP 003 00, 004 00 (E28 Emergency Runway Arresting Gear)
- **Recently Verified Locally:**
  - `NAVSEAINST 4790.8D` (17 Jun 2021)
  - `OPNAVINST 4660.3B` (22 Mar 2019)
  - `OPNAV M-5100.23` (5 Jun 2020 — confirm Change-3 incorporated)

## Contributing Questions

All content lives in plain JS files with no build step:
- `js/data-bib.js` — Topics & bibliography entries
- `js/data-questions.js` — Multiple-choice question bank
- `js/data-flashcards.js` — Active-recall flashcards
- `js/data-cheatsheets.js` — Quick-reference topic cards

Pull requests with original, non-CUI E-7 practice questions and exact publication citations are welcome!
