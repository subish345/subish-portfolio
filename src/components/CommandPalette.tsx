import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Search,
  Terminal,
  X,
} from 'lucide-react'
import { profile } from '../data/profile'
import { allProjects, type ProjectItem } from '../data/projects'

interface CommandAction {
  id: string
  group: 'Navigation' | 'Projects' | 'Actions' | 'Links'
  label: string
  hint: string
  keywords: string
  icon: typeof Search
  onSelect: () => void
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
  onOpenResume: () => void
  onToggleTerminal: () => void
  onCopyEmail: () => void
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onOpenResume,
  onToggleTerminal,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const selectedActionRef = useRef(false)

  const actions = useMemo<CommandAction[]>(() => {
    const navigate = (hash: string) => {
      onClose()
      const el = document.querySelector(hash)
      el?.scrollIntoView({ behavior: 'smooth' })
    }

    const nav: CommandAction[] = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Go to Projects',
        hint: '#projects',
        keywords: 'work portfolio repos what i built',
        icon: ArrowUpRight,
        onSelect: () => navigate('#projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Go to Skills & Tools',
        hint: '#skills',
        keywords: 'core proficient exploring stack rust python ts',
        icon: ArrowUpRight,
        onSelect: () => navigate('#skills'),
      },
      {
        id: 'nav-background',
        group: 'Navigation',
        label: 'Go to About & Education',
        hint: '#background',
        keywords: 'sxcce degree college engineering',
        icon: ArrowUpRight,
        onSelect: () => navigate('#background'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Go to Contact',
        hint: '#contact',
        keywords: 'email message form hire',
        icon: ArrowUpRight,
        onSelect: () => navigate('#contact'),
      },
    ]

    const projectActions: CommandAction[] = allProjects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.tier === 'flagship' ? 'Flagship' : 'Project',
      keywords: `${project.subtitle} ${project.stack.join(' ')}`,
      icon: ArrowUpRight,
      onSelect: () => {
        onClose()
        onSelectProject(project)
      },
    }))

    const quick: CommandAction[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume (All 7 Projects · PDF)',
        hint: 'Resume',
        keywords: 'cv pdf print download ats text',
        icon: FileText,
        onSelect: () => {
          onClose()
          onOpenResume()
        },
      },
      {
        id: 'act-terminal',
        group: 'Actions',
        label: 'Toggle Terminal Drawer',
        hint: 'Ctrl+`',
        keywords: 'cli shell commands console',
        icon: Terminal,
        onSelect: () => {
          onClose()
          onToggleTerminal()
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email (${profile.email})`,
        hint: 'Copy',
        keywords: 'email contact address copy',
        icon: Copy,
        onSelect: () => {
          onCopyEmail()
          onClose()
        },
      },
    ]

    const links: CommandAction[] = [
      {
        id: 'link-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: profile.githubHandle,
        keywords: 'github code source repositories',
        icon: Github,
        onSelect: () => {
          window.open(profile.githubUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'link-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: profile.linkedinHandle,
        keywords: 'linkedin network profile',
        icon: Linkedin,
        onSelect: () => {
          window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'link-mailto',
        group: 'Links',
        label: 'Open Email Draft',
        hint: profile.email,
        keywords: 'mail contact compose',
        icon: Mail,
        onSelect: () => {
          window.location.href = `mailto:${profile.email}`
          onClose()
        },
      },
    ]

    return [...nav, ...quick, ...projectActions, ...links]
  }, [onClose, onCopyEmail, onOpenResume, onSelectProject, onToggleTerminal])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter((item) =>
      `${item.label} ${item.hint} ${item.group} ${item.keywords}`
        .toLowerCase()
        .includes(q)
    )
  }, [actions, query])

  useEffect(() => {
    if (!isOpen) return
    selectedActionRef.current = false
    triggerRef.current = document.activeElement as HTMLElement | null
    const id = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 10)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setQuery('')
        setActiveIndex(0)
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
    return () => {
      window.clearTimeout(id)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      if (!selectedActionRef.current) {
        triggerRef.current?.focus?.()
      }
    }
  }, [isOpen, onClose])

  const clampedIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1)
  const activeOptionId = filtered[clampedIndex]
    ? `cmd-opt-${filtered[clampedIndex].id}`
    : undefined

  const handleClose = () => {
    setQuery('')
    setActiveIndex(0)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-white/15 bg-[#101013] shadow-2xl shadow-black/80"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <Search
                className="h-4 w-4 shrink-0 text-zinc-400"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-palette-list"
                aria-activedescendant={activeOptionId}
                aria-label="Search sections, projects, and actions"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault()
                    handleClose()
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    if (filtered.length > 0) {
                      setActiveIndex((prev) => (prev + 1) % filtered.length)
                    }
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    if (filtered.length > 0) {
                      setActiveIndex(
                        (prev) => (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                  } else if (e.key === 'Enter' && filtered[clampedIndex]) {
                    e.preventDefault()
                    selectedActionRef.current = true
                    setQuery('')
                    setActiveIndex(0)
                    filtered[clampedIndex].onSelect()
                  }
                }}
                placeholder="Search projects, resume, skills, or links..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-[#8f8f99] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/12 text-zinc-400 transition-colors hover:border-white/30 hover:text-zinc-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              id="command-palette-list"
              role="listbox"
              className="subtle-scrollbar max-h-80 overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-zinc-400">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = idx === clampedIndex
                  return (
                    <button
                      key={item.id}
                      id={`cmd-opt-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        selectedActionRef.current = true
                        setQuery('')
                        setActiveIndex(0)
                        item.onSelect()
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        isActive
                          ? 'bg-[#f0b429]/12 text-zinc-50'
                          : 'text-zinc-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-[#f0b429]' : 'text-zinc-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 rounded border border-white/[0.08] bg-[#09090b] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                        {item.hint}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0b0b0e] px-4 py-2 font-mono text-[10px] text-[#8f8f99]">
              <span>↑↓ move · Enter open · Esc close</span>
              <span>{filtered.length} items</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
