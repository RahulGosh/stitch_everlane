import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useWishlist } from '@/contexts/WishlistContext'

export default function WishlistButton({ product, className = '' }) {
  const { toggle, isWishlisted } = useWishlist()
  const [popping, setPopping] = useState(false)
  const wishlisted = isWishlisted(product.id)

  const handleClick = useCallback((e) => {
    e.stopPropagation()
    e.preventDefault()
    setPopping(true)
    toggle(product)
    setTimeout(() => setPopping(false), 400)
  }, [toggle, product])

  return (
    <motion.button
      onClick={handleClick}
      animate={popping ? { scale: [1, 1.45, 0.9, 1] } : {}}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center w-8 h-8 bg-white/95 rounded-full shadow-sm hover:scale-110 transition-transform ${className}`}
      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart
        size={14}
        fill={wishlisted ? '#D62127' : 'none'}
        stroke={wishlisted ? '#D62127' : '#1a1c1c'}
        strokeWidth={1.5}
      />
    </motion.button>
  )
}
