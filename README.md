# HealthTech Companion — Health Tech Tetrathon Submission

**Privacy-First On-Device AI Symptom Triage & Chronic Care Management**

> 🏆 Pre-Screening Submission · Health Tech Tetrathon  
> 📦 Repository: [https://github.com/CodeMeAbhishek/healthtech-tetrathon](https://github.com/CodeMeAbhishek/healthtech-tetrathon)

---

## Problem Statement

Healthcare accessibility suffers from three compounding failures:

- **Delayed Symptom Triage** — Patients have no reliable way to know if their symptoms need an ER or just rest, causing both missed emergencies and unnecessary hospital congestion.
- **Cloud AI Privacy Risks** — Existing symptom checkers send raw health queries to third-party servers, creating privacy and HIPAA/GDPR exposure.
- **Unmonitored Chronic Conditions** — Type-2 Diabetes patients track isolated blood sugar readings without context-aware trend detection or clinical-grade alerts.

---

## Our Solution

HealthTech Companion runs a **full AI triage pipeline entirely inside your browser** — zero data ever leaves the device.

### Core Features

| Feature | Description |
|---|---|
| 🧠 On-Device AI Triage | HuggingFace DistilBERT runs in a Web Worker — no cloud calls ever |
| 🎯 Deterministic Clinical Guardrails | Rule-based engine maps AI output to Tier 1 (Emergency) / Tier 2 (Consult) / Tier 3 (Home Care) |
| 📊 Diabetes Tracker | Logs blood sugar, blood pressure, weight daily with automated trend alerts |
| 🚨 Persistent Health Alerts | Amber warning fires after 3+ consecutive blood sugar readings above 180 mg/dL |
| 📋 Clinician PDF Export | Generates structured weekly report for doctor consultations — fully local |
| 🔒 Privacy First | All data stored in IndexedDB on-device — no backend, no analytics, no tracking |

---

## App Screenshots

| Dashboard | Symptom Triage |
| :---: | :---: |
| <img src="screenshots/dashboard.png" width="280" alt="Dashboard" /> | <img src="screenshots/triage.png" width="280" alt="Symptom Triage" /> |

| Diabetes Tracker with Alert | Clinician Summary Report |
| :---: | :---: |
| <img src="screenshots/tracker.png" width="280" alt="Diabetes Tracker" /> | <img src="screenshots/summary.png" width="280" alt="Clinician Summary" /> |

---

## Tech Stack

```
Frontend       React 19 + Vite 8 + TailwindCSS v4
On-Device AI   @xenova/transformers — DistilBERT Zero-Shot (Web Worker)
Local Storage  LocalForage / IndexedDB — zero server dependency
PDF Export     html2pdf.js — client-side clinician report
Icons          Lucide React
```

---

## How It Works

```
User types symptoms
       ↓
Web Worker receives text (off UI thread)
       ↓
DistilBERT Zero-Shot classifies against clinical labels
       ↓
Triage Engine applies deterministic rules
       ↓
Result: Emergency / Urgent Care / Home Care + AI confidence score
       ↓
Result stored locally in IndexedDB (never sent to server)
```

---

## Running Locally

```bash
git clone https://github.com/CodeMeAbhishek/healthtech-tetrathon.git
cd healthtech-tetrathon
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — the AI model (~230 MB) will download once and cache locally.

---

## Project Structure

```
src/
├── pages/
│   ├── Dashboard.jsx    — Home with quick navigation
│   ├── Triage.jsx       — Symptom checker + AI inference UI
│   ├── Tracker.jsx      — Diabetes metrics logger + trend alerts
│   └── Summary.jsx      — Clinician weekly report + PDF export
├── lib/
│   ├── triageEngine.js  — Deterministic clinical rule engine
│   ├── worker.js        — HuggingFace Web Worker inference
│   └── storage.js       — LocalForage IndexedDB helpers
└── App.jsx              — Router + global nav
```

---

## Submission Details

- **Competition:** Health Tech Tetrathon
- **Category:** Privacy-First Health Technology
- **Sections Covered:** 01 Problem Understanding · 02 Proposed Approach · 03 Market Fit & Real-World Impact
- **Prototype:** Fully functional, tested end-to-end
- **GitHub Commits:** Consistent, regular commits throughout pre-screening period

---

*Built with purpose. Zero cloud. Maximum impact.*
