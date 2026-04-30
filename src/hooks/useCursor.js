import { useEffect, useRef } from 'react'

export function useCursor() {
  const cursorRef = useRef(null)
  const pos = useRef({ cx: 0, cy: 0, tx: 0, ty: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const onMove = (e) => {
      pos.current.tx = e.clientX
      pos.current.ty = e.clientY
    }

    const loop = () => {
      const p = pos.current
      p.cx += (p.tx - p.cx) * 0.18
      p.cy += (p.ty - p.cy) * 0.18
      cursor.style.transform = `translate(${p.cx}px, ${p.cy}px) translate(-50%, -50%)`
      rafRef.current = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(loop)

    const hoverEls = document.querySelectorAll('a, button, .work-item, .skill-card')
    const addHover = () => cursor.classList.add('hover')
    const removeHover = () => cursor.classList.remove('hover')

    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
      hoverEls.forEach(el => {
        el.removeEventListener('mouseenter', addHover)
        el.removeEventListener('mouseleave', removeHover)
      })
    }
  }, [])

  return cursorRef
}
