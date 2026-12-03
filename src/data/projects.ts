export type StripeTheme = 'teal' | 'pink' | 'dark' | 'gold' | 'cream'

export interface ProjectLink {
  label: string
  href: string
}

export type ProjectStatus = 'WIP' | 'Active' | 'Done'

export interface ProjectItem {
  id: string
  number: string
  title: string
  subtitle: string
  status: ProjectStatus
  roleAndYear?: string
  description: string
  tags: string[]
  links: ProjectLink[]
  stripeTheme: StripeTheme
  tapeColor: 'pink' | 'teal'
  tapeRotateDeg: number
  cardRotateDeg: number
  screenshotAriaLabel: string
  screenshots?: string[]
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'reaney',
    number: '01',
    title: 'ReanEy',
    subtitle: 'Major advisor · Khmer + English',
    status: 'WIP',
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
    screenshotAriaLabel: 'ReanEy project screenshots',
  },
  {
    id: 'mrgt',
    number: '02',
    title: 'MRGT',
    subtitle: 'MOSVY report generator · work tool',
    status: 'Active',
    description:
      'A browser tool I built for my job at the ministry. Fixed photo slots, page templates, draft saving, and PDF export, so nobody has to fight Canva on slow office wifi.',
    tags: ['JavaScript', 'html2canvas', 'jsPDF'],
    links: [
      {
        label: 'Code ↗',
        href: 'https://github.com/thebdeyy/mosvy-report-generation-tool',
      },
    ],
    stripeTheme: 'gold',
    tapeColor: 'teal',
    tapeRotateDeg: 0.8,
    cardRotateDeg: 0.8,
    screenshotAriaLabel: 'MRGT project screenshots',
  },
  {
    id: 'school-management-system',
    number: '03',
    title: 'School Management System',
    subtitle: 'School admin · Laravel + React',
    status: 'WIP',
    description:
      'A Laravel API with a React frontend for school records. I rebuilt it from my old C++ OOP project.',
    tags: ['Laravel', 'React', 'TypeScript', 'SQLite'],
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
    screenshotAriaLabel: 'School Management System project screenshots',
  },
]

export const allProjects: ProjectItem[] = [
  {
    id: 'reaney',
    number: '01',
    title: 'ReanEy',
    subtitle: 'Major advisor · Khmer + English',
    status: 'WIP',
    roleAndYear: 'Team of three, 2026. Idea, UI, and data.',
    screenshots: [
      '/assets/project-screenshots/reaney/01.webp',
      '/assets/project-screenshots/reaney/02.webp',
      '/assets/project-screenshots/reaney/03.webp',
    ],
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
    screenshotAriaLabel: 'ReanEy project screenshots',
  },
  {
    id: 'mrgt',
    number: '02',
    title: 'MRGT',
    subtitle: 'MOSVY report generator · work tool',
    status: 'Active',
    roleAndYear: 'Solo project, 2026. Still using it.',
    screenshots: [
      '/assets/project-screenshots/mrgt/01.webp',
      '/assets/project-screenshots/mrgt/02.webp',
      '/assets/project-screenshots/mrgt/03.webp',
      '/assets/project-screenshots/mrgt/04.webp',
    ],
    description:
      'A small browser tool I built for my job at the ministry. It puts event reports together with fixed photo slots, page templates, draft saving, and PDF export, so nobody has to fight Canva on slow office wifi.',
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
    screenshotAriaLabel: 'MRGT project screenshots',
  },
  {
    id: 'school-management-system',
    number: '03',
    title: 'School Management System',
    subtitle: 'School admin · Laravel + React',
    status: 'WIP',
    roleAndYear: 'Solo project, 2026. Laravel API and React UI.',
    screenshots: ['/assets/project-screenshots/school-management-system/01.webp'],
    description:
      'A school management system with a Laravel API and a React frontend, inspired by my old C++ OOP project. Separate backend and frontend, with student and class records.',
    tags: ['Laravel', 'React', 'TypeScript', 'SQLite'],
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
    screenshotAriaLabel: 'School Management System project screenshots',
  },
  {
    id: 'cambobid',
    number: '04',
    title: 'CamboBid',
    subtitle: 'Live auction platform',
    status: 'Done',
    roleAndYear: 'Team project, 2026. UX/UI and business logic.',
    screenshots: [
      '/assets/project-screenshots/cambobid/01.webp',
      '/assets/project-screenshots/cambobid/02.webp',
    ],
    description:
      "Cambodia's live auction site. Bids update in real time, proxy bidding raises your bid up to your maximum, and late bids extend the timer. Payments sit in escrow until delivery, with a dispute process and an admin panel. English and Khmer.",
    tags: ['Vue 3', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'Code ↗', href: 'https://github.com/rickyinnitdev/CamboBid' },
      { label: 'Live demo ↗', href: 'https://cambobid.vercel.app' },
    ],
    stripeTheme: 'pink',
    tapeColor: 'teal',
    tapeRotateDeg: 0.8,
    cardRotateDeg: 0.8,
    screenshotAriaLabel: 'CamboBid project screenshots',
  },
  {
    id: 'just-mirror',
    number: '05',
    title: 'Just Mirror',
    subtitle: 'Windows app · iPhone mirroring',
    status: 'Active',
    roleAndYear: '2026. Windows app and receiver setup.',
    screenshots: ['/assets/project-screenshots/just mirror/01.webp'],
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
    screenshotAriaLabel: 'Just Mirror project screenshots',
  },
  {
    id: 'iot-temperature',
    number: '06',
    title: 'IoT Temperature Monitor',
    subtitle: 'ESP32 + DHT22 · Khmer dashboard',
    status: 'Active',
    roleAndYear: "Maintained and refined, 2026. Originally a classmate's build.",
    screenshots: [
      '/assets/project-screenshots/iot-temperature/01.webp',
      '/assets/project-screenshots/iot-temperature/02.webp',
      '/assets/project-screenshots/iot-temperature/03.webp',
      '/assets/project-screenshots/iot-temperature/04.webp',
      '/assets/project-screenshots/iot-temperature/05.webp',
      '/assets/project-screenshots/iot-temperature/06.webp',
    ],
    description:
      'An ESP32 + DHT22 room monitor with a Khmer web dashboard. Live temperature and humidity over Wi-Fi, Bluetooth LE, or USB, with a Python/SQLite backend, 24-hour history, CSV export, and a demo simulator.',
    tags: ['ESP32', 'JavaScript', 'Python', 'SQLite', 'Bluetooth LE'],
    links: [
      {
        label: 'Code ↗',
        href: 'https://github.com/thebdeyy/iot-temperature',
      },
    ],
    stripeTheme: 'teal',
    tapeColor: 'pink',
    tapeRotateDeg: 0.8,
    cardRotateDeg: 0.8,
    screenshotAriaLabel: 'IoT Temperature Monitor project screenshots',
  },
]

export function getFullProject(project: ProjectItem): ProjectItem {
  return allProjects.find((item) => item.id === project.id) ?? project
}
