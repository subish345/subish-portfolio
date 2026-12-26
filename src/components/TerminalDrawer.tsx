import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Terminal, X } from 'lucide-react'
import { profile } from '../data/profile'
import { allProjects, type ProjectItem } from '../data/projects'
import { skillTiers } from '../data/skills'

interface TerminalLine {
  id: number
  kind: 'cmd' | 'out' | 'error'
  text: string
}

interface TerminalDrawerProps {
  isOpen: boolean
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
  onOpenResume: () => void
  onCopyEmail: () => void
}

const initialLines: TerminalLine[] = [
  {
    id: 1,
    kind: 'out',
    text: "S.P. Subish CLI — type 'help' to see simple commands.",
  },
]

export function TerminalDrawer({
  isOpen,
  onClose,
  onSelectProject,
  onOpenResume,
  onCopyEmail,
}: TerminalDrawerProps) {
  const [lines, setLines] = useState<TerminalLine[]>(initialLines)
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyCursor, setHistoryCursor] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const launchedOverlayRef = useRef(false)
  const nextIdRef = useRef(2)

  // Only focus when explicitly opened — never hijacks page scroll/focus on load
  useEffect(() => {
    if (!isOpen) return
    launchedOverlayRef.current = false
    triggerRef.current = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 60)
    return () => {
      window.clearTimeout(timer)
      if (!launchedOverlayRef.current) {
        triggerRef.current?.focus?.()
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || !outputRef.current) return
    outputRef.current.scrollTop = outputRef.current.scrollHeight
  }, [lines, isOpen])

  const appendLines = (
    entries: Array<{ kind: TerminalLine['kind']; text: string }>
  ) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({
        id: nextIdRef.current++,
        kind: entry.kind,
        text: entry.text,
      })),
    ])
  }

  const runCommand = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return

    setCmdHistory((prev) => [...prev, trimmed])
    setHistoryCursor(-1)

    const [cmdRaw, ...argParts] = trimmed.split(/\s+/)
    const cmd = cmdRaw.toLowerCase()
    const arg = argParts.join(' ').toLowerCase()

    if (cmd === 'clear') {
      setLines([])
      return
    }

    appendLines([{ kind: 'cmd', text: `$ ${trimmed}` }])

    switch (cmd) {
      case 'help':
        appendLines([
          {
            kind: 'out',
            text: [
              'Commands:',
              '  about              — short bio and focus',
              '  projects           — list all 7 projects',
              '  open <slug>        — open project case study (e.g. open astra)',
              '  repo <slug>        — open project on GitHub',
              '  skills             — Core / Proficient / Exploring',
              '  education          — degree and college',
              '  resume             — open printable resume (all 7 projects)',
              '  contact            — email, LinkedIn, GitHub, location',
              '  copy-email         — copy email to clipboard',
              '  clear              — clear screen',
              '  exit               — close terminal',
            ].join('\n'),
          },
        ])
        break

      case 'about':
        appendLines([
          {
            kind: 'out',
            text: `${profile.name} — ${profile.headline} (${profile.subHeadline})\n${profile.summary}\nLocation: ${profile.locationLine}`,
          },
        ])
        break

      case 'projects': {
        const rows = allProjects.map(
          (p) =>
            `  ${p.slug.padEnd(18)} [${p.tier === 'flagship' ? 'flagship' : 'more    '}] ${p.title}`
        )
        appendLines([
          {
            kind: 'out',
            text: `Projects (${allProjects.length}):\n${rows.join('\n')}\n\nTip: run 'open <slug>' or 'repo <slug>'.`,
          },
        ])
        break
      }

      case 'open':
      case 'repo': {
        if (!arg) {
          appendLines([
            {
              kind: 'error',
              text: `Usage: ${cmd} <slug>. Run 'projects' to list slugs.`,
            },
          ])
          break
        }
        const match = allProjects.find(
          (p) =>
            p.slug.toLowerCase() === arg ||
            p.id.toLowerCase() === arg ||
            p.title.toLowerCase().includes(arg)
        )
        if (!match) {
          appendLines([
            {
              kind: 'error',
              text: `Project '${arg}' not found. Run 'projects' to see valid slugs.`,
            },
          ])
          break
        }
        if (cmd === 'open') {
          onSelectProject(match)
          appendLines([
            { kind: 'out', text: `Opened case study for ${match.title}.` },
          ])
        } else {
          window.open(match.repoUrl, '_blank', 'noopener,noreferrer')
          appendLines([{ kind: 'out', text: `Opened ${match.repoUrl}` }])
        }
        break
      }

      case 'skills': {
        const formatted = skillTiers
          .map((t) => `  ${t.title.padEnd(11)}: ${t.items.join(', ')}`)
          .join('\n')
        appendLines([{ kind: 'out', text: formatted }])
        break
      }

      case 'education':
        appendLines([
          {
            kind: 'out',
            text: `${profile.education.degree}\n${profile.education.institution} (${profile.education.shortInstitution})\n${profile.education.focusNote}`,
          },
        ])
        break

      case 'resume':
        launchedOverlayRef.current = true
        onOpenResume()
        appendLines([
          { kind: 'out', text: 'Opened resume with all 7 projects.' },
        ])
        break

      case 'contact':
        appendLines([
          {
            kind: 'out',
            text: [
              `Email    : ${profile.email}`,
              `GitHub   : ${profile.githubUrl}`,
              `LinkedIn : ${profile.linkedinUrl}`,
              `Location : ${profile.locationLine}`,
            ].join('\n'),
          },
        ])
        break

      case 'copy-email':
        onCopyEmail()
        appendLines([{ kind: 'out', text: `Copied ${profile.email}` }])
        break

      case 'exit':
      case 'quit':
        onClose()
        break

      default:
        appendLines([
          {
            kind: 'error',
            text: `Unknown command '${cmd}'. Type 'help' to see commands.`,
          },
        ])
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const current = input
    setInput('')
    runCommand(current)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ y: '100%', opacity: 0.92 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0.92 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          aria-label="Interactive terminal"
          className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0b0b0e]/98 shadow-2xl shadow-black/80 backdrop-blur-lg"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-10 items-center justify-between border-b border-white/[0.08]">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-200">
                <Terminal
                  className="h-3.5 w-3.5 text-[#f0b429]"
                  aria-hidden="true"
                />
                <span>subish@portfolio</span>
                <span className="hidden text-[#8f8f99] sm:inline">
                  — Ctrl+` to toggle
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runCommand('help')}
                  className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:border-[#f0b429]/50 hover:text-zinc-50"
                >
                  help
                </button>
                <button
                  type="button"
                  onClick={() => runCommand('projects')}
                  className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:border-[#f0b429]/50 hover:text-zinc-50"
                >
                  projects
                </button>
                <button
                  type="button"
                  onClick={() => runCommand('resume')}
                  className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:border-[#f0b429]/50 hover:text-zinc-50"
                >
                  resume
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={outputRef}
              className="subtle-scrollbar h-44 overflow-y-auto py-3 font-mono text-xs leading-relaxed sm:h-52"
              aria-live="polite"
            >
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words font-mono ${
                    line.kind === 'cmd'
                      ? 'mt-1.5 text-[#f0b429]'
                      : line.kind === 'error'
                        ? 'text-rose-300'
                        : 'text-zinc-300'
                  }`}
                >
                  {line.text}
                </pre>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/[0.08] py-3 font-mono text-xs"
            >
              <label htmlFor="portfolio-cli-input" className="text-[#f0b429]">
                $
              </label>
              <input
                ref={inputRef}
                id="portfolio-cli-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    onClose()
                  } else if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
                    e.preventDefault()
                    const nextCursor =
                      historyCursor === -1
                        ? cmdHistory.length - 1
                        : Math.max(0, historyCursor - 1)
                    setHistoryCursor(nextCursor)
                    setInput(cmdHistory[nextCursor])
                  } else if (e.key === 'ArrowDown' && cmdHistory.length > 0) {
                    e.preventDefault()
                    if (historyCursor === -1) return
                    const nextCursor = historyCursor + 1
                    if (nextCursor >= cmdHistory.length) {
                      setHistoryCursor(-1)
                      setInput('')
                    } else {
                      setHistoryCursor(nextCursor)
                      setInput(cmdHistory[nextCursor])
                    }
                  }
                }}
                placeholder="Type a command (help, projects, open astra, resume)..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-zinc-100 placeholder:text-[#8f8f99] focus:outline-none"
              />
            </form>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
