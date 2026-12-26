import { ChevronRight, GitBranch } from 'lucide-react'
import type { DiagramKind, PipelineStage } from '../data/projects'

interface ProjectDiagramProps {
  kind: DiagramKind
  stages: PipelineStage[]
  repoLabel: string
}

const accentByKind: Record<
  DiagramKind,
  {
    nodeBorder: string
    stepText: string
    badge: string
  }
> = {
  astra: {
    nodeBorder: 'border-[#f0b429]/25',
    stepText: 'text-[#f0b429]',
    badge: 'border-[#f0b429]/25 bg-[#f0b429]/10 text-[#f5d06d]',
  },
  smartmart: {
    nodeBorder: 'border-white/15',
    stepText: 'text-zinc-200',
    badge: 'border-white/15 bg-white/[0.06] text-zinc-200',
  },
  pramman: {
    nodeBorder: 'border-zinc-500/35',
    stepText: 'text-zinc-200',
    badge: 'border-zinc-500/35 bg-zinc-500/10 text-zinc-200',
  },
}

export function ProjectDiagram({
  kind,
  stages,
  repoLabel,
}: ProjectDiagramProps) {
  const accent = accentByKind[kind]

  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#09090b] p-3.5 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <GitBranch className={`h-3.5 w-3.5 ${accent.stepText}`} aria-hidden="true" />
          <span>How it works</span>
        </div>
        <span
          className={`rounded border px-2 py-0.5 font-mono text-[10px] ${accent.badge}`}
        >
          {repoLabel}
        </span>
      </div>

      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {stages.map((stage, index) => (
          <li key={stage.label} className="relative flex items-stretch">
            <div
              className={`flex w-full flex-col justify-between rounded-md border bg-[#121216] px-3 py-2.5 ${accent.nodeBorder}`}
            >
              <span className={`font-mono text-[10px] font-medium ${accent.stepText}`}>
                0{index + 1}
              </span>
              <p className="mt-1 text-xs font-semibold text-zinc-100">
                {stage.label}
              </p>
              <p className="mt-0.5 font-mono text-[10px] leading-snug text-[#8f8f99]">
                {stage.detail}
              </p>
            </div>
            {index < stages.length - 1 && (
              <ChevronRight
                className="pointer-events-none hidden h-4 w-4 shrink-0 text-zinc-400 lg:absolute lg:-right-2.5 lg:top-1/2 lg:block lg:translate-x-1/2 lg:-translate-y-1/2"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
