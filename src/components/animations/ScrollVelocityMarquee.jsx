import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useAnimationFrame } from 'framer-motion'
import { useState } from 'react'

export default function ScrollVelocityMarquee({
  children,
  baseVelocity = -1,
  className = '',
}) {
  const baseX = useRef(0)
  const [repetitions] = useState(4)
  const scrollRef = useRef(null)

  const { scrollY } = useScroll()
  const scrollVelocity = useSpring(0, { damping: 50, stiffness: 400 })

  const x = useRef(0)
  const [xVal, setXVal] = useState(0)

  // Track scroll velocity
  const prevScroll = useRef(0)
  useAnimationFrame((_, delta) => {
    const currentScroll = scrollY.get()
    const velocity = (currentScroll - prevScroll.current) / (delta / 1000)
    prevScroll.current = currentScroll

    // Modulate base velocity by scroll speed
    const velocityFactor = 1 + Math.min(Math.abs(velocity) * 0.002, 4)
    const direction = velocity > 0 ? 1 : -1

    x.current += baseVelocity * velocityFactor * (delta / 16)

    // Reset seamlessly when half is scrolled
    if (x.current <= -50) x.current = 0
    if (x.current >= 0 && baseVelocity > 0) x.current = -50

    setXVal(x.current)
  })

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        style={{ x: `${xVal}%` }}
      >
        {Array.from({ length: repetitions }).map((_, i) => (
          <span key={i} className="inline-block mr-16">
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
