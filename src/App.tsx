import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import { profile } from './data/profile'
import type { ProjectItem } from './data/projects'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { BackgroundSection } from './components/BackgroundSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal'
import { CommandPalette } from './components/CommandPalette'
import { TerminalDrawer } from './components/TerminalDrawer'
import { ResumeModal } from './components/ResumeModal'

const sectionIds = ['top', 'projects', 'skills', 'background', 'contact']

function shouldOpenResumeFromUrl(): boolean {
  try {
    const params = new URLSearchParams(window.location.search)
    return params.get('resume') === '1' || window.location.hash === '#resume'
  } catch {
    return false
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  )
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)
  const [isResumeOpen, setIsResumeOpen] = useState(() =>
    shouldOpenResumeFromUrl()
  )
  const [emailCopied, setEmailCopied] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
  }, [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = window.setTimeout(() => setToastMessage(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  const handleCopyEmail = useCallback(() => {
    const finish = () => {
      setEmailCopied(true)
      showToast(`Copied ${profile.email}`)
      window.setTimeout(() => setEmailCopied(false), 2000)
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(profile.email)
        .then(finish)
        .catch(() => showToast(`Email: ${profile.email}`))
      return
    }
    showToast(`Email: ${profile.email}`)
  }, [showToast])

  const handleOpenPalette = useCallback(() => {
    setSelectedProject(null)
    setIsResumeOpen(false)
    setIsPaletteOpen(true)
  }, [])

  const handleOpenResume = useCallback(() => {
    setIsPaletteOpen(false)
    setSelectedProject(null)
    setIsTerminalOpen(false)
    setIsResumeOpen(true)
  }, [])

  const handleSelectProject = useCallback((project: ProjectItem | null) => {
    if (project) {
      setIsPaletteOpen(false)
      setIsResumeOpen(false)
    }
    setSelectedProject(project)
  }, [])

  // Support #resume hash changes after initial load
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#resume') {
        handleOpenResume()
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [handleOpenResume])

  // Global keyboard shortcuts: Ctrl/Cmd+K for Quick Jump, Ctrl+` for Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsPaletteOpen((prev) => {
          const next = !prev
          if (next) {
            setSelectedProject(null)
            setIsResumeOpen(false)
          }
          return next
        })
      } else if (e.ctrlKey && e.key === '`') {
        e.preventDefault()
        setIsTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Track which section is currently in view for navbar highlight (none when at Hero)
  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection('')
          return
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visible[0]?.target.id
        if (id) {
          setActiveSection(id === 'top' ? '' : id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    const onScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveSection('')
      }
    }

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', onScrollTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollTop)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell min-h-screen bg-[#09090b] text-zinc-100">
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="no-print fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#f0b429]/85"
        />

        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f0b429] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#09090b]"
        >
          Skip to main content
        </a>

        <div className="no-print bg-obsidian-ambient">
          <Navbar
            activeSection={activeSection}
            isTerminalOpen={isTerminalOpen}
            onOpenPalette={handleOpenPalette}
            onToggleTerminal={() => setIsTerminalOpen((prev) => !prev)}
            onOpenResume={handleOpenResume}
          />

          <main id="main-content">
            <Hero
              onOpenResume={handleOpenResume}
              onToggleTerminal={() => setIsTerminalOpen((prev) => !prev)}
              onCopyEmail={handleCopyEmail}
              emailCopied={emailCopied}
            />
            <ProjectsSection onSelectProject={handleSelectProject} />
            <SkillsSection />
            <BackgroundSection onOpenResume={handleOpenResume} />
            <ContactSection
              onCopyEmail={handleCopyEmail}
              emailCopied={emailCopied}
            />
          </main>

          <Footer
            onOpenPalette={handleOpenPalette}
            onToggleTerminal={() => setIsTerminalOpen((prev) => !prev)}
            onOpenResume={handleOpenResume}
          />
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={handleSelectProject}
        />

        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onSelectProject={handleSelectProject}
          onOpenResume={handleOpenResume}
          onToggleTerminal={() => setIsTerminalOpen((prev) => !prev)}
          onCopyEmail={handleCopyEmail}
        />

        <TerminalDrawer
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          onSelectProject={handleSelectProject}
          onOpenResume={handleOpenResume}
          onCopyEmail={handleCopyEmail}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          onNotify={showToast}
        />

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#17171c] px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl"
          >
            <Check className="h-3.5 w-3.5 text-[#f0b429]" aria-hidden="true" />
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  )
}
