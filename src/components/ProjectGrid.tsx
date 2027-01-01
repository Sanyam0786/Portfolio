import { scrollReveal } from '../scrollReveal'
import type { ComponentType } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../../data/projects'
import type { ProjectItem } from '../types'

interface Props {
  Card: ComponentType<{ project: ProjectItem }>
  className: string
}

export default function ProjectGrid({ Card, className }: Props) {
  const reducedMotion = useReducedMotion()

  return (
    <div className={className}>
      {projects.map(project => (
        <motion.div
          key={project.id}
          {...(reducedMotion ? {} : scrollReveal)}
        >
          <Card project={project} />
        </motion.div>
      ))}
    </div>
  )
}
