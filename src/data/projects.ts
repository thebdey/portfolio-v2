export type StripeTheme = 'teal' | 'pink' | 'dark' | 'gold' | 'cream'

export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectItem {
  id: string
  number: string
  title: string
  subtitle: string
  roleAndYear?: string
  description: string
  tags: string[]
  links: ProjectLink[]
  stripeTheme: StripeTheme
  tapeColor: 'pink' | 'teal'
  tapeRotateDeg: number
  cardRotateDeg: number
  screenshotAriaLabel: string
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'reaney',
    number: '01',
    title: 'ReanEy',
    subtitle: 'Major advisor · Khmer + English',
    description:
      'Helps Cambodian high school students pick a university major from their BAC II grades, interests, and budget. It has ML recommendations and a Gemini chatbot.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'scikit-learn'],
    links: [
      { label: 'Code ↗', href: 'https://github.com/thebdeyy/ReanEy' },
      { label: 'Live demo ↗', href: 'https://reaney-ai-assignment.vercel.app' },
    ],
    stripeTheme: 'teal',
    tapeColor: 'pink',
    tapeRotateDeg: -0.8,
    cardRotateDeg: -0.9,
    screenshotAriaLabel: 'Placeholder for a ReanEy screenshot',
  },
  {
    id: 'just-mirror',
    number: '02',
    title: 'Just Mirror',
    subtitle: 'Windows app · iPhone mirroring',
    description:
      'A Windows app that mirrors your iPhone screen to your laptop over Wi-Fi. No account, no cloud. It has a PIN lock and live performance stats.',
    tags: ['C++', 'Qt', 'GStreamer'],
    links: [
      { label: 'Code ↗', href: 'https://github.com/rickyinnitdev/Just-Mirror' },
    ],
    stripeTheme: 'pink',
    tapeColor: 'teal',
    tapeRotateDeg: 0.8,
    cardRotateDeg: 0.8,
    screenshotAriaLabel: 'Placeholder for a Just Mirror screenshot',
  },
  {
    id: 'mosvy-report-generator',
    number: '03',
    title: 'MOSVY Report Generator',
    subtitle: 'Work tool · ministry reports',
    description:
      'A browser tool I built to write event reports faster for my work at the ministry. Nothing to install, it runs in the browser.',
    tags: ['JavaScript', 'html2canvas', 'jsPDF'],
    links: [
      {
        label: 'Code ↗',
        href: 'https://github.com/thebdeyy/mosvy-report-generation-tool',
      },
    ],
    stripeTheme: 'dark',
    tapeColor: 'pink',
    tapeRotateDeg: 0.9,
    cardRotateDeg: -0.8,
    screenshotAriaLabel: 'Placeholder for a MOSVY report generator screenshot',
  },
]

export const allProjects: ProjectItem[] = [
  {
    id: 'reaney',
    number: '01',
    title: 'ReanEy',
    subtitle: 'Major advisor · Khmer + English',
    roleAndYear: 'Team project, 2024. Concept and UI lead.',
    description:
      'Helps Cambodian high school students choose a university major. It takes their BAC II grades, interests, budget, and location, then recommends majors with machine learning. A Gemini chatbot named Sok answers questions in Khmer and English.',
    tags: ['React', 'Vite', 'FastAPI', 'PostgreSQL', 'Supabase', 'scikit-learn'],
    links: [
      { label: 'Code ↗', href: 'https://github.com/thebdeyy/ReanEy' },
      { label: 'Live demo ↗', href: 'https://reaney-ai-assignment.vercel.app' },
    ],
    stripeTheme: 'teal',
    tapeColor: 'pink',
    tapeRotateDeg: -0.8,
    cardRotateDeg: -0.8,
    screenshotAriaLabel: 'Placeholder for a ReanEy screenshot',
  },
  {
    id: 'cambobid',
    number: '02',
    title: 'CamboBid',
    subtitle: 'Live auction platform',
    roleAndYear: 'Team project, 2024. UX/UI and business logic.',
    description:
      "Cambodia's live auction site. Bids update in real time, proxy bidding raises your bid up to your maximum, and late bids extend the timer. Payments sit in escrow until delivery, with a dispute process and an admin panel. English and Khmer.",
    tags: ['Vue 3', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'Code ↗', href: 'https://github.com/rickyinnitdev/CamboBid' },
      { label: 'Live demo ↗', href: 'https://cambobid.vercel.app' },
    ],
    stripeTheme: 'pink',
    tapeColor: 'teal',
    tapeRotateDeg: -0.8,
    cardRotateDeg: 0.8,
    screenshotAriaLabel: 'Placeholder for a CamboBid screenshot',
  },
  {
    id: 'just-mirror',
    number: '03',
    title: 'Just Mirror',
    subtitle: 'Windows desktop app',
    roleAndYear: '[Your part and year]',
    description:
      'Mirrors an iPhone screen to a Windows laptop over Wi-Fi or Ethernet, with no account and no cloud. It runs a modified UxPlay receiver with hardware-decoded video, three latency presets, an optional PIN lock, and live performance stats.',
    tags: ['C++', 'Qt', 'GStreamer', 'UxPlay', 'Python', 'PowerShell'],
    links: [
      { label: 'Code ↗', href: 'https://github.com/rickyinnitdev/Just-Mirror' },
    ],
    stripeTheme: 'dark',
    tapeColor: 'pink',
    tapeRotateDeg: -0.8,
    cardRotateDeg: -0.8,
    screenshotAriaLabel: 'Placeholder for a Just Mirror screenshot',
  },
  {
    id: 'mosvy-report-generator',
    number: '04',
    title: 'MOSVY Report Generator',
    subtitle: 'Work tool · ministry reports',
    roleAndYear: 'Solo project, 2025.',
    description:
      'Built for my work at the ministry. It puts together the monthly activity report, formats the text and events into a magazine-style layout, and exports a PDF, so the report gets done faster.',
    tags: ['JavaScript', 'HTML', 'CSS', 'html2canvas', 'jsPDF'],
    links: [
      {
        label: 'Code ↗',
        href: 'https://github.com/thebdeyy/mosvy-report-generation-tool',
      },
    ],
    stripeTheme: 'gold',
    tapeColor: 'teal',
    tapeRotateDeg: -0.8,
    cardRotateDeg: 0.9,
    screenshotAriaLabel: 'Placeholder for a MOSVY Report Generator screenshot',
  },
  {
    id: 'school-management-system',
    number: '05',
    title: 'School Management System',
    subtitle: 'Web app',
    roleAndYear: '[Your part and year]',
    description:
      'A school management system with a separate backend and frontend, inspired by my old C++ OOP project.',
    tags: ['[Backend]', '[Frontend]', '[Database]'],
    links: [
      {
        label: 'Code ↗',
        href: 'https://github.com/thebdeyy/school-management-system',
      },
    ],
    stripeTheme: 'cream',
    tapeColor: 'pink',
    tapeRotateDeg: -0.8,
    cardRotateDeg: -0.7,
    screenshotAriaLabel: 'Placeholder for a School Management System screenshot',
  },
]

export function getFullProject(project: ProjectItem): ProjectItem {
  return allProjects.find((item) => item.id === project.id) ?? project
}
