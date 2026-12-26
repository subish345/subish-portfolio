import { useEffect, useRef, useState } from 'react'
import { FileText, Menu, Search, Terminal, X } from 'lucide-react'
import { profile } from '../data/profile'

interface NavbarProps {
  activeSection: string
  isTerminalOpen: boolean
  onOpenPalette: () => void
  onToggleTerminal: () => void
  onOpenResume: () => void
}

const navLinks = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'background', label: 'About', href: '#background' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export function Navbar({
  activeSection,
  isTerminalOpen,
  onOpenPalette,
  onToggleTerminal,
  onOpenResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('resize', onResize)
    }
  }, [mobileOpen])

  return (
    <header
      ref={headerRef}
      className={`no-print sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#09090b]/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-[#09090b]/60 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
          aria-label="S.P. Subish home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-[#141418] font-mono text-xs font-semibold text-[#f0b429] transition-colors group-hover:border-[#f0b429]/50">
            &gt;_
          </span>
          <span className="hidden font-display sm:inline">
            {profile.name}
          </span>
          <span className="font-mono text-xs font-normal text-zinc-400 sm:hidden">
            {profile.shortBrand}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-zinc-50'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-[#f0b429]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-md border border-white/10 bg-[#121216] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-zinc-100 lg:inline-flex"
            aria-label="Open quick search"
          >
            <Search className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded border border-white/10 bg-[#09090b] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#121216] text-zinc-300 transition-colors hover:border-white/20 hover:text-zinc-100 lg:hidden"
            aria-label="Open quick search"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTerminal}
            aria-pressed={isTerminalOpen}
            aria-label="Toggle interactive terminal"
            title="Toggle terminal (Ctrl+`)"
            className={`hidden h-9 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors sm:inline-flex ${
              isTerminalOpen
                ? 'border-[#f0b429]/50 bg-[#f0b429]/10 text-[#f5d06d]'
                : 'border-white/10 bg-[#121216] text-zinc-300 hover:border-white/20 hover:text-zinc-100'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono">cli</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#121216] text-zinc-200 transition-colors hover:border-white/20 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="border-t border-white/[0.08] bg-[#0b0b0e] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-white/[0.06] text-zinc-50'
                    : 'text-zinc-300 hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onToggleTerminal()
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/12 bg-[#141418] px-3 py-2 text-xs font-medium text-zinc-200"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                Terminal
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenResume()
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-3 py-2 text-xs font-semibold text-[#09090b]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
