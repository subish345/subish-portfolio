export interface SkillTier {
  id: 'core' | 'proficient' | 'exploring'
  title: string
  badge: string
  description: string
  items: string[]
}

export const skillTiers: SkillTier[] = [
  {
    id: 'core',
    title: 'Core',
    badge: 'Used daily',
    description:
      'Tools and languages used regularly across multiple builds, scripts, and coursework.',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'React',
      'HTML & CSS',
      'SQL',
      'Git',
      'Linux (Ubuntu, Fedora, Arch)',
    ],
  },
  {
    id: 'proficient',
    title: 'Proficient',
    badge: 'Used in projects',
    description:
      'Applied productively in working repositories, APIs, databases, and native modules.',
    items: [
      'Rust (PyO3 / Maturin)',
      'Java (JDK & JDBC)',
      'C',
      'Tailwind CSS',
      'FastAPI',
      'Supabase / PostgreSQL (RLS)',
      'MariaDB & MongoDB',
      'Docker / Podman',
      'OpenCV',
      'Streamlit',
      'Vite',
    ],
  },
  {
    id: 'exploring',
    title: 'Exploring',
    badge: 'Growing',
    description:
      'Specialized tools actively used in focused prototypes and newer builds.',
    items: [
      'Tauri 2',
      'Android (Local-First)',
      'YOLO11 & ByteTrack',
      'MediaPipe & ONNX Runtime',
      'Whisper & EasyOCR',
      'PySide6',
      'XGBoost & SHAP',
      'C#',
      'Flutter',
    ],
  },
]
