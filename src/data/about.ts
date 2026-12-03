/**
 * About-page copy and media manifest.
 *
 * To add real photography later, drop images into `public/assets/photography/`
 * and set the matching `src` below, e.g. `/assets/photography/frame-01.jpg`.
 * An empty `src` renders the hatched placeholder, so the strip works before
 * the files exist.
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
    caption: 'photo 1',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number two',
    caption: 'photo 2',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number three',
    caption: 'photo 3',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number four',
    caption: 'photo 4',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number five',
    caption: 'photo 5',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number six',
    caption: 'photo 6',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number seven',
    caption: 'photo 7',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number eight',
    caption: 'photo 8',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number nine',
    caption: 'photo 9',
  },
  {
    src: '',
    alt: 'A frame from the Media Department at MOSVY, number ten',
    caption: 'photo 10',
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
    title: 'build for real use',
    body: 'I build for real situations. The report tool came from my job, and ReanEy came from a problem I kept hearing about.',
    rotate: 1.2,
    tape: 'rgba(217, 69, 127, 0.82)',
  },
  {
    number: '03',
    title: 'finish before polish',
    body: "I get pulled into design details. I'll redo a layout before I ship the page. That's why backend is my main job.",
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
    year: 'young',
    title: 'games and design',
    body: "I grew up on games and wanted to make them. I couldn't code yet, so I spent my teens on graphic design and visual effects: posters, visualizers, gaming montages.",
    stub: '#3E93A5',
    stubText: '#2A1D1A',
    side: 'left',
    marker: 'pink',
  },
  {
    year: '2023',
    title: 'started at BELTEI',
    body: 'Software engineering at BELTEI. My first real build was a school management system in C++.',
    stub: '#D9457F',
    stubText: '#F2E5C6',
    side: 'right',
    marker: 'pink',
  },
  {
    year: 'Jul 2025',
    title: 'started at MOSVY',
    body: 'Media department. Photos at events, basic IT, and enough quiet days to work on my own projects.',
    stub: '#3E93A5',
    stubText: '#2A1D1A',
    side: 'left',
    marker: 'pink',
  },
  {
    year: '2026',
    title: 'ReanEy + the report tool',
    body: 'Idea, UI, and data for ReanEy with two teammates. A small local app that replaced Canva at my job.',
    stub: '#D9457F',
    stubText: '#F2E5C6',
    side: 'right',
    marker: 'pink',
  },
  {
    year: 'Dec 2026',
    title: 'finishing up',
    body: "Final exam in December, state exam in January, ceremony around February. Then I'm done.",
    stub: '#3E93A5',
    stubText: '#2A1D1A',
    side: 'left',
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
