import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, TrendingUp } from 'lucide-react'
import { PRODUCTS } from '@/data/products'

const TRENDING = ['Cashmere Crew', 'ReNew Bomber', 'Performance Chino', 'Day Glove']

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const results = query.trim().length > 1
    ? PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] bg-white/97 backdrop-blur-sm flex flex-col"
        >
          {/* Close */}
          <div className="flex justify-end p-6">
            <button onClick={onClose} className="p-2 hover:opacity-60 transition-opacity" aria-label="Close search">
              <X size={22} />
            </button>
          </div>

          {/* Search input */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.08, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="ev-container max-w-2xl mx-auto px-6 w-full"
          >
            <div className="flex items-center border-b-2 border-primary pb-3 gap-4">
              <Search size={20} className="text-secondary flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products…"
                className="flex-1 bg-transparent outline-none font-headline-md text-headline-md placeholder:text-outline placeholder:font-body-md placeholder:text-[16px]"
                aria-label="Search products"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-secondary hover:text-primary transition-colors">
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Results or trending */}
            <div className="mt-8">
              {results.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      onClick={onClose}
                      className="group flex gap-3 items-center hover:opacity-70 transition-opacity"
                    >
                      <div className="w-16 h-16 overflow-hidden flex-shrink-0 bg-surface-container">
                        <img src={p.image} alt={p.alt} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-body-md font-semibold text-sm">{p.name}</p>
                        <p className="text-secondary text-xs">${p.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp size={14} className="text-secondary" />
                    <span className="font-label-caps text-label-caps uppercase text-secondary">Trending</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {TRENDING.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 border border-primary-fixed text-body-md hover:bg-primary hover:text-white hover:border-primary transition-all text-sm"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
