export type ProjectTier = 'flagship' | 'secondary'

export type ProjectDomain = 'ai' | 'fullstack' | 'systems'

export type DiagramKind = 'astra' | 'smartmart' | 'pramman'

export interface PipelineStage {
  label: string
  detail: string
}

export interface ProjectMetricNote {
  label: string
  value: string
  qualifier: string
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  subtitle: string
  tier: ProjectTier
  domains: ProjectDomain[]
  repoUrl: string
  repoLabel: string
  sourceStatus: 'public' | 'distribution-only'
  statusBadge: string
  resumeTag: string
  attribution?: string
  /** Short 1-line description shown on the main portfolio card */
  cardSummary: string
  /** Explicit, concise points showing what Subish actually built (shown on card) */
  whatIBuilt: string[]
  /** Top 3–4 tags shown on the main card (full stack lives in Case Study modal) */
  cardStack: string[]
  /** Deeper problem statement shown inside the Case Study modal */
  problem: string
  /** Full layer breakdown shown inside the Case Study modal */
  architecture: string[]
  /** Engineering highlights shown inside the Case Study modal */
  highlights: string[]
  /** Full technology list shown inside the Case Study modal */
  stack: string[]
  primaryLanguages: string
  diagramKind?: DiagramKind
  pipelineStages?: PipelineStage[]
  metricsNotes?: ProjectMetricNote[]
  caveat: string
  /** Crisp 1–2 line summary used in the printable ATS resume (all 7 projects included) */
  resumeBullet: string
}

export const flagshipProjects: ProjectItem[] = [
  {
    id: 'astra',
    slug: 'astra',
    title: 'Astra (ORBITA)',
    subtitle: 'Offline Edge-AI Spacecraft Experiment Assistant · SIH26174',
    tier: 'flagship',
    domains: ['ai', 'systems'],
    repoUrl: 'https://github.com/subish345/Astra',
    repoLabel: 'subish345/Astra',
    sourceStatus: 'public',
    statusBadge: 'Team Zetta Warriors · SIH26174',
    resumeTag: 'SIH26174 · Team Zetta Warriors',
    attribution:
      'Built by Team Zetta Warriors for Smart India Hackathon (SIH26174).',
    cardSummary:
      'Offline edge-AI ground demo that checks microgravity experiment steps without internet.',
    whatIBuilt: [
      'Collaborated with Team Zetta Warriors on offline pose-tracking checks and step verification (MediaPipe & ONNX).',
      'Built as an offline ground demo with local SQLite audit logs, PySide6 desktop app, and automated pytest checks.',
    ],
    cardStack: ['Python', 'MediaPipe', 'ONNX', 'SQLite'],
    problem:
      'Guided microgravity experiments need clear step-by-step checks and trustworthy logs even when there is no live ground connection.',
    architecture: [
      'Perception Layer: MediaPipe 33-point pose tracking paired with ONNX Runtime and OpenCV DNN inference.',
      'Verification Logic: Deterministic tri-state checks (such as VERIFIED) running locally with no cloud dependency.',
      'Audit & Recording: Local SQLite audit database storing synchronized video records and post-run checks.',
      'Operator Tools: PySide6 desktop interface, unified CLI (orbita / pramman / astra), and offline pyttsx3 voice prompts.',
    ],
    highlights: [
      'Runs fully offline as a ground demonstrator with zero cloud dependency',
      'Combines pose tracking, structured Pydantic schemas, and traceable SQLite logs',
      'Includes automated pytest coverage and tagged milestone v1.1.0',
    ],
    stack: [
      'Python',
      'MediaPipe',
      'ONNX / OpenCV DNN',
      'PySide6',
      'SQLite',
      'Pydantic',
      'pyttsx3 TTS',
      'pytest',
    ],
    primaryLanguages: 'Python · HTML/CSS/JS',
    diagramKind: 'astra',
    pipelineStages: [
      { label: 'Frame Input', detail: 'Local Camera / Video' },
      { label: 'Pose & DNN', detail: 'MediaPipe 33-pt · ONNX' },
      { label: 'Step Checks', detail: 'Tri-State Verification' },
      { label: 'Logs & App', detail: 'SQLite · PySide6 · TTS' },
    ],
    metricsNotes: [
      {
        label: 'Latency (P50)',
        value: '9.2 ms',
        qualifier: 'Reported in repo FINAL_FREEZE doc',
      },
      {
        label: 'Test Suite',
        value: '247 / 247',
        qualifier: 'Reported in repo FINAL_FREEZE doc',
      },
      {
        label: 'Git Tag',
        value: 'v1.1.0',
        qualifier: 'Ground demo (not flight-qualified)',
      },
    ],
    caveat:
      'Ground demonstrator developed by Team Zetta Warriors for SIH26174; not flight-qualified hardware or live-deployed.',
    resumeBullet:
      'Contributed with Team Zetta Warriors (SIH26174) on an offline ground demo checking microgravity experiment steps via Python, MediaPipe 33-pt pose, ONNX/OpenCV DNN, tri-state logic, PySide6 UI, SQLite audit logs, and pytest (repo notes P50 9.2 ms, 247/247 tests).',
  },
  {
    id: 'smartmart-pos',
    slug: 'smartmart-pos',
    title: 'smartmart-pos',
    subtitle: 'Multi-Branch Indian Retail POS & Inventory SaaS',
    tier: 'flagship',
    domains: ['fullstack', 'systems'],
    repoUrl: 'https://github.com/subish345/smartmart-pos',
    repoLabel: 'subish345/smartmart-pos',
    sourceStatus: 'public',
    statusBadge: 'Full-Stack + Desktop',
    resumeTag: 'Full-Stack POS · Desktop',
    cardSummary:
      'Multi-branch supermarket billing and inventory app with INR/GST support for web and desktop.',
    whatIBuilt: [
      'Built the React 19 + strict TypeScript POS screens with GST tax breakdowns and thermal/A4 receipts.',
      'Set up Supabase PostgreSQL Row-Level Security (RLS), safe tax RPCs, and a Tauri 2 desktop wrapper.',
    ],
    cardStack: ['React 19', 'TypeScript', 'Supabase RLS', 'Tauri 2'],
    problem:
      'Stores running more than one branch need fast GST-ready checkout, receipt printing, and strict separation of data between tenants on both web and desktop.',
    architecture: [
      'Frontend & State: React 19, strict TypeScript, Vite, Tailwind CSS v4, TanStack Query, React Hook Form + Zod, and Recharts reports.',
      'Database Security: Supabase PostgreSQL with Row-Level Security (RLS), RLS verification tests, and transactional SECURITY DEFINER RPCs.',
      'Desktop Delivery: Tauri 2 desktop wrapper alongside Cloudflare Workers Static Assets setup (wrangler.toml).',
      'Store Operations: INR (₹) billing, CGST/SGST/IGST tax split, 80mm thermal and A4 invoices, roles, loyalty points, ledger, audit logs, and demo mode.',
    ],
    highlights: [
      'Enforces store isolation inside PostgreSQL via RLS policies and dedicated RLS tests',
      'Uses strict TypeScript, Zod validation, and Vitest + Testing Library checks',
      'Outputs both 80mm thermal receipts and printable A4 invoices out of the box',
    ],
    stack: [
      'React 19',
      'TypeScript (strict)',
      'Tailwind CSS v4',
      'Supabase (PostgreSQL + RLS)',
      'TanStack Query',
      'Zod',
      'Recharts',
      'Tauri 2',
      'Vitest',
    ],
    primaryLanguages: 'TypeScript · PLpgSQL · Rust',
    diagramKind: 'smartmart',
    pipelineStages: [
      { label: 'POS Client', detail: 'React\u00A019 · TS · Tauri\u00A02' },
      { label: 'Validation', detail: 'Zod · TanStack Query' },
      { label: 'Database', detail: 'Supabase RLS · GST RPCs' },
      { label: 'Invoices', detail: '80mm Thermal · A4 · Ledger' },
    ],
    metricsNotes: [
      {
        label: 'Tax Support',
        value: 'CGST / SGST / IGST',
        qualifier: 'INR (₹) multi-branch billing schema',
      },
      {
        label: 'Data Isolation',
        value: 'PostgreSQL RLS',
        qualifier: 'Transactional SECURITY DEFINER RPCs',
      },
    ],
    caveat:
      'No public live web URL is published yet; includes a demo-mode fallback inside the source repo.',
    resumeBullet:
      'Built a multi-branch Indian retail POS & inventory app (React 19, strict TypeScript, Tailwind v4, TanStack Query, Zod, Tauri 2) backed by Supabase PostgreSQL RLS policies, transactional GST RPCs (CGST/SGST/IGST), 80mm/A4 invoicing, and Vitest tests.',
  },
  {
    id: 'security-vision-ai',
    slug: 'pramman',
    title: 'Pramman (security_vision_ai)',
    subtitle: 'Hybrid Python + Rust Video Compliance Platform',
    tier: 'flagship',
    domains: ['ai', 'systems'],
    repoUrl: 'https://github.com/subish345/security_vision_ai',
    repoLabel: 'subish345/security_vision_ai',
    sourceStatus: 'public',
    statusBadge: 'Hybrid Python + Rust',
    resumeTag: 'Python + Rust · CV',
    cardSummary:
      'Video tool that checks construction PPE, office phone use, and restaurant table service rules.',
    whatIBuilt: [
      'Built the YOLO11s + ByteTrack video pipeline outputting annotated MP4s and live FastAPI WebSocket alerts.',
      'Wrote a native Rust module (PyO3 / Maturin) for fast zone checks and rule state machines.',
    ],
    cardStack: ['Python', 'Rust (PyO3)', 'YOLO11s', 'FastAPI'],
    problem:
      'Checking polygon zones and tracking multi-object rules in pure Python slows down per-frame video processing.',
    architecture: [
      'Detection & Tracking: Ultralytics YOLO11s (CUDA FP16) paired with ByteTrack persistent object tracking.',
      'Native Rust Core (security_core_rs): Compiled with PyO3 and Maturin to run ray-casting zone checks and rule state machines.',
      'Three Modes: Construction (helmet/PPE checks), Office (5s+ phone use), and Restaurant (table zones and waiter SLA).',
      'Backend & Output: FastAPI + Uvicorn, SQLAlchemy (aiosqlite / asyncpg), OpenCV annotated MP4s with HUD overlays, WebSocket alerts, and pyttsx3 cues.',
    ],
    highlights: [
      'Moves heavy per-frame geometry and state-machine math from Python into compiled Rust',
      'Produces annotated MP4 videos with compliance HUD overlays and live WebSocket events',
      'Supports async storage across both SQLite (aiosqlite) and PostgreSQL (asyncpg)',
    ],
    stack: [
      'Python',
      'Rust (PyO3 / Maturin)',
      'YOLO11s (CUDA FP16)',
      'ByteTrack',
      'FastAPI',
      'OpenCV',
      'SQLAlchemy',
      'WebSockets',
    ],
    primaryLanguages: 'Python · Rust · HTML',
    diagramKind: 'pramman',
    pipelineStages: [
      { label: 'Video Feed', detail: 'OpenCV Ingestion' },
      { label: 'Detection', detail: 'YOLO11s FP16 · ByteTrack' },
      { label: 'Rust Core', detail: 'PyO3 Zones & Rules' },
      { label: 'Alerts', detail: 'FastAPI · WS · MP4 HUD' },
    ],
    metricsNotes: [
      {
        label: 'Rust Core Speed',
        value: '~0.018 ms / frame',
        qualifier: 'README benchmark (~85× vs pure Python)',
      },
      {
        label: 'Scenarios',
        value: '3 Modes',
        qualifier: 'Construction, Office, Restaurant SLA',
      },
    ],
    caveat:
      'The ~0.018 ms/frame (~85× vs Python) figure is reported in the repository README benchmark and was not independently re-run here.',
    resumeBullet:
      'Built a hybrid Python + Rust (PyO3/Maturin) video compliance app using YOLO11s (CUDA FP16), ByteTrack, FastAPI, OpenCV, and WebSockets for Construction PPE, Office phone use, and Restaurant SLA scenes (README benchmark: ~0.018 ms/frame in Rust core).',
  },
]

export const secondaryProjects: ProjectItem[] = [
  {
    id: 'pauselatch',
    slug: 'pauselatch',
    title: 'PauseLatch',
    subtitle: 'Local-First Android App Blocker & Short-Video Counter',
    tier: 'secondary',
    domains: ['systems'],
    repoUrl: 'https://github.com/subish345/PauseLatch-Releases',
    repoLabel: 'subish345/PauseLatch-Releases',
    sourceStatus: 'distribution-only',
    statusBadge: 'Private · Not public yet',
    resumeTag: 'Android · Not Public Yet',
    cardSummary:
      'Privacy-first Android 8.0+ app blocker and short-video counter that runs strictly offline.',
    whatIBuilt: [
      'Designed an on-device Android tracker using zero INTERNET permission so usage stays private.',
    ],
    cardStack: ['Android 8.0+', 'Local-First', 'Offline Only'],
    problem:
      'Most screen-time apps ask for network permissions or cloud accounts just to track local phone habits.',
    architecture: [
      'Targeted at Android 8.0+ with zero INTERNET permission.',
      'Tracks short-video counts and app limits completely on-device.',
    ],
    highlights: [
      'Zero network permission ensures usage data never leaves the phone',
      'Public repository currently holds only a README overview',
    ],
    stack: ['Android 8.0+', 'Local-First', 'Zero INTERNET Permission'],
    primaryLanguages: 'Android (Private Source)',
    caveat:
      'Source code is private and no APK release assets have been published on GitHub yet.',
    resumeBullet:
      'Designed a local-first Android 8.0+ app blocker and short-video counter with zero INTERNET permission so usage data stays on-device (source and APK not yet publicly released).',
  },
  {
    id: 'churnsight',
    slug: 'churnsight',
    title: 'ChurnSight',
    subtitle: 'Explainable Customer Churn ML Dashboard',
    tier: 'secondary',
    domains: ['ai', 'fullstack'],
    repoUrl: 'https://github.com/subish345/customer_churning_project',
    repoLabel: 'subish345/customer_churning_project',
    sourceStatus: 'public',
    statusBadge: 'ML · Explainability',
    resumeTag: 'Python · ML App',
    cardSummary:
      'Six-page Streamlit app comparing five ML models on telco churn with clear feature charts.',
    whatIBuilt: [
      'Built the interactive Streamlit dashboard comparing five classifiers with SHAP waterfall plots.',
    ],
    cardStack: ['Python', 'Streamlit', 'XGBoost', 'SHAP'],
    problem:
      'Plain churn scores are hard to trust without side-by-side model checks and clear reasons behind each prediction.',
    architecture: [
      'Compares Logistic Regression, Decision Tree, Random Forest, XGBoost, and calibrated SVM on the IBM Telco dataset.',
      'Includes SHAP waterfall plots plus Plotly, Seaborn, Matplotlib, and missingno visuals.',
    ],
    highlights: [
      'Six-page layout for data exploration, comparison, and single-customer checks',
      'Explains predictions using SHAP instead of raw probability numbers',
    ],
    stack: ['Python', 'Streamlit', 'XGBoost', 'SHAP', 'scikit-learn', 'Plotly'],
    primaryLanguages: 'Python',
    caveat: 'Runs locally via Streamlit; no live hosted demo URL is active.',
    resumeBullet:
      'Built a 6-page Streamlit app on the IBM Telco Churn dataset comparing Logistic Regression, Decision Tree, Random Forest, XGBoost, and calibrated SVM with SHAP waterfall explanations and Plotly visuals.',
  },
  {
    id: 'omnishield',
    slug: 'omnishield',
    title: 'OmniShield',
    subtitle: '3-Tier Insurance Policy Management System',
    tier: 'secondary',
    domains: ['fullstack', 'systems'],
    repoUrl: 'https://github.com/subish345/insurance_policy_management_system',
    repoLabel: 'subish345/insurance_policy_management_system',
    sourceStatus: 'public',
    statusBadge: 'Java · SQL · Docker',
    resumeTag: 'Java · JDBC · Docker',
    cardSummary:
      'Containerized three-tier insurance agency app built with core Java, SQL, and vanilla web UI.',
    whatIBuilt: [
      'Built the framework-free Java HttpServer + JDBC backend, MariaDB schema, and Docker setup.',
    ],
    cardStack: ['Java', 'JDBC', 'MariaDB', 'Docker'],
    problem:
      'Handling policies cleanly across database, API, and UI tiers without heavy frameworks strengthens core backend fundamentals.',
    architecture: [
      'Backend built directly on Core Java JDK HttpServer and JDBC.',
      'Relational schema for MariaDB 11 / MySQL 8 packaged with multi-stage Docker/Podman Compose.',
    ],
    highlights: [
      'Zero-framework Java HTTP and JDBC backend with explicit SQL schema design',
      'Packaged for repeatable local runs using Docker / Podman Compose',
    ],
    stack: ['Java', 'JDK HttpServer', 'JDBC', 'MariaDB / SQL', 'Docker', 'HTML/CSS/JS'],
    primaryLanguages: 'Java · HTML · Shell',
    caveat:
      'Coursework / learning 3-tier system designed for local containerized execution.',
    resumeBullet:
      'Built a 3-tier insurance management system using Core Java JDK HttpServer, JDBC, MariaDB/MySQL, vanilla HTML/CSS/JS, and multi-stage Docker/Podman Compose.',
  },
  {
    id: 'whatsapp-notifier',
    slug: 'whatsapp-notifier',
    title: 'WhatsApp Message Notifier',
    subtitle: 'Multimodal Notification Router & Guardrails',
    tier: 'secondary',
    domains: ['ai'],
    repoUrl: 'https://github.com/subish345/whatsapp_message_notifier',
    repoLabel: 'subish345/whatsapp_message_notifier',
    sourceStatus: 'public',
    statusBadge: 'Multimodal · Python',
    resumeTag: 'Python · EasyOCR · Whisper',
    cardSummary:
      'Message sorting tool that labels texts, screenshots, and voice notes as notify, digest, or mute.',
    whatIBuilt: [
      'Wired EasyOCR, Whisper (tiny), and a 5-layer safety/scam guardrail router with evidence output.',
    ],
    cardStack: ['Python', 'EasyOCR', 'Whisper', 'pandas'],
    problem:
      'Busy chat feeds mix urgent alerts, spam, scams, and everyday noise across text, images, and voice notes.',
    architecture: [
      'Reads text from screenshots with EasyOCR and voice notes with Whisper (tiny).',
      'Runs 5-layer routing rules covering safety, scams, prompt injection, business, group, personal, and fallback checks.',
    ],
    highlights: [
      'Screens for scams and prompt injection before sorting messages',
      'Processes text, OCR images, and audio notes through one shared pipeline',
    ],
    stack: ['Python', 'EasyOCR', 'Whisper (tiny)', 'pandas', 'NumPy'],
    primaryLanguages: 'Python',
    caveat: 'Prototype heuristic router tested on sample dataset transcripts.',
    resumeBullet:
      'Built a multimodal WhatsApp notification router (notify/digest/mute) using Python, EasyOCR, Whisper (tiny), pandas, and a 5-layer heuristic guardrail pipeline for scam and prompt-injection checks.',
  },
]

export const allProjects: ProjectItem[] = [...flagshipProjects, ...secondaryProjects]
