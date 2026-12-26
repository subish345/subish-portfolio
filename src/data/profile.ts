export interface ProfileConfig {
  name: string
  shortBrand: string
  headline: string
  subHeadline: string
  summary: string
  resumeSummary: string
  location: string
  availability: string
  locationLine: string
  email: string
  githubUrl: string
  githubHandle: string
  linkedinUrl: string
  linkedinHandle: string
  portfolioUrl: string
  coreStackRibbon: string[]
  education: {
    degree: string
    institution: string
    shortInstitution: string
    focusNote: string
  }
  operatingSystems: string[]
  languages: string[]
  strengths: string[]
  web3formsAccessKey: string
  /**
   * Optional drop-in path for a pre-made PDF resume placed under `public/`.
   * Example: './S_P_Subish_Resume.pdf'
   * Leave as null to use the built-in printable ATS HTML-to-PDF resume.
   */
  customResumePdfPath: string | null
}

const rawWeb3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
const web3formsAccessKey =
  typeof rawWeb3FormsKey === 'string' ? rawWeb3FormsKey.trim() : ''

export const profile: ProfileConfig = {
  name: 'S.P. Subish',
  shortBrand: 'subish345',
  headline: 'Software & Systems Engineer',
  subHeadline: 'Web, Desktop, Android & Applied AI',
  summary:
    'Computer Science Engineering student who builds practical software that works offline and scales cleanly — using Python, TypeScript, React, Rust, and Android.',
  resumeSummary:
    'Computer Science Engineering student building reliable web, desktop, mobile, and applied AI software with Python, TypeScript, React, Rust, Java, and SQL. Focused on practical problem solving, debugging, and clean end-to-end delivery.',
  location: 'Kanyakumari District, Tamil Nadu, India',
  availability: 'Open to Remote / Relocation',
  locationLine:
    'Kanyakumari District, Tamil Nadu, India · Open to Remote / Relocation',
  email: 'spsubish27@gmail.com',
  githubUrl: 'https://github.com/subish345',
  githubHandle: 'github.com/subish345',
  linkedinUrl: 'https://www.linkedin.com/in/s-p-subish',
  linkedinHandle: 'linkedin.com/in/s-p-subish',
  portfolioUrl: 'https://subish345.github.io/subish-portfolio/',
  coreStackRibbon: ['Python', 'TypeScript / React', 'Rust', 'Android'],
  education: {
    degree: 'B.E. in Computer Science and Engineering',
    institution: "St. Xavier's Catholic College of Engineering",
    shortInstitution: 'SXCCE',
    focusNote:
      'Coursework and independent builds covering software engineering, databases, operating systems, computer vision, and Linux system debugging.',
  },
  operatingSystems: ['Linux (Ubuntu, Fedora, Arch)', 'Windows', 'Android'],
  languages: ['English', 'Tamil'],
  strengths: [
    'Problem Solving',
    'Software & Hardware Debugging',
    'Logical Thinking',
    'Adaptability',
    'Clear Communication',
    'Self-Directed Learning',
  ],
  web3formsAccessKey,
  customResumePdfPath: null,
}

export const proofItems = [
  { label: 'Selected Work', value: '7 Projects (3 Flagship)' },
  { label: 'Main Languages', value: 'Python · TypeScript · Rust' },
  { label: 'Hackathon Build', value: 'SIH26174 (Team Zetta Warriors)' },
  { label: 'Education', value: 'B.E. CSE · SXCCE' },
]
