import type { ProjectStatus } from '../data/projects'

/** Uneven hand-drawn corners, kept soft enough to stay legible at tag size. */
const STATUS_RADII: Record<ProjectStatus, string> = {
  WIP: '8px 4px 7px 3px / 4px 7px 3px 8px',
  Active: '4px 8px 3px 7px / 7px 3px 8px 4px',
  Done: '7px 3px 8px 5px / 3px 8px 4px 7px',
}

interface ProjectStatusTagProps {
  status: ProjectStatus
  className?: string
}

/** Small label that shows where a project currently stands, styled like the tech tags. */
export function ProjectStatusTag({ status, className }: ProjectStatusTagProps) {
  return (
    <span
      className={`inline-block whitespace-nowrap border-[1.5px] border-[#2A1D1A] font-bold ${className ?? ''}`}
      style={{
        borderRadius: STATUS_RADII[status],
        fontFamily: "'DM Sans', 'Noto Sans Khmer', system-ui, sans-serif",
      }}
    >
      {status}
    </span>
  )
}
