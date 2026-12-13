import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .brutal-card, .skill-badge'

export default function CustomCursor() {
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches)
    }

    updateEnabled()
    pointerQuery.addEventListener('change', updateEnabled)
    motionQuery.addEventListener('change', updateEnabled)

    return () => {
      pointerQuery.removeEventListener('change', updateEnabled)
      motionQuery.removeEventListener('change', updateEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const ring = ringRef.current
    if (!ring) return undefined

    let visible = false
    const moveEventName = 'onpointerrawupdate' in window ? 'pointerrawupdate' : 'pointermove'

    const onMove = (event) => {
      ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      if (!visible) {
        visible = true
        ring.classList.add('is-visible')
      }
    }

    const onPointerOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null
      ring.classList.toggle('is-hovering', Boolean(target))
    }

    const onPointerDown = () => {
      ring.classList.add('is-clicking')
    }

    const onPointerUp = () => {
      ring.classList.remove('is-clicking')
    }

    const onMouseLeave = () => {
      visible = false
      ring.classList.remove('is-visible')
    }

    window.addEventListener(moveEventName, onMove, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      window.removeEventListener(moveEventName, onMove)
      document.removeEventListener('pointerover', onPointerOver)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true">
      <span className="custom-cursor-ring-inner" />
    </div>
  )
}
