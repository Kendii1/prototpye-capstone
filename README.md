# BabyBook+ — Pediatric Health & Memory Journal

A mobile-first web application prototype that combines **pediatric health records** with a **digital baby book**. Parents track growth, milestones, feeding, and vaccinations; doctors manage patient lists and clinical notes. Built with plain **HTML**, **CSS**, and **JavaScript** — no frameworks or build tools.

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Screens & User Flow](#screens--user-flow)
4. [Page Reference](#page-reference)
5. [Getting Started](#getting-started)
6. [Demo Accounts](#demo-accounts)
7. [Project Structure](#project-structure)
8. [How It Works](#how-it-works)
9. [Design System](#design-system)
10. [Customization Guide](#customization-guide)
11. [Limitations](#limitations)
12. [Future Enhancements](#future-enhancements)

---

## Overview

**BabyBook+** merges two experiences in one app:

1. **Clinical side** — patient record dashboard (from Figma mockup): vitals, growth chart, immunizations, pediatrician notes, and checkup scheduling.
2. **Baby book side** — milestones, photo memories, feeding/sleep logs, and reminders for vaccines and appointments.

Authentication uses `localStorage` for demo purposes. There is no real backend.

---

## Features

| Category | Feature |
|----------|---------|
| **Auth** | Role-based login (parent / doctor) |
| **Home** | Greeting, baby summary, quick links, reminder preview |
| **Health Record** | Full patient dashboard matching Figma design |
| **Milestones** | Development tracker with progress bar |
| **Memory Album** | Photo journal grid with captions |
| **Growth Log** | Chart + measurement history table |
| **Immunizations** | Full vaccine schedule with status badges |
| **Feeding & Sleep** | Daily feeding log and nap tracker |
| **Reminders** | Vaccines, checkups, and milestone alerts |
| **Appointments** | Calendar booking UI |
| **Medical History** | Visit & vaccination timeline |
| **Patient List** | Searchable list (doctor role) |
| **Profile** | Account menu, child info, sign out |

---

## Screens & User Flow

```
index.html (Login)
    │
    ├── parent ──► home.html (Home Hub)
    │                   │
    │                   ├── dashboard.html (Patient Record)
    │                   ├── milestones.html
    │                   ├── memories.html
    │                   ├── growth / immunizations / feeding / …
    │                   └── profile.html
    │
    └── doctor ──► patients.html (Patient List)
                        │
                        └── select patient ──► dashboard.html

Bottom navigation (main app):
  Home · Record · Milestones · Album · Profile
```

Secondary pages (Profile menu & Home quick links):

- Growth Log, Immunizations, Feeding & Sleep, Book Appointment, Medical History, Reminders, Patient List (doctor)

---

## Page Reference

| File | Page | Description |
|------|------|-------------|
| `index.html` | Sign In | Entry point with demo credentials |
| `home.html` | Home Hub | Quick access grid + upcoming reminders |
| `dashboard.html` | Patient Record | Main health dashboard (Figma design) |
| `milestones.html` | Milestones | Development achievements checklist |
| `memories.html` | Memory Album | Baby book photo grid |
| `growth.html` | Growth Log | Chart + height/weight/head table |
| `immunizations.html` | Immunizations | Full vaccine record |
| `feeding.html` | Feeding & Sleep | Daily nutrition and nap log |
| `reminders.html` | Reminders | All upcoming alerts |
| `appointments.html` | Book Appointment | Calendar + time slots |
| `history.html` | Medical History | Clinical visit timeline |
| `patients.html` | Patient List | Doctor searchable patient roster |
| `profile.html` | Profile & Settings | Menu, child card, sign out |

---

## Getting Started

### Requirements

- Any modern web browser
- No Node.js or npm required

### Run locally

**Option A — Open directly**

Open `index.html` in your browser.

**Option B — Local server (recommended)**

```powershell
cd c:\Users\CIIT\Cursor\prototype-capstone
py -m http.server 8080
```

Open **http://localhost:8080**

---

## Demo Accounts

| Role | ID | Password | Lands on |
|------|-----|----------|----------|
| Parent | `parent` | `parent123` | `home.html` |
| Doctor | `doctor` | `doctor123` | `patients.html` |

Session key: `babybook_session` (stored in `localStorage`).

Sign out from **Profile**, or run:

```javascript
localStorage.removeItem("babybook_session");
```

---

## Project Structure

```
prototype-capstone/
├── index.html              # Login
├── home.html               # Home hub
├── dashboard.html          # Patient record (Figma)
├── milestones.html         # Development milestones
├── memories.html           # Memory album
├── growth.html             # Growth measurements
├── immunizations.html      # Vaccine schedule
├── feeding.html            # Feeding & sleep log
├── reminders.html          # Reminders list
├── appointments.html       # Appointment booking
├── history.html            # Medical history
├── patients.html           # Doctor patient list
├── profile.html            # Profile & menu
│
├── css/
│   ├── variables.css       # Design tokens
│   ├── base.css            # Layout, status bar, bottom nav
│   └── components.css      # Cards, forms, milestones, album, etc.
│
├── js/
│   ├── data.js             # All sample data
│   ├── auth.js             # Login & session
│   └── app.js              # Rendering & interactions
│
├── assets/
│   └── avatar-baby.svg
│
└── README.md
```

---

## How It Works

### Authentication (`js/auth.js`)

- Validates credentials against `DEMO_USERS` in `data.js`
- Saves session to `localStorage` under `babybook_session`
- `requireAuth()` protects all app pages
- Parents → `home.html`; doctors → `patients.html`

### Data (`js/data.js`)

| Constant | Contents |
|----------|----------|
| `PATIENT` | Primary child profile |
| `PATIENTS_LIST` | Doctor patient roster |
| `MILESTONES` | Development achievements |
| `MEMORIES` | Album entries |
| `IMMUNIZATIONS` | Vaccine schedule |
| `GROWTH_LOG` | Measurement history |
| `FEEDING_LOG` / `SLEEP_LOG` | Daily trackers |
| `REMINDERS` | Upcoming alerts |
| `MEDICAL_HISTORY` | Clinical timeline |
| `QUICK_LINKS` | Home page shortcuts |

### UI logic (`js/app.js`)

| Function | Page |
|----------|------|
| `initBottomNav()` | All main app pages |
| `renderHome()` | `home.html` |
| `renderGrowthChart()` | `dashboard.html`, `growth.html` |
| `renderMilestones()` | `milestones.html` |
| `renderMemories()` | `memories.html` |
| `renderImmunizations()` | `immunizations.html` |
| `renderGrowthLog()` | `growth.html` |
| `renderFeeding()` | `feeding.html` |
| `renderReminders()` | `reminders.html`, home preview |
| `renderProfile()` | `profile.html` |
| `renderPatientList()` | `patients.html` |
| `renderHistory()` | `history.html` |
| `initCalendar()` | `appointments.html` |
| `initLogin()` | `index.html` |

---

## Design System

Sky-blue pediatric theme defined in `css/variables.css`:

| Token | Usage |
|-------|--------|
| `--blue-200` – `--blue-500` | Primary palette, buttons, charts |
| `--bg-app` | Page background |
| `--bg-card` | White card surfaces |
| `--green-text` | Healthy / done status |
| `--radius-lg` / `--radius-xl` | 20–24px rounded corners |
| `--app-max-width` | 430px mobile frame |

All pages share the iOS-style status bar, card layout, and bottom navigation for a consistent BabyBook+ experience.

---

## Customization Guide

### Rebrand or rename

Update `APP_NAME` in `data.js` and page `<title>` tags.

### Add a milestone

Append to `MILESTONES` in `data.js`:

```javascript
{ title: "First Steps", age: "12–15 months", date: null, done: false }
```

### Add a memory

Append to `MEMORIES`:

```javascript
{ title: "First Tooth", date: "July 1, 2026", caption: "So tiny!", color: "#cce9f8" }
```

### Add a new page

1. Create an HTML file using the same shell (status bar → header → content → bottom nav).
2. Add render logic in `app.js` and data in `data.js`.
3. Link from `QUICK_LINKS` or `profile.html` menu.

---

## Limitations

Prototype only — not production-ready:

- No backend, API, or database
- Plain-text demo passwords in `data.js`
- "Add Memory" / "Log Feeding" buttons are UI placeholders
- Patient list always opens Jane Dela Cruz's record
- Charts use static SVG paths
- Appointment booking shows an alert only

---

## Future Enhancements

- [ ] Backend with secure auth and cloud storage
- [ ] Real photo uploads for the memory album
- [ ] Push notifications for vaccine due dates
- [ ] Interactive growth charts (Chart.js)
- [ ] PDF export of health records
- [ ] Multi-child support per parent account
- [ ] PWA install for mobile home screen

---

**App:** BabyBook+  
**Version:** 2.0.0  
**Last updated:** June 2026
