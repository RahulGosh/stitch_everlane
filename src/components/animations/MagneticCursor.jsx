import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isImage, setIsImage] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 }
  const ringX = useSpring(cursorX, springConfig)
  const ringY = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Only show on desktop
    if (window.innerWidth < 768) return

    const moveCursor = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleEnter = (e) => {
      const tag = e.target.tagName.toLowerCase()
      const role = e.target.getAttribute('role')
      const isInteractive = ['a', 'button', 'input', 'label', 'select', 'textarea'].includes(tag)
        || role === 'button'
        || e.target.closest('a, button, [role="button"]')

      if (tag === 'img' || e.target.closest('.product-card')) {
        setIsImage(true)
        setIsHovering(false)
      } else if (isInteractive) {
        setIsHovering(true)
        setIsImage(false)
      }
    }

    const handleLeave = () => {
      setIsHovering(false)
      setIsImage(false)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleEnter)
    document.addEventListener('mouseout', handleLeave)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleEnter)
      document.removeEventListener('mouseout', handleLeave)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 48 : isImage ? 64 : 8,
          height: isHovering ? 48 : isImage ? 64 : 8,
          opacity: isVisible ? (isHovering ? 0.6 : 1) : 0,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="w-full h-full rounded-full bg-white" />
        {isImage && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-black uppercase tracking-wider"
          >
            View
          </motion.span>
        )}
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998] rounded-full border"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: 'rgba(255,255,255,0.3)',
        }}
        animate={{
          width: isHovering ? 0 : isImage ? 0 : 36,
          height: isHovering ? 0 : isImage ? 0 : 36,
          opacity: isVisible ? (isHovering || isImage ? 0 : 0.6) : 0,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
    </>
  )
}
