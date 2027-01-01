import { scrollReveal, revealViewport } from '../../scrollReveal'
import React from 'react'
import ProjectGrid from '../../components/ProjectGrid'
import ProjectCard from './ProjectCard'
import { motion } from 'framer-motion'

export default function ProjectsSection() {
  return (
    <section className="py-20" aria-label="projects" id="projects">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <motion.h2 {...scrollReveal} className="section-title heading-gradient">Projects</motion.h2>
          <motion.div className="fancy-underline mt-3" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.2 }} viewport={revealViewport} style={{ transformOrigin: 'left' }} />
        </div>
        <ProjectGrid Card={ProjectCard} className="grid grid-cols-1 sm:grid-cols-2 gap-6" />
      </div>
    </section>
  )
}