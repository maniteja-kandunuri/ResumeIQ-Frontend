import {
  Gauge,
  ScanSearch,
  ListChecks,
  ShieldCheck,
  FileSearch,
  Zap,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const features = [
  {
    icon: Gauge,
    title: 'Instant match score',
    description:
      'See exactly how well your resume fits the role with a 0–100 score you can improve in real time.',
  },
  {
    icon: ScanSearch,
    title: 'Keyword gap analysis',
    description:
      'Spot the skills and phrases recruiters search for that are missing from your resume.',
  },
  {
    icon: ShieldCheck,
    title: 'ATS compatibility',
    description:
      'Ensure your formatting passes applicant tracking systems before a human ever reads it.',
  },
  {
    icon: ListChecks,
    title: 'Actionable rewrites',
    description:
      'Get specific, line-level suggestions that turn weak bullets into measurable achievements.',
  },
  {
    icon: FileSearch,
    title: 'Role-aware tailoring',
    description:
      'Every analysis is tuned to the exact job description you paste—no generic advice.',
  },
  {
    icon: Zap,
    title: 'Results in seconds',
    description:
      'No waiting rooms or long forms. Upload, paste, and analyze in under ten seconds.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why ResumeIQ
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to get past the filter
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            ResumeIQ combines ATS insights, keyword intelligence, and expert
            rewrite guidance into one fast, private tool.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal
              key={feature.title}
              delay={(i % 3) * 120}
              parallax={12 + (i % 3) * 6}
              className="h-full"
            >
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
