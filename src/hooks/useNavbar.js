import { useState, useEffect, useRef } from 'react'

export function useNavbar() {
  const [hidden, setHidden] = useState(false)
  const [blurred, setBlurred] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setBlurred(y > 20)
      if (y > 80) {
        if (y > lastY.current + 4) setHidden(true)
        else if (y < lastY.current - 2) setHidden(false)
      } else {
        setHidden(false)
      }
      lastY.current = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { hidden, blurred }
}
