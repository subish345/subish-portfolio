import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react'
import { allProjects, type ProjectItem } from '../data/projects'
import { ProjectDiagram } from './ProjectDiagram'

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const scrollBodyRef = useRef<HTMLDivElement>(null)

  const currentIndex = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1
  const prevProject =
    currentIndex >= 0
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null
  const nextProject =
    currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null

  useEffect(() => {
    if (!project) return
    scrollBodyRef.current?.scrollTo({ top: 0 })
  }, [project])

  const isOpen = Boolean(project)

  useEffect(() => {
    if (!isOpen) return
    triggerRef.current = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = prevOverflow
      triggerRef.current?.focus?.()
    }
  }, [isOpen])

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      const noModifiers = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey
      if (noModifiers && e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject)
        return
      }
      if (noModifiers && e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject)
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose, onSelectProject, prevProject, nextProject])

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#101013] shadow-2xl shadow-black/80"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.08] bg-[#141418] px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#f0b429]">
                    {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(allProjects.length).padStart(2, '0')}
                  </span>
                  <span className="rounded border border-white/10 bg-[#0b0b0e] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    {project.statusBadge}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-[#8f8f99]">
                  {project.subtitle}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/12 bg-[#0b0b0e] text-zinc-300 transition-colors hover:border-white/30 hover:text-zinc-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollBodyRef}
              className="subtle-scrollbar flex-1 space-y-6 overflow-y-auto p-5 sm:p-6"
            >
              {/* Explicit contribution summary */}
              <div className="rounded-lg border border-[#f0b429]/25 bg-[#f0b429]/[0.05] p-4">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f0b429]">
                  What I Built
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {project.whatIBuilt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-100"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[#f0b429]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.diagramKind && project.pipelineStages && (
                <ProjectDiagram
                  kind={project.diagramKind}
                  stages={project.pipelineStages}
                  repoLabel={project.repoLabel}
                />
              )}

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8f8f99]">
                  Problem &amp; Goal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  {project.problem}
                </p>
              </div>

              {project.metricsNotes && project.metricsNotes.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8f8f99]">
                    Key Facts &amp; Notes
                  </h3>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {project.metricsNotes.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-white/[0.08] bg-[#09090b] p-3.5"
                      >
                        <p className="font-mono text-[11px] text-[#8f8f99]">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-base font-semibold text-zinc-100">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-[#8f8f99]">
                          {metric.qualifier}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8f8f99]">
                  <Layers className="h-3.5 w-3.5 text-[#f0b429]" aria-hidden="true" />
                  Architecture Breakdown
                </h3>
                <ul className="mt-2.5 space-y-2 border-l border-white/[0.1] pl-4">
                  {project.architecture.map((line) => (
                    <li
                      key={line}
                      className="text-sm leading-relaxed text-[#b4b4bc]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8f8f99]">
                  Highlights
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8f8f99]">
                  Full Tech Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.1] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg border border-white/[0.1] bg-[#16161b] p-3.5 text-xs leading-relaxed text-[#b4b4bc]">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#f0b429]"
                  aria-hidden="true"
                />
                <p>
                  {project.attribution ? `${project.attribution} ` : ''}
                  {project.caveat}
                </p>
              </div>
            </div>

            {/* Footer with Prev / Next project navigation */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#141418] px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-2">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-[#0b0b0e] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-zinc-50"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Prev
                  </button>
                )}
                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-[#0b0b0e] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-zinc-50"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <span className="hidden font-mono text-[10px] text-[#8f8f99] sm:inline">
                  ← → keys to switch
                </span>
              </div>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white"
              >
                {project.sourceStatus === 'distribution-only'
                  ? 'View Release README'
                  : 'Open on GitHub'}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
