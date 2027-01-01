// Trigger just inside the screen, independent of the section's height.
export const revealViewport = { once: true, margin: '0px 0px -32px 0px' } as const

export const scrollReveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: revealViewport,
  transition: { duration: 0.32, ease: 'easeOut' },
} as const
