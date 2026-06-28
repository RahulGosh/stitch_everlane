import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function TextReveal({ text, className = '' }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.4'],
  })

  const words = text.split(' ')

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        // Each word gets a slice of the overall scroll progress
        const start = i / words.length
        const end = start + 1 / words.length

        return <Word key={i} word={word} range={[start, end]} progress={scrollYProgress} />
      })}
    </p>
  )
}

function Word({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const y = useTransform(progress, range, [6, 0])

  return (
    <motion.span
      style={{ opacity, y }}
      className="mr-[0.3em] inline-block"
    >
      {word}
    </motion.span>
  )
}
