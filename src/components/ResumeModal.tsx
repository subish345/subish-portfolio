import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Copy,
  Download,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { profile } from '../data/profile'
import { allProjects } from '../data/projects'
import { skillTiers } from '../data/skills'

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
  onNotify: (message: string) => void
}

const STORAGE_PHONE_KEY = 'subish_resume_phone'
const STORAGE_GRAD_KEY = 'subish_resume_grad_year'
const STORAGE_CGPA_KEY = 'subish_resume_cgpa'

function readLocal(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

function writeLocal(key: string, value: string): void {
  try {
    if (value.trim()) {
      window.localStorage.setItem(key, value)
    } else {
      window.localStorage.removeItem(key)
    }
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function ResumeModal({ isOpen, onClose, onNotify }: ResumeModalProps) {
  const [includePhone, setIncludePhone] = useState(false)
  const [phoneValue, setPhoneValue] = useState(() => readLocal(STORAGE_PHONE_KEY))
  const [gradYear, setGradYear] = useState(() => readLocal(STORAGE_GRAD_KEY))
  const [cgpa, setCgpa] = useState(() => readLocal(STORAGE_CGPA_KEY))
  const [showCustomize, setShowCustomize] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    allProjects.map((p) => p.id)
  )
  const [copiedText, setCopiedText] = useState(false)

  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isOpen) return
    triggerRef.current = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      triggerRef.current?.focus?.()
    }
  }, [isOpen, onClose])

  const includedProjects = useMemo(
    () => allProjects.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  )

  const toggleProject = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev
        return prev.filter((item) => item !== id)
      }
      return [...prev, id]
    })
  }

  const hasCustomizations =
    (includePhone && Boolean(phoneValue.trim())) ||
    Boolean(gradYear.trim()) ||
    Boolean(cgpa.trim()) ||
    selectedIds.length < allProjects.length

  const contactEntries: Array<{ id: string; text: string; href?: string }> = [
    { id: 'email', text: profile.email, href: `mailto:${profile.email}` },
    ...(includePhone && phoneValue.trim()
      ? [{ id: 'phone', text: phoneValue.trim() }]
      : []),
    { id: 'location', text: profile.location },
    { id: 'github', text: profile.githubHandle, href: profile.githubUrl },
    { id: 'linkedin', text: profile.linkedinHandle, href: profile.linkedinUrl },
  ]
  const contactItems = contactEntries.map((item) => item.text)

  const educationMeta = [
    gradYear.trim() || null,
    cgpa.trim() ? `CGPA: ${cgpa.trim()}` : null,
  ].filter((v): v is string => Boolean(v))

  const handleCopyPlainText = () => {
    const lines = [
      profile.name,
      `${profile.headline} — ${profile.subHeadline}`,
      contactItems.join(' | '),
      '',
      'SUMMARY',
      `${profile.resumeSummary} ${profile.availability}.`,
      '',
      'EDUCATION',
      `${profile.education.degree} — ${profile.education.institution} (${profile.education.shortInstitution})${educationMeta.length > 0 ? ` | ${educationMeta.join(' · ')}` : ''}`,
      '',
      `PROJECTS (${includedProjects.length})`,
      ...includedProjects.flatMap((p) => [
        `${p.title} [${p.resumeTag}]${p.sourceStatus === 'public' ? ` — ${p.repoUrl}` : ' — Source & APK not public yet'}`,
        `- ${p.resumeBullet}`,
      ]),
      '',
      'TECHNICAL SKILLS',
      ...skillTiers.map((tier) => `${tier.title}: ${tier.items.join(', ')}`),
      `Operating Systems: ${profile.operatingSystems.join(', ')}`,
      '',
      'STRENGTHS & LANGUAGES',
      `Strengths: ${profile.strengths.join(', ')}`,
      `Languages: ${profile.languages.join(', ')}`,
    ]

    const plainText = lines.join('\n')
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(plainText)
        .then(() => {
          setCopiedText(true)
          onNotify('Copied plain-text ATS resume')
          window.setTimeout(() => setCopiedText(false), 2000)
        })
        .catch(() => onNotify('Could not access clipboard'))
      return
    }
    onNotify('Clipboard copy is not available in this browser')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          ref={dialogRef}
          className="print-only-root fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          {/* Toolbar (hidden on print) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="no-print border-b border-white/[0.08] bg-[#101013] px-4 py-3 sm:px-6"
          >
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-sm font-bold text-zinc-50"
                >
                  Resume — All {includedProjects.length} of {allProjects.length}{' '}
                  Projects
                </h2>
                <p className="text-xs text-[#8f8f99]">
                  Clean single-page A4 ATS format. Print to PDF or copy plain
                  text.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowCustomize((prev) => !prev)}
                  aria-expanded={showCustomize}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    showCustomize
                      ? 'border-[#f0b429]/50 bg-[#f0b429]/10 text-[#f5d06d]'
                      : 'border-white/12 bg-[#16161b] text-zinc-200 hover:border-white/25'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Customize
                  {hasCustomizations && (
                    <span className="rounded bg-[#f0b429]/20 px-1 font-mono text-[10px] text-[#f5d06d]">
                      on
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyPlainText}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#16161b] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-zinc-50"
                >
                  {copiedText ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#f0b429]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Text
                    </>
                  )}
                </button>

                {profile.customResumePdfPath && (
                  <a
                    href={profile.customResumePdfPath}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#16161b] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-[#16161b] text-zinc-300 transition-colors hover:border-white/30 hover:text-zinc-50"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {showCustomize && (
              <div className="mx-auto mt-3 max-w-4xl space-y-3 border-t border-white/[0.08] pt-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-zinc-200">
                    <input
                      type="checkbox"
                      checked={includePhone}
                      onChange={(e) => setIncludePhone(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#f0b429]"
                    />
                    Include phone (private, browser only)
                  </label>

                  {includePhone && (
                    <input
                      type="tel"
                      aria-label="Phone number for printed resume"
                      value={phoneValue}
                      onChange={(e) => {
                        setPhoneValue(e.target.value)
                        writeLocal(STORAGE_PHONE_KEY, e.target.value)
                      }}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-40 rounded border border-white/15 bg-[#09090b] px-2 py-1 font-mono text-xs text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none"
                    />
                  )}

                  <label className="inline-flex items-center gap-1.5 text-zinc-300">
                    <span>Year:</span>
                    <input
                      type="text"
                      value={gradYear}
                      onChange={(e) => {
                        setGradYear(e.target.value)
                        writeLocal(STORAGE_GRAD_KEY, e.target.value)
                      }}
                      placeholder="optional"
                      className="w-24 rounded border border-white/15 bg-[#09090b] px-2 py-1 text-xs text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none"
                    />
                  </label>

                  <label className="inline-flex items-center gap-1.5 text-zinc-300">
                    <span>CGPA:</span>
                    <input
                      type="text"
                      value={cgpa}
                      onChange={(e) => {
                        setCgpa(e.target.value)
                        writeLocal(STORAGE_CGPA_KEY, e.target.value)
                      }}
                      placeholder="optional"
                      className="w-20 rounded border border-white/15 bg-[#09090b] px-2 py-1 text-xs text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-zinc-300">Projects shown:</span>
                  {allProjects.map((proj) => {
                    const active = selectedIds.includes(proj.id)
                    const isLast = active && selectedIds.length === 1
                    const shortLabel =
                      proj.id === 'whatsapp-notifier'
                        ? 'WhatsApp Notifier'
                        : proj.title.split(' ')[0]
                    return (
                      <label
                        key={proj.id}
                        title={
                          isLast
                            ? 'Keep at least one project selected'
                            : undefined
                        }
                        className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 transition-colors ${
                          isLast
                            ? 'cursor-not-allowed border-[#f0b429]/40 bg-[#f0b429]/10 text-zinc-100 opacity-85'
                            : active
                              ? 'cursor-pointer border-[#f0b429]/40 bg-[#f0b429]/10 text-zinc-100'
                              : 'cursor-pointer border-white/10 bg-[#09090b] text-zinc-400'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={active}
                          disabled={isLast}
                          onChange={() => toggleProject(proj.id)}
                          className="h-3 w-3 accent-[#f0b429] disabled:cursor-not-allowed"
                        />
                        {shortLabel}
                      </label>
                    )
                  })}
                  {selectedIds.length < allProjects.length && (
                    <button
                      type="button"
                      onClick={() => setSelectedIds(allProjects.map((p) => p.id))}
                      className="inline-flex items-center gap-1 px-2 py-1 text-[#f0b429] hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      All 7
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Paper preview container */}
          <div className="subtle-scrollbar flex-1 overflow-y-auto p-4 sm:p-7 print:overflow-visible print:p-0">
            <motion.article
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="resume-sheet mx-auto max-w-[210mm] rounded-md bg-white px-6 py-6 text-zinc-950 shadow-2xl sm:px-9 sm:py-7"
              style={{
                fontFamily:
                  "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
              }}
            >
              {/* Header */}
              <header className="border-b-2 border-zinc-950 pb-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 className="text-[22px] font-bold tracking-tight text-zinc-950">
                    {profile.name}
                  </h1>
                  <p className="text-[11px] font-medium text-zinc-700">
                    {profile.availability}
                  </p>
                </div>
                <p className="mt-0.5 text-[12px] font-medium text-zinc-700">
                  {profile.headline} — {profile.subHeadline}
                </p>
                <div className="mt-1.5 -mx-1 -my-1 overflow-hidden px-1 py-1">
                  <ul
                    aria-label="Contact information"
                    className="-ml-[11px] flex flex-wrap items-center gap-y-0.5 text-[9.5px] leading-[1.3] text-zinc-700 print:text-[7.8pt] print:leading-[1.25]"
                  >
                    {contactEntries.map((item) => (
                      <li
                        key={item.id}
                        className="ml-[5px] whitespace-nowrap border-l border-zinc-400 pl-[5px]"
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-zinc-700 underline-offset-2 hover:underline focus-visible:outline-offset-1"
                          >
                            {item.text}
                          </a>
                        ) : (
                          <span>{item.text}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </header>

              {/* Summary */}
              <section className="resume-section mt-4">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-950">
                  Summary
                </h2>
                <p className="mt-1.5 text-[10.5px] leading-[1.45] text-zinc-800">
                  {profile.resumeSummary}
                </p>
              </section>

              {/* Unified Projects section — ALL 7 projects clearly & concisely */}
              <section className="resume-section mt-4">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-950">
                  Projects ({includedProjects.length})
                </h2>
                <div className="mt-2 space-y-2.5">
                  {includedProjects.map((project) => (
                    <div key={project.id} className="resume-entry text-[10.5px]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                        <p className="font-semibold text-zinc-950">
                          {project.title}{' '}
                          <span className="font-normal text-zinc-600">
                            · {project.resumeTag}
                          </span>
                        </p>
                        {project.sourceStatus === 'public' ? (
                          <a
                            href={project.repoUrl}
                            className="text-[9.5px] text-zinc-600 underline"
                          >
                            {project.repoLabel}
                          </a>
                        ) : (
                          <span className="text-[9.5px] text-zinc-500">
                            Source &amp; APK not public yet
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 leading-[1.4] text-zinc-800">
                        {project.resumeBullet}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section className="resume-section mt-4">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-950">
                  Technical Skills
                </h2>
                <div className="mt-1.5 space-y-1 text-[10.25px] leading-[1.42] text-zinc-800">
                  {skillTiers.map((tier) => (
                    <p key={tier.id}>
                      <span className="font-semibold text-zinc-950">
                        {tier.title}:
                      </span>{' '}
                      {tier.items.join(', ')}
                    </p>
                  ))}
                  <p>
                    <span className="font-semibold text-zinc-950">
                      Operating Systems:
                    </span>{' '}
                    {profile.operatingSystems.join(', ')}
                  </p>
                </div>
              </section>

              {/* Education */}
              <section className="resume-section mt-4">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-950">
                  Education
                </h2>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 text-[10.5px]">
                  <p className="text-zinc-800">
                    <span className="font-semibold text-zinc-950">
                      {profile.education.degree}
                    </span>
                    , {profile.education.institution} (
                    {profile.education.shortInstitution})
                  </p>
                  {educationMeta.length > 0 && (
                    <p className="font-medium text-zinc-700">
                      {educationMeta.join(' · ')}
                    </p>
                  )}
                </div>
              </section>

              {/* Strengths & Languages */}
              <section className="resume-section mt-4">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-950">
                  Strengths &amp; Languages
                </h2>
                <div className="mt-1.5 space-y-1 text-[10.25px] leading-[1.42] text-zinc-800">
                  <p>
                    <span className="font-semibold text-zinc-950">
                      Strengths:
                    </span>{' '}
                    {profile.strengths.join(', ')}
                  </p>
                  <p>
                    <span className="font-semibold text-zinc-950">
                      Languages:
                    </span>{' '}
                    {profile.languages.join(', ')}
                  </p>
                </div>
              </section>
            </motion.article>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
