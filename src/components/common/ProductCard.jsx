import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useCart } from '@/contexts/CartContext'
import WishlistButton from './WishlistButton'

export default function ProductCard({ product, className = '' }) {
  const { addItem } = useCart()
  const [selectedColor, setSelectedColor] = useState(0)
  const cardRef = useRef(null)

  // 3D tilt motion values
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const cardScale = useMotionValue(1)

  const springConfig = { damping: 20, stiffness: 300 }
  const springRotateX = useSpring(rotateX, springConfig)
  const springRotateY = useSpring(rotateY, springConfig)
  const springScale = useSpring(cardScale, { damping: 25, stiffness: 400 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    // Normalize mouse position to -1..1
    const normalX = (e.clientX - centerX) / (rect.width / 2)
    const normalY = (e.clientY - centerY) / (rect.height / 2)

    // Max 6 degrees rotation
    rotateX.set(-normalY * 6)
    rotateY.set(normalX * 6)
    cardScale.set(1.02)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    cardScale.set(1)
  }

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({ ...product, size: 'M', quantity: 1 })
  }

  return (
    <motion.div
      ref={cardRef}
      className={`product-card group ${className}`}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        scale: springScale,
        transformPerspective: 1200,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image container */}
        <div className="relative overflow-hidden mb-4 aspect-[3/4] bg-surface-container">
          <img
            src={product.image}
            alt={product.alt || product.name}
            className="product-img w-full h-full object-cover"
            loading="lazy"
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 px-2 py-1 font-label-caps text-[9px] uppercase tracking-wider ${
                product.badge === 'New' || product.badge === 'New Arrival'
                  ? 'bg-sale-red text-white'
                  : 'bg-white text-primary'
              }`}
            >
              {product.badge}
            </span>
          )}

          {/* Wishlist button */}
          <div className="wishlist-btn">
            <WishlistButton product={product} />
          </div>

          {/* Quick add */}
          <div className="quick-view-btn" onClick={handleQuickAdd}>
            Quick Add — M
          </div>
        </div>

        {/* Info */}
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="font-body-md font-semibold text-sm mb-1 group-hover:underline underline-offset-2 transition-all">
              {product.name}
            </h3>
            <p className="text-secondary text-xs">{product.color}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-price-tag text-price-tag">${product.price}</p>
          </div>
        </div>

        {/* Color swatches */}
        {product.colors && product.colors.length > 1 && (
          <div className="flex gap-1.5 mt-3">
            {product.colors.map((hex, i) => (
              <button
                key={i}
                onClick={(e) => { e.preventDefault(); setSelectedColor(i) }}
                className={`w-3 h-3 rounded-full border transition-all ${
                  selectedColor === i ? 'ring-1 ring-offset-1 ring-primary border-outline' : 'border-outline'
                }`}
                style={{ backgroundColor: hex }}
                aria-label={`Color option ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mt-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="material-symbols-outlined text-[12px]"
                  style={{
                    fontVariationSettings: `'FILL' ${star <= Math.round(product.rating) ? 1 : 0}`,
                    lineHeight: 1,
                  }}
                >
                  star
                </span>
              ))}
            </div>
            <span className="text-[10px] text-secondary">({product.reviews})</span>
          </div>
        )}
      </Link>
    </motion.div>
  )
}

