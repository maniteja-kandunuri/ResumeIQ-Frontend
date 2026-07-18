'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger delay in ms before the element animates in */
  delay?: number
  /** Parallax strength in px; positive moves up on scroll. 0 disables it. */
  parallax?: number
  as?: ElementType
}

export function Reveal({
  children,
  className,
  delay = 0,
  parallax = 0,
  as,
}: RevealProps) {
  const Tag = (as ?? 'div') as ElementType
  const revealRef = useRef<HTMLElement | null>(null)
  const parallaxRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = revealRef.current
    if (!el) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    // Reveal on scroll into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(() => el.classList.add('is-visible'), delay)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)

    // Parallax drift tied to scroll position (applied to the outer wrapper)
    const wrapper = parallaxRef.current
    let raf = 0
    const onScroll = () => {
      if (raf || !wrapper) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const rect = wrapper.getBoundingClientRect()
        const viewportH = window.innerHeight
        // progress: -1 (below) -> 0 (centered) -> 1 (above)
        const progress =
          (rect.top + rect.height / 2 - viewportH / 2) / viewportH
        const y = -progress * parallax
        wrapper.style.transform = `translateY(${y.toFixed(2)}px)`
      })
    }

    if (parallax && wrapper && !reduceMotion) {
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [delay, parallax])

  const revealEl = (
    <Tag ref={revealRef as never} className={cn('reveal', className)}>
      {children}
    </Tag>
  )

  if (!parallax) return revealEl

  return (
    <div ref={parallaxRef} style={{ willChange: 'transform' }}>
      {revealEl}
    </div>
  )
}
