'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Disable only on touch (coarse-pointer) devices or when reduced motion is set.
    // This is more permissive than requiring a fine pointer, so it works reliably
    // across desktop browsers and embedded previews.
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (coarsePointer.matches || reduceMotion.matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.body.classList.add('custom-cursor-active')

    // Target position (actual mouse) and eased position (ring trails behind)
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { ...target }
    let raf = 0
    let visible = false

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        ring.style.opacity = '1'
        // Snap ring to cursor on first appearance to avoid a fly-in from center
        ringPos.x = target.x
        ringPos.y = target.y
      }
      // Dot tracks the pointer instantly
      dot.style.transform = `translate(${target.x}px, ${target.y}px) translate(-50%, -50%)`
      // Enlarge the ring over interactive elements
      const el = (e.target as HTMLElement)?.closest(
        'a, button, [role="button"], input, textarea, label, select',
      )
      ring.classList.toggle('is-active', Boolean(el))
    }

    // Joyful click ripple + a quick dot pop
    const onDown = (e: MouseEvent) => {
      dot.style.scale = '0.6'
      const ripple = document.createElement('div')
      ripple.className = 'cursor-ripple'
      ripple.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      document.body.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove())
    }
    const onUp = () => {
      dot.style.scale = '1'
    }

    const onLeave = () => {
      dot.style.opacity = '0'
      ring.style.opacity = '0'
      visible = false
    }

    const tick = () => {
      // Ease the ring toward the target for a trailing effect
      ringPos.x += (target.x - ringPos.x) * 0.18
      ringPos.y += (target.y - ringPos.y) * 0.18
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }

    // Start hidden; a smooth CSS fade brings the dot in with a joyful pop
    dot.style.opacity = '0'
    ring.style.opacity = '0'
    dot.style.transition =
      'opacity 0.3s ease, scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
