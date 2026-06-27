import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import ProductCard from '@/components/common/ProductCard'
import { PRODUCTS } from '@/data/products'
import { staggerContainer, staggerItem, fadeUp } from '@/animations/variants'

export default function Cart() {
  const { items, total, removeItem, updateQty } = useCart()
  const suggested = PRODUCTS.slice(0, 4)

  return (
    <div className="ev-container py-section-gap">
      <h1 className="font-headline-lg text-headline-lg mb-2">Your Bag</h1>
      <p className="text-secondary text-sm mb-10">
        {items.length} {items.length === 1 ? 'item' : 'items'}
      </p>

      {items.length === 0 ? (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center py-24 text-center"
        >
          <ShoppingBag size={56} className="text-outline mb-6" strokeWidth={1} />
          <h2 className="font-headline-md text-headline-md mb-3">Your bag is empty</h2>
          <p className="text-secondary mb-8 max-w-xs">Add some essentials and come back here.</p>
          <Link
            to="/collections/women"
            className="bg-primary text-white px-10 py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity"
          >
            Start Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-7">
            <AnimatePresence>
              <ul className="divide-y divide-primary-fixed">
                {items.map((item) => (
                  <motion.li
                    key={item.cartKey}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-6 py-8"
                  >
                    <Link to={`/product/${item.id}`} className="w-24 h-28 flex-shrink-0 bg-surface-container overflow-hidden block">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-3 mb-1">
                        <Link to={`/product/${item.id}`} className="font-body-md font-semibold text-sm hover:underline">
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.cartKey)}
                          className="text-secondary hover:text-primary transition-colors flex-shrink-0 p-1"
                          aria-label="Remove"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <p className="text-secondary text-xs mb-0.5">{item.color}</p>
                      {item.size && <p className="text-secondary text-xs mb-4">Size: {item.size}</p>}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-primary-fixed">
                          <button
                            onClick={() => updateQty(item.cartKey, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-surface-container transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-sm font-medium min-w-[2rem] text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.cartKey, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-surface-container transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <p className="font-price-tag font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-low p-8 lg:sticky lg:top-28">
              <h2 className="font-label-caps text-label-caps uppercase mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Shipping</span>
                  <span className="text-secondary">{total >= 100 ? 'Free' : 'Calculated at checkout'}</span>
                </div>
                {total >= 100 && (
                  <div className="bg-primary/5 border border-primary-fixed px-3 py-2 text-xs text-secondary flex items-center gap-2">
                    <span className="text-primary">✓</span> You qualify for free shipping!
                  </div>
                )}
              </div>

              <div className="border-t border-primary-fixed pt-4 mb-6 flex justify-between items-center">
                <span className="font-label-caps text-label-caps uppercase">Total</span>
                <span className="font-headline-md text-headline-md">${total.toFixed(2)}</span>
              </div>

              {/* Promo Code */}
              <div className="flex gap-0 mb-6">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 border border-outline-variant px-3 py-3 text-sm outline-none focus:border-primary transition-colors"
                />
                <button className="bg-primary text-white px-4 text-[10px] font-label-caps uppercase hover:opacity-85 transition-opacity">
                  Apply
                </button>
              </div>

              <Link
                to="/checkout"
                className="flex items-center justify-center gap-2 w-full bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity mb-3"
              >
                Checkout <ArrowRight size={14} />
              </Link>
              <p className="text-center text-xs text-secondary">Secure checkout with SSL encryption</p>
            </div>
          </div>
        </div>
      )}

      {/* Suggested Products */}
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
    </div>
  )
}
