import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { slideInRight, overlayVariants } from '@/animations/variants'

export default function CartDrawer({ open, onClose }) {
  const { items, total, removeItem, updateQty } = useCart()

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/35 z-[70] backdrop-blur-[2px]"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-full w-full max-w-[400px] bg-white z-[80] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-primary-fixed">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} />
                <span className="font-label-caps text-label-caps uppercase">
                  Your Bag ({items.length})
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:opacity-60 transition-opacity"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center">
                  <ShoppingBag size={48} className="text-outline" />
                  <h3 className="font-headline-md text-headline-md">Your bag is empty</h3>
                  <p className="text-secondary text-body-md">Add something to get started.</p>
                  <Link
                    to="/collections/women"
                    onClick={onClose}
                    className="mt-4 bg-primary text-white px-8 py-3 font-label-caps text-label-caps uppercase hover:opacity-80 transition-opacity"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-primary-fixed">
                  {items.map((item) => (
                    <li key={item.cartKey} className="flex gap-4 p-6">
                      <div className="w-20 h-24 flex-shrink-0 bg-surface-container overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.alt || item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2 mb-1">
                          <h4 className="font-body-md font-semibold text-sm truncate">{item.name}</h4>
                          <button
                            onClick={() => removeItem(item.cartKey)}
                            className="text-secondary hover:text-primary flex-shrink-0 transition-colors"
                            aria-label="Remove item"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        {item.color && (
                          <p className="text-secondary text-xs mb-1">{item.color}</p>
                        )}
                        {item.size && (
                          <p className="text-secondary text-xs mb-3">Size: {item.size}</p>
                        )}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-primary-fixed">
                            <button
                              onClick={() => updateQty(item.cartKey, item.quantity - 1)}
                              className="px-2 py-1 hover:bg-surface-container transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.cartKey, item.quantity + 1)}
                              className="px-2 py-1 hover:bg-surface-container transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <p className="font-price-tag text-price-tag font-medium">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-primary-fixed px-6 py-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-body-md text-secondary">Subtotal</span>
                  <span className="font-headline-md text-headline-md">${total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-secondary">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="block w-full bg-primary text-white py-4 text-center font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity"
                >
                  Checkout
                </Link>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="block w-full border border-primary py-4 text-center font-label-caps text-label-caps uppercase hover:bg-primary hover:text-white transition-all"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
