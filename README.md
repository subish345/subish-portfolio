# S.P. Subish — Developer Portfolio

Fast, clean dark-mode portfolio built with React 19, TypeScript, Vite 7, Tailwind CSS v4, and Framer Motion.

**Live Portfolio:** [https://subish345.github.io/subish-portfolio/](https://subish345.github.io/subish-portfolio/)  
**Direct Resume View:** [https://subish345.github.io/subish-portfolio/?resume=1](https://subish345.github.io/subish-portfolio/?resume=1)

## Features

- **Obsidian Dark Theme (No Dots):** Clean graphite/obsidian palette with crisp white actions, restrained amber accents, and zero dot-matrix patterns.
- **Focused Project Cards ("What I Built"):** Shows your exact contribution concisely on the main page without dumping everything up front. Click any card for the full breakdown, pipeline diagram, notes, and full stack. Includes category filters (`All`, `Flagship`, `AI & Vision`, `Web & SaaS`, `Systems`).
- **Complete 1-Page ATS Resume (`?resume=1`):** Includes all 7 selected projects clearly and concisely on a single printable A4 page, plus plain-text copy and an optional Customize bar (phone, year, CGPA stored only in browser `localStorage`; project selection defaults to all 7).
- **Quick Search (`Ctrl+K` / `Cmd+K`)** & **Optional Terminal (`Ctrl+\``):** Fast keyboard navigation with zero focus or scroll hijacking on page load.
- **Honest Skill Levels:** Grouped into *Core*, *Proficient*, and *Exploring* with no inflated star ratings or percentage bars.
- **Hybrid Contact Section:** Web3Forms delivery (`VITE_WEB3FORMS_ACCESS_KEY`) with a pre-filled `mailto:` fallback and one-click email copy.

## Local Development

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173/subish-portfolio/` by default (matching GitHub Pages). To test at `/`, override `VITE_BASE_PATH`:

```bash
VITE_BASE_PATH=/ npm run dev
```

## Verification & Production Build

```bash
npx tsc -b --noEmit
npm run lint
npm run build
```

## Deployment (GitHub Pages)

GitHub Pages is active and automatically builds and deploys on every push to `main` via `.github/workflows/deploy.yml`:

- **Site:** [https://subish345.github.io/subish-portfolio/](https://subish345.github.io/subish-portfolio/)
- **Workflow:** `Deploy to GitHub Pages` (under the **Actions** tab)

If you ever need to reconfigure it:

1. Go to **Settings → Pages** in `subish345/subish-portfolio`.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or trigger **Deploy to GitHub Pages** manually under **Actions**).

## Optional: Enable Direct Contact Form (Web3Forms)

1. Create a free access key at [https://web3forms.com](https://web3forms.com) linked to `spsubish27@gmail.com`.
2. Add it as a GitHub Actions repository secret named **`VITE_WEB3FORMS_ACCESS_KEY`** under **Settings → Secrets and variables → Actions**.
3. Re-run the deployment workflow. (For local testing, copy `.env.example` to `.env.local`.)

## Optional: Drop In Your Own Pre-Made PDF Resume

1. Place your PDF in `public/S_P_Subish_Resume.pdf`.
2. In `src/data/profile.ts`, set:
   ```ts
   customResumePdfPath: './S_P_Subish_Resume.pdf',
   ```
3. Commit and push to `main`.
