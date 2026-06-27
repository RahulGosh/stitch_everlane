import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search as SearchIcon, X } from 'lucide-react'
import ProductCard from '@/components/common/ProductCard'
import { PRODUCTS } from '@/data/products'
import { staggerContainer, staggerItem } from '@/animations/variants'

const TRENDING_SEARCHES = [
  'Cashmere sweater',
  'ReNew bomber',
  'Performance chino',
  'Day glove',
  'Organic cotton tee',
  'Denim jacket',
]

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [query])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) setSearchParams({ q: query })
  }

  return (
    <div className="ev-container py-section-gap">
      {/* Search Input */}
      <div className="max-w-2xl mx-auto mb-16">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center border-b-2 border-primary pb-3 gap-4">
            <SearchIcon size={22} className="text-secondary flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, categories…"
              className="flex-1 bg-transparent outline-none font-headline-md text-headline-md placeholder:text-outline placeholder:font-body-md placeholder:text-base"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => { setQuery(''); setSearchParams({}) }}
                className="text-secondary hover:text-primary transition-colors"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Results */}
      {query.trim() ? (
        <>
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-headline-md text-headline-md">
              {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
            </h2>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-secondary text-body-lg mb-4">No products matched your search.</p>
              <p className="text-secondary text-sm mb-8">Try a different keyword or browse our categories.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                {TRENDING_SEARCHES.map((term) => (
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
          ) : (
            <motion.div
              variants={staggerContainer(0.06)}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-x-gutter gap-y-10"
            >
              {results.map((p) => (
                <motion.div key={p.id} variants={staggerItem}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </>
      ) : (
        <>
          {/* Trending */}
          <div className="max-w-2xl mx-auto">
            <h3 className="font-label-caps text-label-caps uppercase text-secondary mb-6">Trending Searches</h3>
            <div className="flex flex-wrap gap-3 mb-16">
              {TRENDING_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-5 py-2.5 border border-primary-fixed text-body-md text-secondary hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Popular categories */}
            <h3 className="font-label-caps text-label-caps uppercase text-secondary mb-6">Popular Categories</h3>
            <div className="grid grid-cols-3 gap-3">
              {['Outerwear', 'Sweaters', 'Denim', 'Tees', 'Pants', 'Accessories'].map((cat) => (
                <Link
                  key={cat}
                  to={`/collections/${cat.toLowerCase()}`}
                  className="border border-primary-fixed text-center py-4 text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
