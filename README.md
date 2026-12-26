<div align="center">

# S.P. Subish — Software & Systems Engineer

**Web, Desktop, Android & Applied AI Portfolio**

[![Deploy to GitHub Pages](https://github.com/subish345/subish-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/subish345/subish-portfolio/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-141418?style=flat&logo=react&logoColor=61DAFB)
![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9-141418?style=flat&logo=typescript&logoColor=3178C6)
![Vite 7](https://img.shields.io/badge/Vite-7-141418?style=flat&logo=vite&logoColor=646CFF)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-141418?style=flat&logo=tailwindcss&logoColor=06B6D4)

[**Live Portfolio**](https://subish345.github.io/subish-portfolio/) · [**Direct Resume**](https://subish345.github.io/subish-portfolio/?resume=1) · [**GitHub**](https://github.com/subish345) · [**LinkedIn**](https://www.linkedin.com/in/s-p-subish) · [**Email**](mailto:spsubish27@gmail.com)

<br />

<a href="https://subish345.github.io/subish-portfolio/">
  <img src="./public/og-image.png" alt="S.P. Subish — Portfolio preview banner" width="100%" />
</a>

</div>

---

## Overview

A fast, recruiter-focused personal portfolio showcasing **7 selected software, full-stack, systems, and applied AI projects**, paired with a built-in **single-page A4 ATS resume** that includes every featured project clearly and concisely.

Designed on an obsidian dark palette (`#09090b` / `#101013` with restrained `#f0b429` amber accents) — clean typography, zero dot-matrix clutter, keyboard-first navigation, accessible focus management, and a ~1s production build.

## Key Features

- **Obsidian Dark Design System:** Clean surface hierarchy, crisp high-contrast actions, subtle hover spotlights, and full `prefers-reduced-motion` support.
- **Focused "What I Built" Cards:** Highlights each project's exact contribution concisely on the main page, with category filtering (`All`, `Flagship`, `AI & Vision`, `Web & SaaS`, `Systems`).
- **Interactive Case Studies:** Clicking any project opens a dedicated modal with the problem statement, architecture breakdown, desktop pipeline diagram, honest caveats, and full technology list.
- **Built-In 1-Page ATS Resume ([`?resume=1`](https://subish345.github.io/subish-portfolio/?resume=1)):** Includes all 7 projects on a printable A4 layout, one-click plain-text copy, and a browser-only **Customize** bar (optional phone, graduation year, CGPA, and project checkboxes stored locally).
- **Honest Skill Tiers:** Grouped into **Core**, **Proficient**, and **Exploring** — no invented percentages or inflated star ratings.
- **Keyboard Navigation & Optional CLI:** Includes a `Ctrl+K` / `Cmd+K` quick-search palette and an expandable `` Ctrl+` `` terminal drawer with zero scroll or focus hijacking on load.
- **Hybrid Contact Section:** Supports direct Web3Forms delivery (`VITE_WEB3FORMS_ACCESS_KEY`) with a pre-filled `mailto:` draft fallback and one-click email copy. Private phone numbers stay off the public web page.

## Selected Projects

### Flagship Builds

| Project | Domain | Stack | Highlights |
| :--- | :--- | :--- | :--- |
| [**Astra (ORBITA)**](https://github.com/subish345/Astra) | AI & Vision · Systems | Python, MediaPipe, ONNX, PySide6, SQLite | Offline edge-AI ground demo for microgravity experiment step checks *(Team Zetta Warriors · SIH26174)* |
| [**smartmart-pos**](https://github.com/subish345/smartmart-pos) | Web & SaaS · Systems | React 19, TypeScript, Supabase RLS, Tauri 2 | Multi-branch Indian retail POS & inventory app with INR/GST billing and 80mm thermal / A4 invoicing |
| [**Pramman (`security_vision_ai`)**](https://github.com/subish345/security_vision_ai) | AI & Vision · Systems | Python, Rust (PyO3), YOLO11s, FastAPI | Hybrid video compliance platform moving polygon zone checks and rule state machines into native Rust |

### More Projects

| Project | Domain | Stack | Status / Notes |
| :--- | :--- | :--- | :--- |
| [**PauseLatch**](https://github.com/subish345/PauseLatch-Releases) | Systems | Android 8.0+, Local-First | Privacy-first app blocker with zero `INTERNET` permission *(source & APK not public yet)* |
| [**ChurnSight**](https://github.com/subish345/customer_churning_project) | AI & Vision · Web & SaaS | Python, Streamlit, XGBoost, SHAP | Six-page telco churn dashboard comparing 5 classifiers with SHAP waterfall explanations |
| [**OmniShield**](https://github.com/subish345/insurance_policy_management_system) | Web & SaaS · Systems | Java, JDK HttpServer, JDBC, MariaDB, Docker | Framework-free 3-tier insurance policy management system with Compose setup |
| [**WhatsApp Message Notifier**](https://github.com/subish345/whatsapp_message_notifier) | AI & Vision | Python, EasyOCR, Whisper (tiny), pandas | Multimodal notification router (`notify` / `digest` / `mute`) with 5-layer guardrail checks |

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **UI & Styling** | React 19, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React |
| **Language & Tooling** | TypeScript 5.9 (strict), Vite 7, ESLint 9 (`typescript-eslint`) |
| **Motion** | Framer Motion 12 (with `MotionConfig reducedMotion="user"`) |
| **Hosting & CI/CD** | GitHub Pages + GitHub Actions (`.github/workflows/deploy.yml`) |

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+K` / `Cmd+K` | Open Quick Search command palette |
| `` Ctrl+` `` | Toggle interactive terminal drawer (`help`, `projects`, `open <slug>`, `resume`, `contact`) |
| `ArrowLeft` / `ArrowRight` | Switch between projects inside a Case Study modal |
| `Esc` | Close active menu, modal, palette, or drawer |

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy.yml              # Type-check, lint, build & deploy to GitHub Pages
├── public/
│   ├── .nojekyll               # Serve static Vite output directly on GitHub Pages
│   ├── favicon.svg             # Site favicon
│   └── og-image.png            # Open Graph / README preview banner
├── src/
│   ├── assets/
│   │   └── headshot.jpg        # Hero portrait
│   ├── components/
│   │   ├── BackgroundSection.tsx
│   │   ├── CommandPalette.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCaseStudyModal.tsx
│   │   ├── ProjectDiagram.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SkillsSection.tsx
│   │   └── TerminalDrawer.tsx
│   ├── data/
│   │   ├── profile.ts          # Identity, links, education & env config
│   │   ├── projects.ts         # All 7 projects, case studies & resume bullets
│   │   └── skills.ts           # Core / Proficient / Exploring skill tiers
│   ├── App.tsx
│   ├── index.css               # Obsidian tokens, ambient theme & A4 @media print rules
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.app.json
└── vite.config.ts
```

## Local Development

```bash
git clone https://github.com/subish345/subish-portfolio.git
cd subish-portfolio
npm ci
npm run dev
```

Vite serves the app at `http://localhost:5173/subish-portfolio/` to match GitHub Pages. To serve from the root path `/` instead:

```bash
VITE_BASE_PATH=/ npm run dev
```

### Verification & Production Build

```bash
npx tsc -b --noEmit
npm run lint
npm run build
npm run preview
```

## Deployment & Optional Configuration

### GitHub Pages (Active)

Every push to `main` runs **Deploy to GitHub Pages** (`.github/workflows/deploy.yml`), which executes `npm ci`, `tsc -b --noEmit`, `npm run lint`, `npm run build`, and publishes `./dist` to:

- **Portfolio:** [https://subish345.github.io/subish-portfolio/](https://subish345.github.io/subish-portfolio/)
- **Resume view:** [https://subish345.github.io/subish-portfolio/?resume=1](https://subish345.github.io/subish-portfolio/?resume=1)

To set this up on a fresh fork: open **Settings → Pages → Build and deployment → Source → GitHub Actions**.

### Optional: Direct Contact Form (Web3Forms)

Without an access key, the contact form gracefully opens a pre-filled `mailto:` draft to `spsubish27@gmail.com`. To send messages directly:

1. Create a free access key at [web3forms.com](https://web3forms.com) linked to `spsubish27@gmail.com`.
2. Save it in GitHub under **Settings → Secrets and variables → Actions** as `VITE_WEB3FORMS_ACCESS_KEY`.
3. Re-run **Deploy to GitHub Pages**. For local testing, copy `.env.example` to `.env.local`.

### Optional: Pre-Made PDF Resume

Place your file at `public/S_P_Subish_Resume.pdf`, set `customResumePdfPath: './S_P_Subish_Resume.pdf'` in `src/data/profile.ts`, and push to `main`.

## Contact

- **Name:** S.P. Subish (B.E. CSE, St. Xavier's Catholic College of Engineering)
- **Location:** Kanyakumari District, Tamil Nadu, India · Open to Remote / Relocation
- **Email:** [spsubish27@gmail.com](mailto:spsubish27@gmail.com)
- **LinkedIn:** [linkedin.com/in/s-p-subish](https://www.linkedin.com/in/s-p-subish)
- **GitHub:** [github.com/subish345](https://github.com/subish345)
