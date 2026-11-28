import type { StripeTheme } from './projects'

export const STRIPE_BACKGROUNDS: Record<
  StripeTheme,
  { background: string; textColor: string }
> = {
  teal: {
    background:
      'repeating-linear-gradient(45deg, #3E93A5 0px, #3E93A5 10px, #5BA9B8 10px, #5BA9B8 20px)',
    textColor: '#2A1D1A',
  },
  pink: {
    background:
      'repeating-linear-gradient(-45deg, #D9457F 0px, #D9457F 10px, #E36A9A 10px, #E36A9A 20px)',
    textColor: '#2A1D1A',
  },
  dark: {
    background:
      'repeating-linear-gradient(45deg, #2A1D1A 0px, #2A1D1A 10px, #4A3631 10px, #4A3631 20px)',
    textColor: '#F2E5C6',
  },
  gold: {
    background:
      'repeating-linear-gradient(45deg, #C9A31A 0px, #C9A31A 10px, #D9B52A 10px, #D9B52A 20px)',
    textColor: '#2A1D1A',
  },
  cream: {
    background:
      'repeating-linear-gradient(45deg, #F2E5C6 0px, #F2E5C6 10px, #E8D9B3 10px, #E8D9B3 20px)',
    textColor: '#2A1D1A',
  },
}

export const TAPE_BACKGROUNDS = {
  pink: 'rgba(217, 69, 127, 0.82)',
  teal: 'rgba(62, 147, 165, 0.85)',
} as const

export const TAG_RADII = [
  '10px 4px 10px 5px / 5px 10px 4px 10px',
  '4px 10px 5px 10px / 10px 5px 10px 4px',
  '10px 5px 4px 10px / 4px 10px 5px 10px',
  '5px 10px 10px 4px / 10px 4px 10px 5px',
]
