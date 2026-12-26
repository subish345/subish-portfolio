import { ArrowUp, Search, Terminal } from 'lucide-react'
import { profile } from '../data/profile'

interface FooterProps {
  onOpenPalette: () => void
  onToggleTerminal: () => void
  onOpenResume: () => void
}

export function Footer({
  onOpenPalette,
  onToggleTerminal,
  onOpenResume,
}: FooterProps) {
  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#060608] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-zinc-100">
            {profile.name}
          </p>
          <p className="mt-0.5 text-xs text-[#8f8f99]">
            Fast, lightweight site built with React, TypeScript, Vite &amp;
            Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#101013] px-2.5 py-1.5 font-mono text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-50"
          >
            <Search className="h-3 w-3" aria-hidden="true" />
            Ctrl+K
          </button>
          <button
            type="button"
            onClick={onToggleTerminal}
            className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-[#101013] px-2.5 py-1.5 font-mono text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-50"
          >
            <Terminal className="h-3 w-3" aria-hidden="true" />
            Terminal
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="text-zinc-300 transition-colors hover:text-[#f0b429]"
          >
            Resume
          </button>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-[#f0b429]"
          >
            Top
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
