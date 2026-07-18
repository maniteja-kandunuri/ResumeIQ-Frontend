import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Analyzer } from '@/components/analyzer'
import { Features } from '@/components/features'
import { SiteFooter } from '@/components/site-footer'
import { CursorGlow } from '@/components/cursor-glow'
import { IntroOverlay } from '@/components/intro-overlay'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <IntroOverlay />
      <CursorGlow />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Analyzer />
        <Features />
      </main>
      <SiteFooter />
    </div>
  )
}
