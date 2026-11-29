import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from './useMotion'

// Counts the leading number of a label up from zero when it scrolls in: "7 dní" goes 0 → 7.
// Labels that do not start with a plain number ("24/7") are shown as they are.
export function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const match = /^(\d+)(?![\d/])(.*)$/s.exec(value)
  const target = match ? Number(match[1]) : 0
  const [shown, setShown] = useState(match && !reducedMotion() && typeof IntersectionObserver !== 'undefined' ? 0 : target)
  const node = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!match || shown === target || !node.current) return
    let frame = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        setShown(Math.round(target * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(node.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])
  if (!match) return <>{value}</>
  return <span ref={node}><span aria-hidden="true"><span className="tabular-nums">{shown}</span>{match[2]}</span><span className="sr-only">{value}</span></span>
}
