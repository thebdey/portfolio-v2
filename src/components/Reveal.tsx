import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  'data-nav-anchor'?: boolean
}

/** Small viewport reveal that stays completely still for reduced-motion users. */
export function Reveal({
  children,
  className,
  delay = 0,
  'data-nav-anchor': dataNavAnchor,
}: RevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <div className={className} data-nav-anchor={dataNavAnchor}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      data-nav-anchor={dataNavAnchor}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
