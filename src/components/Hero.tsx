import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react'
import headshotUrl from '../assets/headshot.jpg'
import { profile, proofItems } from '../data/profile'

interface HeroProps {
  onOpenResume: () => void
  onToggleTerminal: () => void
  onCopyEmail: () => void
  emailCopied: boolean
}

export function Hero({
  onOpenResume,
  onToggleTerminal,
  onCopyEmail,
  emailCopied,
}: HeroProps) {
  return (
    <section
      id="top"
      className="relative border-b border-white/[0.08] pt-12 pb-14 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left intro */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 rounded-md border border-[#f0b429]/25 bg-[#f0b429]/[0.08] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#f5d06d]">
              {profile.availability}
            </p>

            <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              {profile.name}
            </h1>

            <p className="mt-3 text-lg font-medium tracking-tight text-zinc-200 sm:text-xl">
              <span className="block">{profile.headline}</span>
              <span className="mt-0.5 block text-base font-medium text-[#f0b429] sm:text-lg">
                {profile.subHeadline}
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b4b4bc]">
              {profile.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-[#8f8f99]">
              <MapPin className="h-4 w-4 shrink-0 text-[#f0b429]" aria-hidden="true" />
              <span>{profile.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-white sm:px-5"
              >
                See My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-white/15 bg-[#131317] px-3.5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-[#f0b429]/45 hover:bg-[#19191f] sm:px-4"
              >
                <FileText className="h-4 w-4 text-[#f0b429]" aria-hidden="true" />
                Resume (All 7)
              </button>

              <button
                type="button"
                onClick={onToggleTerminal}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-white/10 bg-transparent px-3.5 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-100"
              >
                <Terminal className="h-3.5 w-3.5 text-[#f0b429]" aria-hidden="true" />
                terminal
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-zinc-50"
              >
                <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-zinc-50"
              >
                <Linkedin className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <div className="inline-flex items-center gap-1.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-zinc-50"
                >
                  <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-6 w-6 items-center justify-center rounded border border-white/10 bg-[#141418] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
                >
                  {emailCopied ? (
                    <Check className="h-3 w-3 text-[#f0b429]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right portrait frame */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-[24rem]"
          >
            <div className="obsidian-card overflow-hidden rounded-xl p-2.5">
              <div className="relative overflow-hidden rounded-lg border border-white/[0.06] bg-[#16161a]">
                <img
                  src={headshotUrl}
                  alt="Portrait headshot of S.P. Subish"
                  width={1254}
                  height={1254}
                  className="aspect-square w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09090b]/60 to-transparent" />
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5 px-0.5 pb-0.5">
                {profile.coreStackRibbon.map((tech) => (
                  <span
                    key={tech}
                    className="whitespace-nowrap rounded border border-white/[0.08] bg-[#0c0c0f] px-2 py-1 font-mono text-[10.5px] text-zinc-300 sm:px-2.5 sm:text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean factual snapshot strip */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:mt-14 lg:grid-cols-4">
          {proofItems.map((item) => (
            <div key={item.label} className="bg-[#0d0d10] px-4 py-4 sm:px-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#8f8f99]">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
