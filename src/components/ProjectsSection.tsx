import { useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Lock,
} from 'lucide-react'
import {
  allProjects,
  flagshipProjects,
  secondaryProjects,
  type ProjectDomain,
  type ProjectItem,
} from '../data/projects'

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void
}

type FilterId = 'all' | 'flagship' | ProjectDomain

const filters: Array<{ id: FilterId; label: string; count: number }> = [
  { id: 'all', label: 'All', count: allProjects.length },
  { id: 'flagship', label: 'Flagship', count: flagshipProjects.length },
  {
    id: 'ai',
    label: 'AI & Vision',
    count: allProjects.filter((p) => p.domains.includes('ai')).length,
  },
  {
    id: 'fullstack',
    label: 'Web & SaaS',
    count: allProjects.filter((p) => p.domains.includes('fullstack')).length,
  },
  {
    id: 'systems',
    label: 'Systems',
    count: allProjects.filter((p) => p.domains.includes('systems')).length,
  },
]

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  e.currentTarget.style.setProperty('--spot-x', `${x}%`)
  e.currentTarget.style.setProperty('--spot-y', `${y}%`)
}

function matchesFilter(project: ProjectItem, filter: FilterId): boolean {
  if (filter === 'all') return true
  if (filter === 'flagship') return project.tier === 'flagship'
  return project.domains.includes(filter)
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')

  const visibleFlagship = flagshipProjects.filter((p) =>
    matchesFilter(p, activeFilter)
  )
  const visibleSecondary = secondaryProjects.filter((p) =>
    matchesFilter(p, activeFilter)
  )

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#f0b429]">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              What I Built
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#b4b4bc]">
              A quick overview of my contribution to each project. Open any
              card for the full breakdown, architecture diagram, and full tech
              stack.
            </p>
          </div>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative whitespace-nowrap rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-[#f0b429]/45 text-zinc-50'
                      : 'border-white/[0.08] bg-[#101013] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-md bg-[#f0b429]/12"
                    />
                  )}
                  <span className="relative z-10">
                    {filter.label}{' '}
                    <span className="font-mono text-[10px] text-zinc-400">
                      ({filter.count})
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Flagship projects — compact, focused cards showing contribution only */}
        {visibleFlagship.length > 0 && (
          <div className="mt-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Flagship Builds ({visibleFlagship.length})
              </h3>
            </div>

            {visibleFlagship.map((project, idx) => {
              const hiddenTechCount = Math.max(
                0,
                project.stack.length - project.cardStack.length
              )
              return (
                <motion.article
                  key={project.id}
                  layout
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  onMouseMove={handleSpotlightMove}
                  className="obsidian-card spotlight-card rounded-xl p-5 sm:p-6"
                >
                  <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
                    {/* Left identity & short summary */}
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-medium text-[#f0b429]">
                          0{idx + 1}
                        </span>
                        <span className="rounded border border-white/10 bg-[#17171c] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                          {project.statusBadge}
                        </span>
                      </div>

                      <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
                        {project.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#b4b4bc]">
                        {project.cardSummary}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {project.cardStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/[0.08] bg-[#0b0b0e] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {hiddenTechCount > 0 && (
                          <span className="px-1.5 font-mono text-[11px] text-[#8f8f99]">
                            +{hiddenTechCount} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right: explicit "What I built" + actions */}
                    <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <div>
                        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                          What I Built
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {project.whatIBuilt.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                            >
                              <Check
                                className="mt-1 h-3.5 w-3.5 shrink-0 text-[#f0b429]"
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white"
                        >
                          View Case Study
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#16161b] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-zinc-50"
                        >
                          GitHub
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}

        {/* Secondary projects — concise 2-col grid */}
        {visibleSecondary.length > 0 && (
          <div className={visibleFlagship.length > 0 ? 'mt-12' : 'mt-10'}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              More Projects ({visibleSecondary.length})
            </h3>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {visibleSecondary.map((project) => {
                const shownStack = project.cardStack.slice(0, 3)
                const extraCount = Math.max(
                  0,
                  project.stack.length - shownStack.length
                )
                return (
                  <motion.article
                    key={project.id}
                    layout
                    onMouseMove={handleSpotlightMove}
                    className="obsidian-card spotlight-card flex flex-col justify-between rounded-xl p-5"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#17171c] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                          {project.sourceStatus === 'distribution-only' && (
                            <Lock className="h-3 w-3 text-[#f0b429]" aria-hidden="true" />
                          )}
                          {project.statusBadge}
                        </span>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-[#f0b429]"
                        >
                          {project.sourceStatus === 'distribution-only'
                            ? 'README'
                            : 'Repo'}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>

                      <h4 className="mt-3 font-display text-lg font-bold text-zinc-50">
                        {project.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#b4b4bc]">
                        {project.cardSummary}
                      </p>

                      <p className="mt-3 border-l-2 border-[#f0b429]/50 pl-3 text-xs leading-relaxed text-zinc-200">
                        <span className="font-semibold text-zinc-100">
                          Built:{' '}
                        </span>
                        {project.whatIBuilt[0]}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {shownStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/[0.08] bg-[#0b0b0e] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraCount > 0 && (
                          <span className="px-1 font-mono text-[10px] text-[#8f8f99]">
                            +{extraCount}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#f0b429] transition-colors hover:text-[#f5d06d]"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
