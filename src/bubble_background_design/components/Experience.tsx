import { scrollReveal, revealViewport } from '../../scrollReveal'
import React from 'react'
import { experience } from '../../../data/experience'
import { motion } from 'framer-motion'

export default function Experience(){
  return (
    <section className="py-20" aria-label="experience" id="experience">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...scrollReveal}>
          <h3 className="section-title heading-gradient">Experience</h3>
        </motion.div>
        <motion.div className="fancy-underline mt-3" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.2 }} viewport={revealViewport} style={{ transformOrigin: 'left' }}/>
        <motion.p className="section-subtitle" {...scrollReveal}>Professional timeline — role, impact, and highlights.</motion.p>

        <motion.div className="timeline">
          {experience.map(e => {
            return (
              <motion.div key={e.company} className="timeline-item" {...scrollReveal}>
                {/* <div className="timeline-dot" aria-hidden /> */}
                <motion.div className="timeline-card bg-white dark:bg-slate-800 shadow-sm dark:shadow-slate-900/50" whileHover={{ y: -6, scale: 1.01 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{e.role}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{e.period}</div>
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{e.company}</div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{e.impact}</p>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}