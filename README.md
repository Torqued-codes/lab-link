<div align="center">
  <img src="./public/lablink.png" alt="LabLink Logo" width="220" />
  <h1>🔬 LabLink — AI-Powered Campus Laboratory Resource & Scheduling Console</h1>
  <p>
    <strong>Fair, conflict-free hardware discovery, atomic slot booking, and faculty handover workflows for university engineering labs.</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-16-090D16?style=for-the-badge&logo=nextdotjs" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-5-014BBE?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Gemini_AI-Intent_&_Equity_Engine-2CBEF1?style=for-the-badge&logo=googlegemini&logoColor=090D16" alt="Gemini AI" />
    <img src="https://img.shields.io/badge/Security-Hardened_RBAC-A2FA8F?style=for-the-badge" alt="Security" />
  </p>
</div>

---

## 📖 Overview

University engineering laboratories share high-demand hardware—such as **NVIDIA Jetson edge AI kits**, **2D LiDAR SLAM rigs**, **mixed-signal digital oscilloscopes**, **Xilinx Zynq FPGAs**, and **3D printers**—across multiple departments. During capstone deadlines and hackathons, manual spreadsheets and first-come-first-served sign-ups create double-booking clashes, uneven quota consumption, and unverified equipment handovers.

**LabLink** solves this with a unified, role-based laboratory console powered by **Next.js, TypeScript, and the Google Gemini API**, combining natural-language hardware matching, deadline-aware conflict arbitration, atomic slot locking, and physical check-out/check-in custody tracking.

---

## ✨ Key Features

### 🎓 1. Student Workbench
* 🤖 **Ask LabLink AI Concierge (`/api/ai/concierge`):** Parses plain-English requests (e.g., *"Need LiDAR + SLAM rig for 4 hours at 11:00 for Robotics Capstone"*), skips locked units, and automatically selects the matching lab station, start hour, and duration (up to 8 hours).
* ⚖️ **Deadline & Equity Fair Allocation Engine (`/api/ai/resolve-conflict`):** When a requested slot overlaps with an existing booking, Gemini evaluates project milestone urgency against each student's **12-hour / 30-day equity quota** to recommend fair cross-lab alternatives or shifted windows with match scores.
* 🗓️ **Interactive Hourly Timeline Matrix (`09:00 – 19:00`):** Real-time color-coded availability grid (`Open`, `Booked`, `Maintenance`) with department filtering (**CSE**, **Robotics**, **ECE**, **Mechanical**) and debounced search.
* 🔍 **Hardware Inspection Drawer:** Displays ESD workbench equipment visuals, technical specifications, safety clearance prerequisites, and bounds-checked duration selectors.
* 📁 **Multi-Project Workspaces & Team Collaboration:** Switch between **Capstone**, **Hackathon**, and **Course Lab** tracks, set milestone deadlines, and attach teammate registration numbers (`24ETCS...`).

### 👨‍🏫 2. Faculty Mentor Approval Console
* 🧠 **AI Pre-Audit & Hardware Right-Sizing (`/api/ai/faculty-audit`):** One-click automated readiness check that verifies hardware fit, safety compliance, and deadline priority before a mentor signs off.
* 🔄 **Strict Booking Lifecycle State Machine:** Enforces ordered state transitions (`PENDING_FACULTY → APPROVED → CHECKED_OUT → RETURNED` or `REJECTED`) with server-side transition validation.

### 🛠️ 3. Lab Admin Telemetry & Handover Console
* 📊 **Department Utilization Telemetry:** Live usage metrics and locked-unit counts segmented across CSE, Robotics, ECE, and Mechanical laboratories.
* 🔒 **Calibration & Maintenance Locks (`PATCH /api/equipment`):** Instantly lock or release lab stations undergoing sensor calibration or repair, dynamically updating both the schedule matrix and AI Concierge routing.
* 📦 **Physical Check-Out / Check-In Ledger & CSV Export:** Tracks physical custody of issued hardware and provides one-click **CSV Ledger Export** for administrative audits.

---

## 🛡️ Security & Engineering Hardening

LabLink is built with defense-in-depth protections across all API routes:
* 🔐 **Signed `HttpOnly` RBAC Sessions (`/api/auth/session`):** Zero-login Sandbox Evaluator Mode issues cryptographically signed `HttpOnly` session cookies (`STUDENT`, `FACULTY`, `LAB_ADMIN`) to enforce role-based access control on every mutation.
* ⚛️ **Atomic TOCTOU Double-Booking Prevention:** Server-side slot validation prevents race-condition overlaps on the same bench and hour window.
* 🧹 **Zero-Dependency Input & Prompt Sanitization (`src/lib/security/sanitize.ts`):** Pure TypeScript HTML/script stripping, control-character filtering, prompt-injection redaction, and `%PDF-` magic-byte file validation—eliminating `jsdom` runtime overhead on serverless deployments.
* ⚡ **AI Response TTL Caching (`src/lib/ai-cache.ts`):** Deduplicates repeated AI concierge, audit, and conflict-resolution queries in memory for sub-millisecond repeat responses.
* 🚦 **Sliding-Window Rate Limiting & Strict Schema Validation:** Protects AI and booking endpoints against abuse and mass-assignment payloads.

---

## 🎨 Visual Design System

* **Color Palette:** Dazzling Blue (`#014BBE`), Blue Atoll (`#2CBEF1`), Paradise Green (`#A2FA8F`), Deep Ink (`#090D16`), and Lab Grid Surface (`#F4F7FB`).
* **Responsive Layout:** Adaptive mobile-first hardware cards, sticky inspection drawer, and ARIA-compliant keyboard navigation (`Escape` modal dismissal, `aria-live` status banners, and `aria-pressed` role toggles).

---

## 🗂️ Project Structure

```text
lablink/
├── public/
│   ├── lablink.png                 # Brand logo & favicon
│   └── images/                     # Hardware workbench visuals
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ai/
│   │   │   │   ├── concierge/      # Natural-language slot & hardware matcher
│   │   │   │   ├── faculty-audit/  # AI mentor readiness & right-sizing check
│   │   │   │   └── resolve-conflict/ # Deadline & equity conflict arbitrator
│   │   │   ├── approvals/[id]/     # RBAC-guarded booking lifecycle transitions
│   │   │   ├── auth/session/       # Signed HttpOnly sandbox persona switcher
│   │   │   ├── bookings/           # Atomic slot reservation & listing
│   │   │   ├── equipment/          # Catalog query & maintenance lock controls
│   │   │   └── health/             # Readiness & AI configuration health check
│   │   ├── layout.tsx              # Root metadata, typography & branding
│   │   └── page.tsx                # Student Workbench & role shell
│   ├── components/
│   │   ├── ConflictResolverModal.tsx # Fair allocation arbitration dialog
│   │   ├── FacultyQueue.tsx        # Faculty pre-audit & approval queue
│   │   └── LabAdminConsole.tsx     # Telemetry, locks & CSV handover ledger
│   ├── lib/
│   │   ├── ai-cache.ts             # In-memory TTL cache for Gemini responses
│   │   ├── equipment-media.ts      # Equipment-to-image asset resolver
│   │   ├── security/sanitize.ts    # Pure TS XSS, prompt & PDF sanitizer
│   │   └── store.ts                # Equipment catalog, slots & booking ledger
│   └── types/
│       └── lablink.ts              # Shared TypeScript domain interfaces
└── tests/
    └── security.test.ts            # Vitest RBAC, TOCTOU, XSS & rate-limit suite

```

---

---

## 🚀 Getting Started Locally

### Prerequisites
* **Node.js** `20+` and **npm**
* A **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### Installation & Setup

1. **Clone the repository and install dependencies:**
   ```bash
   git clone [https://github.com/Torqued-codes/lab-link.git](https://github.com/Torqued-codes/lab-link.git)
   cd lab-link
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env.local` file in the project root:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing & Production Deployment

* **Run the automated security & concurrency test suite:**
  ```bash
  npx vitest run
  ```

* **Verify production build:**
  ```bash
  npm run build
  ```

* **Health Check Endpoint:**
  `GET /api/health` returns service readiness and confirms whether `GEMINI_API_KEY` is active in the deployment environment.

## License : 

MIT
