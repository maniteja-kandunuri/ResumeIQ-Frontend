import Link from 'next/link'
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const stats = [
  { value: '2.3M+', label: 'Resumes analyzed' },
  { value: '94%', label: 'Interview rate lift' },
  { value: '4.9/5', label: 'Average rating' },
]

const trustedBy = ['Northwind', 'Acme Corp', 'Lumen', 'Vertex', 'Cobalt']

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* subtle blue radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 0%, oklch(0.92 0.06 255) 0%, transparent 70%)',
        }}
      />
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Powered by advanced resume AI
          </span>

          <h1 className="mt-6 text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Beat the bots. Land the interview with{' '}
            <span className="text-primary">ResumeIQ</span>.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Upload your resume, paste a job description, and get an instant AI
            match score with keyword gaps, ATS checks, and line-by-line
            improvements—so recruiters say yes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href="#analyze" />}
              size="lg"
              className="w-full sm:w-auto"
            >
              Analyze my resume
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="#features" />}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              See how it works
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              No sign-up required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Free first scan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Private & secure
            </span>
          </div>
        </div>

        <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card px-6 py-5 text-center shadow-sm"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-foreground">
                {stat.value}
              </dd>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </dl>

        <div className="mt-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Trusted by candidates hired at
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="font-display text-lg font-semibold text-muted-foreground/70"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
