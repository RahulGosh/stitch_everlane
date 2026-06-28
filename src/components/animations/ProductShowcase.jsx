import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '@/components/common/ProductCard'

export default function ProductShowcase({ products }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  return (
    <div ref={containerRef} className="relative">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter" style={{ perspective: '1200px' }}>
        {products.map((product, i) => (
          <ProductShowcaseItem
            key={product.id}
            product={product}
            index={i}
            scrollProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  )
}

function ProductShowcaseItem({ product, index, scrollProgress }) {
  // Stagger the entrance — each card starts later
  const delay = index * 0.08
  const start = 0.0 + delay
  const end = 0.35 + delay

  const y = useTransform(scrollProgress, [start, end], [120, 0])
  const opacity = useTransform(scrollProgress, [start, end], [0, 1])
  const rotateX = useTransform(scrollProgress, [start, end], [15, 0])
  const scale = useTransform(scrollProgress, [start, end], [0.88, 1])

  return (
    <motion.div
      style={{
        y,
        opacity,
        rotateX,
        scale,
        transformOrigin: 'center bottom',
      }}
    >
      <ProductCard product={product} />
    </motion.div>
  )
}
