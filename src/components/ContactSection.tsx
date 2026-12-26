import { useRef, useState, type FormEvent } from 'react'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { profile } from '../data/profile'

interface ContactSectionProps {
  onCopyEmail: () => void
  emailCopied: boolean
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error'

export function ContactSection({
  onCopyEmail,
  emailCopied,
}: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [invalidField, setInvalidField] = useState<
    'name' | 'email' | 'message' | null
  >(null)
  const [draftOpened, setDraftOpened] = useState(false)
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const hasWeb3FormsKey = profile.web3formsAccessKey.length > 0

  const buildMailtoHref = () => {
    const cleanSubject =
      subject.trim() || `Hello from ${name.trim() || 'your portfolio'}`
    const bodyLines = [
      message.trim() || 'Hi Subish,',
      '',
      '—',
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Reply-to: ${email.trim()}` : null,
    ].filter(Boolean)
    return `mailto:${profile.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`
  }

  const validateFields = (): boolean => {
    if (!name.trim()) {
      setInvalidField('name')
      setValidationError('Please enter your name.')
      nameRef.current?.focus()
      return false
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.trim())) {
      setInvalidField('email')
      setValidationError('Please enter a valid email address.')
      emailRef.current?.focus()
      return false
    }
    if (message.trim().length < 10) {
      setInvalidField('message')
      setValidationError('Please write a short message (at least 10 characters).')
      messageRef.current?.focus()
      return false
    }
    setInvalidField(null)
    setValidationError(null)
    return true
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError(null)
    setDraftOpened(false)

    if (!validateFields()) return

    if (!hasWeb3FormsKey) {
      setDraftOpened(true)
      window.location.href = buildMailtoHref()
      return
    }

    setSubmitState('submitting')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: profile.web3formsAccessKey,
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || `Portfolio message from ${name.trim()}`,
          message: message.trim(),
          from_name: 'S.P. Subish Portfolio',
          botcheck,
        }),
      })

      const data = (await response.json()) as {
        success?: boolean
        message?: string
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Could not send right now. Please use email instead.'
        )
      }

      setSubmitState('sent')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch (err) {
      setSubmitState('error')
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while sending message.'
      )
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#f0b429]">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#b4b4bc]">
              Available for internships, junior developer roles, and useful
              collaborations — remote or willing to relocate.
            </p>

            <div className="mt-6 space-y-3">
              <div className="obsidian-card flex items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#f0b429]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#8f8f99]">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-sm font-medium text-zinc-100 hover:text-[#f0b429]"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/12 bg-[#0b0b0e] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#f0b429]/50 hover:text-zinc-50"
                >
                  {emailCopied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#f0b429]"
                        aria-hidden="true"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="obsidian-card flex items-center gap-3 rounded-xl p-4"
              >
                <Linkedin
                  className="h-4 w-4 shrink-0 text-[#f0b429]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#8f8f99]">
                    LinkedIn
                  </p>
                  <p className="truncate text-sm font-medium text-zinc-100">
                    {profile.linkedinHandle}
                  </p>
                </div>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="obsidian-card flex items-center gap-3 rounded-xl p-4"
              >
                <Github
                  className="h-4 w-4 shrink-0 text-[#f0b429]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#8f8f99]">GitHub</p>
                  <p className="truncate text-sm font-medium text-zinc-100">
                    {profile.githubHandle}
                  </p>
                </div>
              </a>

              <div className="obsidian-card flex items-start gap-3 rounded-xl p-4">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#f0b429]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] text-[#8f8f99]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-zinc-200">
                    {profile.locationLine}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="obsidian-card rounded-xl p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-50">
                    Send a Message
                  </h3>
                  <p className="mt-0.5 text-xs text-[#8f8f99]">
                    {hasWeb3FormsKey
                      ? `Sent directly to ${profile.email}.`
                      : `Opens your email app with a ready draft to ${profile.email}.`}
                  </p>
                </div>
                <span className="rounded border border-white/12 bg-[#17171c] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {hasWeb3FormsKey ? 'Direct send' : 'Email draft'}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Name
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={invalidField === 'name'}
                      aria-describedby={
                        invalidField === 'name'
                          ? 'contact-validation-error'
                          : undefined
                      }
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (invalidField === 'name') {
                          setInvalidField(null)
                          setValidationError(null)
                        }
                      }}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#09090b] px-3 py-2 text-sm text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none focus:ring-1 focus:ring-[#f0b429]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-invalid={invalidField === 'email'}
                      aria-describedby={
                        invalidField === 'email'
                          ? 'contact-validation-error'
                          : undefined
                      }
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (invalidField === 'email') {
                          setInvalidField(null)
                          setValidationError(null)
                        }
                      }}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#09090b] px-3 py-2 text-sm text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none focus:ring-1 focus:ring-[#f0b429]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Subject <span className="text-[#8f8f99]">(optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship, role, or project idea"
                    className="mt-1.5 w-full rounded-md border border-white/12 bg-[#09090b] px-3 py-2 text-sm text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none focus:ring-1 focus:ring-[#f0b429]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    aria-invalid={invalidField === 'message'}
                    aria-describedby={
                      invalidField === 'message'
                        ? 'contact-validation-error'
                        : undefined
                    }
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value)
                      if (invalidField === 'message') {
                        setInvalidField(null)
                        setValidationError(null)
                      }
                    }}
                    placeholder="Write a quick message..."
                    className="mt-1.5 w-full resize-y rounded-md border border-white/12 bg-[#09090b] px-3 py-2 text-sm text-zinc-100 placeholder:text-[#8f8f99] focus:border-[#f0b429] focus:outline-none focus:ring-1 focus:ring-[#f0b429]"
                  />
                </div>

                {validationError && (
                  <p
                    id="contact-validation-error"
                    role="alert"
                    className="rounded-md border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs text-rose-200"
                  >
                    {validationError}
                  </p>
                )}

                {draftOpened && (
                  <p
                    role="status"
                    className="rounded-md border border-[#f0b429]/30 bg-[#f0b429]/10 px-3 py-2 text-xs text-[#f5d06d]"
                  >
                    Email draft opened. If your email app did not launch, copy{' '}
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      className="font-semibold underline underline-offset-2"
                    >
                      {profile.email}
                    </button>{' '}
                    directly.
                  </p>
                )}

                {submitState === 'sent' && (
                  <p
                    role="status"
                    className="rounded-md border border-[#f0b429]/30 bg-[#f0b429]/10 px-3 py-2 text-xs text-[#f5d06d]"
                  >
                    Message sent. Thanks for reaching out!
                  </p>
                )}

                {submitState === 'error' && submitError && (
                  <div
                    role="alert"
                    className="rounded-md border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs text-rose-200"
                  >
                    <p>{submitError}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-1 inline-block font-semibold text-[#f0b429] underline"
                    >
                      Open in email app instead
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {hasWeb3FormsKey ? (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                      </>
                    ) : (
                      <>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Open Email Draft
                      </>
                    )}
                  </button>

                  {hasWeb3FormsKey && (
                    <a
                      href={buildMailtoHref()}
                      className="text-xs text-zinc-400 underline underline-offset-4 transition-colors hover:text-zinc-200"
                    >
                      Or use email app
                    </a>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
