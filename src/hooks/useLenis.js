import { useEffect } from 'react'

export function useLenis() {
  useEffect(() => {
    let lenis

    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis')
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smooth: true,
          smoothTouch: false,
        })

        function raf(time) {
          lenis.raf(time)
          requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)
      } catch (e) {
        // Lenis not available, fallback to native scroll
      }
    }

    initLenis()

    return () => {
      if (lenis) lenis.destroy()
    }
  }, [])
}
