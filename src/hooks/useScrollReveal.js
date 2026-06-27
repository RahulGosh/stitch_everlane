import { useEffect, useRef } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersRM = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersRM) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.dataset.revealed = 'true'
          observer.unobserve(entry.target)
        }
      },
      { threshold: options.threshold || 0.07, rootMargin: options.rootMargin || '0px 0px -48px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])

  return ref
}
