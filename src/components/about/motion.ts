export type ReduceMotion = boolean | null

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Shared once-in-view fade used for small copy blocks. */
export function fadeIn(reduceMotion: ReduceMotion, delay = 0, amount = 0.25) {
  return {
    initial: reduceMotion ? false : { opacity: 0 },
    whileInView: reduceMotion ? undefined : { opacity: 1 },
    viewport: { once: true, amount },
    transition: { duration: 0.45, delay, ease: EASE_OUT },
  }
}

/** Shared once-in-view fade-and-rise used for cards and paragraphs. */
export function riseIn(
  reduceMotion: ReduceMotion,
  delay = 0,
  distance = 18,
  amount = 0.25,
) {
  return {
    initial: reduceMotion ? false : { opacity: 0, y: distance },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: 0.55, delay, ease: EASE_OUT },
  }
}
