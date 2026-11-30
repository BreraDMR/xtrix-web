import { useEffect, useState, type RefObject } from 'react'

export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Marks every [data-reveal] inside the root with .is-in once it scrolls into view. New nodes
// (a switched tab, another language) are picked up too. Without IntersectionObserver - or with
// reduced motion - everything is shown straight away.
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = root.current
    if (!element) return
    const showAll = () => element.querySelectorAll('[data-reveal]').forEach(node => node.classList.add('is-in'))
    if (typeof IntersectionObserver === 'undefined' || reducedMotion()) {
      showAll()
      const mutations = typeof MutationObserver === 'undefined' ? null : new MutationObserver(showAll)
      mutations?.observe(element, { childList: true, subtree: true })
      return () => mutations?.disconnect()
    }
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        io.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    const scan = () => element.querySelectorAll('[data-reveal]:not(.is-in)').forEach(node => {
      if (seen.has(node)) return
      seen.add(node)
      io.observe(node)
    })
    scan()
    const mutations = new MutationObserver(scan)
    mutations.observe(element, { childList: true, subtree: true })
    return () => { io.disconnect(); mutations.disconnect() }
  }, [root])
}

// true once the page has scrolled past a few pixels - the header tightens up then
export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [offset])
  return scrolled
}
