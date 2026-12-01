/**
 * About-page copy and media manifest.
 *
 * To add real photography later, drop images into `public/photos/` and set the
 * matching `src` below, e.g. `/photos/frame-01.jpg`. An empty `src` renders the
 * hatched placeholder, so the strip works before the files exist.
 */
export interface PhotoItem {
  src: string
  alt: string
  caption: string
}

export const photos: PhotoItem[] = [
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number one',
    caption: 'caption for photo 1',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number two',
    caption: 'caption for photo 2',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number three',
    caption: 'caption for photo 3',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number four',
    caption: 'caption for photo 4',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number five',
    caption: 'caption for photo 5',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number six',
    caption: 'caption for photo 6',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number seven',
    caption: 'caption for photo 7',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number eight',
    caption: 'caption for photo 8',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number nine',
    caption: 'caption for photo 9',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number ten',
    caption: 'caption for photo 10',
  },
]

export interface HowNote {
  number: string
  title: string
  body: string
  rotate: number
  tape: string
}

export const howNotes: HowNote[] = [
  {
    number: '01',
    title: 'plan first',
    body: 'I sketch the data and the flow before I open an editor. It saves rewrites later.',
    rotate: -1.6,
    tape: 'rgba(62, 147, 165, 0.85)',
  },
  {
    number: '02',
    title: 'built for real use',
    body: 'ReanEy and the MOSVY report tool both started from a real person with a real problem.',
    rotate: 1.2,
    tape: 'rgba(217, 69, 127, 0.82)',
  },
  {
    number: '03',
    title: 'keep it readable',
    body: 'Clear names, small pieces, and a README that someone else can follow.',
    rotate: -0.8,
    tape: 'rgba(62, 147, 165, 0.85)',
  },
]

export type TicketSide = 'left' | 'right'
export type MarkerStyle = 'pink' | 'cream'

export interface PathStop {
  year: string
  title: string
  body: string
  stub: string
  stubText: string
  side: TicketSide
  marker: MarkerStyle
}

export const pathStops: PathStop[] = [
  {
    year: '2024',
    title: 'Started at BELTEI',
    body: 'Software engineering (BIT-SE) in Phnom Penh.',
    stub: '#3E93A5',
    stubText: '#2A1D1A',
    side: 'left',
    marker: 'pink',
  },
  {
    year: '2024',
    title: 'Two team projects',
    body: 'ReanEy and CamboBid. Concept and UI on one, UX and business logic on the other.',
    stub: '#D9457F',
    stubText: '#F2E5C6',
    side: 'right',
    marker: 'pink',
  },
  {
    year: '2025',
    title: 'MOSVY report tool',
    body: 'A solo build for the Media Department, used for the monthly report.',
    stub: '#3E93A5',
    stubText: '#2A1D1A',
    side: 'left',
    marker: 'pink',
  },
  {
    year: 'Dec 2026',
    title: 'Graduating',
    body: 'Done with the degree and ready to start.',
    stub: '#D9457F',
    stubText: '#F2E5C6',
    side: 'right',
    marker: 'cream',
  },
]

export type ChipMark =
  | 'react'
  | 'vue'
  | 'vite'
  | 'tailwind'
  | 'fastapi'
  | 'laravel'
  | 'python'
  | 'database'
  | 'supabase'
  | 'cpp'
  | 'qt'
  | 'gstreamer'
  | 'sklearn'

export interface ChipItem {
  label: string
  mark: ChipMark
  background: string
  color: string
}

export interface StackLayer {
  number: string
  title: string
  subtitle: string
  icon: 'monitor' | 'server' | 'database'
  tile: string
  rotate: number
  chips: ChipItem[]
}

export const stackLayers: StackLayer[] = [
  {
    number: '01',
    title: 'what people see',
    subtitle: 'screens and pages',
    icon: 'monitor',
    tile: '#EBD42C',
    rotate: -0.6,
    chips: [
      { label: 'React', mark: 'react', background: '#3E93A5', color: '#2A1D1A' },
      { label: 'Vue 3', mark: 'vue', background: '#3E93A5', color: '#2A1D1A' },
      { label: 'Vite', mark: 'vite', background: '#3E93A5', color: '#2A1D1A' },
      {
        label: 'Tailwind CSS',
        mark: 'tailwind',
        background: '#3E93A5',
        color: '#2A1D1A',
      },
    ],
  },
  {
    number: '02',
    title: 'what runs',
    subtitle: 'rules and requests',
    icon: 'server',
    tile: '#F2E5C6',
    rotate: 0.5,
    chips: [
      {
        label: 'FastAPI',
        mark: 'fastapi',
        background: '#B02B65',
        color: '#F2E5C6',
      },
      {
        label: 'Laravel',
        mark: 'laravel',
        background: '#B02B65',
        color: '#F2E5C6',
      },
      {
        label: 'Python',
        mark: 'python',
        background: '#B02B65',
        color: '#F2E5C6',
      },
    ],
  },
  {
    number: '03',
    title: "where it's kept",
    subtitle: 'data and storage',
    icon: 'database',
    tile: '#EBD42C',
    rotate: -0.4,
    chips: [
      {
        label: 'PostgreSQL',
        mark: 'database',
        background: '#2A1D1A',
        color: '#F2E5C6',
      },
      {
        label: 'Supabase',
        mark: 'supabase',
        background: '#2A1D1A',
        color: '#F2E5C6',
      },
    ],
  },
]

export const sideChips: ChipItem[] = [
  { label: 'C++', mark: 'cpp', background: '#F2E5C6', color: '#2A1D1A' },
  { label: 'Qt', mark: 'qt', background: '#F2E5C6', color: '#2A1D1A' },
  {
    label: 'GStreamer',
    mark: 'gstreamer',
    background: '#F2E5C6',
    color: '#2A1D1A',
  },
  {
    label: 'scikit-learn',
    mark: 'sklearn',
    background: '#F2E5C6',
    color: '#2A1D1A',
  },
]
