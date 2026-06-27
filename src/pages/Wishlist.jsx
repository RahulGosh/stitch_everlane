import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCart } from '@/contexts/CartContext'
import ProductCard from '@/components/common/ProductCard'
import { PRODUCTS } from '@/data/products'
import { staggerContainer, staggerItem, fadeUp } from '@/animations/variants'

export default function Wishlist() {
  const { items, removeItem } = useWishlist()
  const { addItem } = useCart()
  const suggested = PRODUCTS.filter((p) => !items.some((i) => i.id === p.id)).slice(0, 4)

  return (
    <div className="ev-container py-section-gap">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-1">Wishlist</h1>
          <p className="text-secondary text-sm">{items.length} saved {items.length === 1 ? 'item' : 'items'}</p>
        </div>
        {items.length > 0 && (
          <button
            onClick={() => items.forEach((i) => addItem({ ...i, size: 'M' }))}
            className="hidden md:flex items-center gap-2 border border-primary px-6 py-3 font-label-caps text-label-caps uppercase text-[10px] hover:bg-primary hover:text-white transition-all"
          >
            <ShoppingBag size={14} />
            Add All to Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center py-24 text-center"
        >
          <Heart size={56} className="text-outline mb-6" strokeWidth={1} />
          <h2 className="font-headline-md text-headline-md mb-3">Your wishlist is empty</h2>
          <p className="text-secondary mb-8 max-w-xs">Save items you love and come back to them anytime.</p>
          <Link
            to="/collections/women"
            className="bg-primary text-white px-10 py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity"
          >
            Explore Products
          </Link>
        </motion.div>
      ) : (
        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-x-gutter gap-y-10"
        >
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={item} />
                <button
                  onClick={() => addItem({ ...item, size: 'M' })}
                  className="mt-3 w-full border border-primary py-2.5 font-label-caps text-label-caps uppercase text-[10px] hover:bg-primary hover:text-white transition-all"
                >
                  Add to Bag
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Suggested */}
      {suggested.length > 0 && (
        <section className="mt-24 border-t border-primary-fixed pt-16">
          <h2 className="font-headline-md text-headline-md mb-10">You Might Also Like</h2>
          <motion.div
            variants={staggerContainer(0.07)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-gutter"
          >
            {suggested.map((p) => (
              <motion.div key={p.id} variants={staggerItem}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}
    </div>
  )
}
