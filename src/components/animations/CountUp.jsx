import { useRef, useEffect, useState } from 'react'
import { useInView, useMotionValue, animate } from 'framer-motion'

export default function CountUp({ target, suffix = '', prefix = '', duration = 2 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState('0')
  const motionValue = useMotionValue(0)

  useEffect(() => {
    if (!isInView) return

    // Parse numeric value from target
    const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''))
    if (isNaN(numericTarget)) {
      setDisplay(target)
      return
    }

    const controls = animate(motionValue, numericTarget, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        // Keep decimals if target has them
        const hasDecimal = target.includes('.')
        setDisplay(hasDecimal ? value.toFixed(1) : Math.round(value).toString())
      },
    })

    return () => controls.stop()
  }, [isInView, target, duration, motionValue])

  // Extract non-numeric parts from the target for display
  const nonNumericSuffix = target.replace(/[0-9.]/g, '')

  return (
    <span ref={ref}>
      {prefix}{display}{nonNumericSuffix || suffix}
    </span>
  )
}
