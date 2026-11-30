# 🏥 Clinic Wait Time Checker

A lightweight, single-page web app that lets clinic staff post current wait times and patients check them in real time — no app store, no backend, no monthly bill.

**Live demo → [zouravv.github.io/clinic-wait-time](https://zouravv.github.io/clinic-wait-time/)**

---

## What it does

| For patients | For staff |
|---|---|
| See the current estimated wait time | Tap "Staff Update" → enter PIN → post new time |
| Get a colour + text urgency signal (Short / Moderate / Long) | Panel auto-closes after saving |
| See a stale-data warning if the number is over 2 hours old | |
| See a closed-state with urgent care guidance outside hours | |

---

## Features

- **No backend** — data stored in `localStorage`; zero infrastructure cost
- **PIN-protected staff panel** — update panel hidden behind a 4-digit PIN
- **Stale warning** — amber alert after 2 hours of no update
- **Closed state** — shows outside Mon–Fri 8 AM–6 PM, with urgent care prompt
- **Urgency colour + badge** — green (<20 min) / amber (20–45 min) / red (>45 min); colour is never the only signal
- **Accessible** — skip-to-content link, `role="status"` for live announcements, `aria-live` error messages, `aria-expanded` on the staff button, visible focus rings throughout
- **Keyboard friendly** — Enter submits, Escape closes the panel

---

## How to use

### As a patient
Just open the URL. The wait time (or a closed/no-data message) is the first thing you see.

### As clinic staff
1. Tap the **⚙ Staff Update** button (bottom-right)
2. Enter the 4-digit PIN
3. Type the current wait time in minutes → **Save wait time**

> **Default PIN:** `1234` — change it in `index.html` before deploying to production.

---

## Known limitations (honest)

| Limitation | Notes |
|---|---|
| PIN is client-side only | Visible in DevTools — fine for a prototype, not for production |
| English only | No i18n; clinics serving multilingual communities should add translations |
| No server logs | Static hosting means no analytics or error tracking |
| Stale window is 2 hours | May be too long; consider 60 min for a busy clinic |
| localStorage is per-device | Staff update on one device is not seen by another until the interval ticks (max 60s) |

---

## Built with the 4D Framework

This app was built as part of the **AI Fluency for Builders** course on [Claude Academy](https://academy.anthropic.com), working through the 4D Framework:

| D | What was done |
|---|---|
| **Delegation** | Problem Brief, Delegation Plan, Acceptance Tests |
| **Description** | Product Requirement → Tech Spec → AI Prompt |
| **Discernment** | 5 code lenses + 4 UX lenses + 22 edge-case tests |
| **Diligence** | Ship checklist: understanding, testing, access, responsibility, feedback loop |

> Built with [Claude](https://claude.ai) (Anthropic). Logic reviewed and edge-case tested manually. ARIA patterns verified against WCAG 2.1 AA guidelines.

---

## Deploying your own copy

1. Fork this repo
2. Go to **Settings → Pages → Branch: main / root** → Save
3. Your app is live at `https://<your-username>.github.io/clinic-wait-time/`
4. Change the PIN in `index.html` before sharing

---

## Running edge-case tests

```bash
node test.js
```

All 22 edge cases cover: `isOpen()` boundary conditions, urgency tiers, stale detection, and input validation.
