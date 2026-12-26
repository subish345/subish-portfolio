import { FileText, GraduationCap, MapPin, Wrench } from 'lucide-react'
import { profile } from '../data/profile'

interface BackgroundSectionProps {
  onOpenResume: () => void
}

const focusAreas = [
  {
    title: 'Web & Desktop Apps',
    detail:
      'Building clean React + TypeScript interfaces connected to PostgreSQL databases, REST APIs, Docker containers, and lightweight Tauri 2 desktop shells.',
  },
  {
    title: 'Systems & Speed',
    detail:
      'Moving slow Python tasks into compiled Rust (PyO3/Maturin) and working comfortably across Ubuntu, Fedora, Arch Linux, Windows, and Android.',
  },
  {
    title: 'Practical Offline AI',
    detail:
      'Using computer vision and ML tools like YOLO11s, MediaPipe, ONNX Runtime, Whisper, EasyOCR, and SHAP to solve real-world problems locally.',
  },
]

export function BackgroundSection({ onOpenResume }: BackgroundSectionProps) {
  return (
    <section
      id="background"
      className="border-b border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#f0b429]">
              About
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Education &amp; Focus
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#b4b4bc]">
              Self-driven engineering student who enjoys fixing real software
              and hardware problems, learning Linux deeply, and finishing
              useful projects end to end.
            </p>

            <div className="obsidian-card mt-6 rounded-xl p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f0b429]/25 bg-[#f0b429]/[0.08]">
                  <GraduationCap
                    className="h-5 w-5 text-[#f0b429]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="text-base font-bold text-zinc-50">
                    {profile.education.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#f0b429]">
                    {profile.education.institution} (
                    {profile.education.shortInstitution})
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#8f8f99]">
                    {profile.education.focusNote}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#f0b429]" aria-hidden="true" />
                  {profile.location}
                </span>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 font-medium text-zinc-200 transition-colors hover:text-[#f0b429]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Resume
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {focusAreas.map((area, idx) => (
              <div key={area.title} className="obsidian-card rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-[#f0b429]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-50">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#b4b4bc]">
                  {area.detail}
                </p>
              </div>
            ))}

            <div className="flex items-start gap-3.5 rounded-xl border border-[#f0b429]/25 bg-[#f0b429]/[0.05] p-5">
              <Wrench
                className="mt-0.5 h-5 w-5 shrink-0 text-[#f0b429]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Hands-On Debugging
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#b4b4bc]">
                  Comfortable tracking down both software and hardware issues on
                  my own — from Linux setups and broken builds to bugs spanning
                  Python, Rust, SQL, and React.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
