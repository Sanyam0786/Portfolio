import type { ProjectStatus } from '../types'

const statusDetails = {
  live: {
    label: 'Live',
    light: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    dark: 'bg-emerald-950 border-emerald-800 text-emerald-300',
  },
  'in-development': {
    label: 'In Development',
    light: 'bg-blue-50 border-blue-200 text-blue-800',
    dark: 'bg-blue-950 border-blue-800 text-blue-300',
  },
  maintenance: {
    label: 'Under Maintenance',
    light: 'bg-amber-50 border-amber-200 text-amber-800',
    dark: 'bg-amber-950 border-amber-800 text-amber-300',
  },
  completed: {
    label: 'Completed',
    light: 'bg-slate-50 border-slate-200 text-slate-700',
    dark: 'bg-slate-800 border-slate-700 text-slate-300',
  },
  discontinued: {
    label: 'Discontinued',
    light: 'bg-red-50 border-red-200 text-red-800',
    dark: 'bg-red-950 border-red-800 text-red-300',
  },
} satisfies Record<ProjectStatus, { label: string; light: string; dark: string }>

interface Props {
  status: ProjectStatus
  variant: 'light' | 'dark' | 'monochrome'
}

export default function ProjectStatusBadge({ status, variant }: Props) {
  const details = statusDetails[status]

  const style = variant === 'monochrome'
    ? 'font-mono bg-zinc-900 border-zinc-800 text-zinc-300'
    : `font-semibold ${details[variant]}`

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors duration-300 ${style}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {details.label}
    </span>
  )
}
