import { Code2, Cpu, Globe, Layers, ShieldCheck } from 'lucide-react'
import { profile } from '../data/profile'
import { skillTiers, type SkillTier } from '../data/skills'

const tierMeta: Record<
  SkillTier['id'],
  {
    accentText: string
    borderAccent: string
    chipHover: string
    Icon: typeof Code2
  }
> = {
  core: {
    accentText: 'text-[#f0b429]',
    borderAccent: 'border-[#f0b429]/25',
    chipHover: 'hover:border-[#f0b429]/45',
    Icon: Code2,
  },
  proficient: {
    accentText: 'text-zinc-200',
    borderAccent: 'border-white/[0.12]',
    chipHover: 'hover:border-white/30',
    Icon: Layers,
  },
  exploring: {
    accentText: 'text-zinc-400',
    borderAccent: 'border-white/[0.08]',
    chipHover: 'hover:border-white/25',
    Icon: Cpu,
  },
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#f0b429]">
            Tools &amp; Languages
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Honest Skill Levels
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#b4b4bc]">
            Grouped by how often I actually use them — no made-up percentages or
            star ratings. Every tool listed here appears in real projects or
            coursework.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {skillTiers.map((tier) => {
            const meta = tierMeta[tier.id]
            const Icon = meta.Icon
            return (
              <div
                key={tier.id}
                className={`obsidian-card flex flex-col rounded-xl border p-5 sm:p-6 ${meta.borderAccent}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-[#0b0b0e]">
                      <Icon
                        className={`h-4 w-4 ${meta.accentText}`}
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="text-lg font-bold text-zinc-50">
                      {tier.title}
                    </h3>
                  </div>
                  <span
                    className={`rounded border border-white/[0.08] bg-[#0b0b0e] px-2 py-0.5 font-mono text-[10px] ${meta.accentText}`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#8f8f99]">
                  {tier.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {tier.items.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-md border border-white/[0.09] bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-xs text-zinc-200 transition-colors ${meta.chipHover}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="obsidian-card rounded-xl p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
              <ShieldCheck
                className="h-4 w-4 text-[#f0b429]"
                aria-hidden="true"
              />
              How I Work
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {profile.strengths.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/[0.08] bg-[#0b0b0e] px-2.5 py-1 text-xs text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="obsidian-card rounded-xl p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
              <Globe className="h-4 w-4 text-[#f0b429]" aria-hidden="true" />
              Systems &amp; Spoken Languages
            </h3>
            <div className="mt-3.5 space-y-2.5 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#8f8f99]">OS:</span>
                {profile.operatingSystems.map((os) => (
                  <span
                    key={os}
                    className="rounded border border-white/[0.08] bg-[#0b0b0e] px-2 py-0.5 font-mono text-xs text-zinc-200"
                  >
                    {os}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#8f8f99]">
                  Languages:
                </span>
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded border border-white/[0.08] bg-[#0b0b0e] px-2 py-0.5 text-xs text-zinc-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
