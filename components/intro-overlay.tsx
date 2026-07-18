'use client'

import { useEffect, useState } from 'react'
import { ScanLine } from 'lucide-react'

export function IntroOverlay() {
  const [phase, setPhase] = useState<'show' | 'leaving' | 'done'>('show')

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    // Lock scroll while intro is visible
    document.body.style.overflow = 'hidden'

    const leaveDelay = reduceMotion ? 200 : 1600
    const doneDelay = leaveDelay + 700

    const t1 = window.setTimeout(() => setPhase('leaving'), leaveDelay)
    const t2 = window.setTimeout(() => {
      setPhase('done')
      document.body.style.overflow = ''
    }, doneDelay)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      document.body.style.overflow = ''
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-background transition-opacity duration-700"
      style={{ opacity: phase === 'leaving' ? 0 : 1 }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div
          className="flex items-center gap-3"
          style={{ animation: 'intro-logo-in 0.7s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <ScanLine className="h-7 w-7" aria-hidden="true" />
          </span>
          <span className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            Resume<span className="text-primary">IQ</span>
          </span>
        </div>

        <p
          className="text-sm text-muted-foreground"
          style={{ animation: 'intro-logo-in 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s both' }}
        >
          Analyzing what recruiters really want...
        </p>

        <div className="h-1 w-48 overflow-hidden rounded-full bg-primary/15">
          <div
            className="h-full w-full origin-left rounded-full bg-primary"
            style={{ animation: 'intro-bar 1.5s cubic-bezier(0.65,0,0.35,1) both' }}
          />
        </div>
      </div>
    </div>
  )
}
