import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import ProductCard from '@/components/common/ProductCard'
import { PRODUCTS } from '@/data/products'
import { staggerContainer, staggerItem } from '@/animations/variants'

const SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
const PRICE_RANGES = ['Under $50', '$50–$100', '$100–$150', '$150+']
const SORT_OPTIONS = ['Featured', 'Newest', 'Price: Low to High', 'Price: High to Low', 'Highest Rated']

const CATEGORIES_MAP = {
  women: "Women's",
  men: "Men's",
  'new-arrivals': 'New Arrivals',
  'best-sellers': 'Best Sellers',
  holiday: 'Holiday Gifting',
  clothing: 'Clothing',
  tops: 'Tops & Sweaters',
  pants: 'Pants & Jeans',
  outerwear: 'Outerwear',
  'shoes-bags': 'Shoes & Bags',
  sale: 'Sale',
  denim: 'Denim',
  sweaters: 'Cashmere & Sweaters',
  accessories: 'Accessories',
}

export default function ProductListing() {
  const { category } = useParams()
  const title = CATEGORIES_MAP[category] || 'All Products'

  const [sortBy, setSortBy] = useState('Featured')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedPrices, setSelectedPrices] = useState([])
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  const toggleSize = (size) =>
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]))

  const togglePrice = (p) =>
    setSelectedPrices((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]))

  const products = useMemo(() => {
    let list = [...PRODUCTS]
    if (category === 'sale') list = list.filter((p) => p.price < 100)
    if (category === 'new-arrivals') list = list.filter((p) => p.isNew)
    if (sortBy === 'Price: Low to High') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'Price: High to Low') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'Highest Rated') list.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    return list
  }, [category, sortBy])

  const filterCount = selectedSizes.length + selectedPrices.length

  return (
    <div className="ev-container py-8">
      {/* Breadcrumb */}
      <nav className="flex gap-2 text-[10px] font-label-caps uppercase text-secondary mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-primary">{title}</span>
      </nav>

      {/* Header */}
      <div className="flex items-end justify-between mb-8 border-b border-primary-fixed pb-6">
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-1">{title}</h1>
          <p className="text-secondary text-sm">{products.length} items</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          {/* Sort */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-2 font-label-caps text-label-caps uppercase hover:opacity-70 transition-opacity"
            >
              Sort: {sortBy} <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {showSortDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 bg-white border border-primary-fixed shadow-sm z-20 min-w-[200px]"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => { setSortBy(opt); setShowSortDropdown(false) }}
                      className={`block w-full text-left px-4 py-3 text-body-md hover:bg-surface-container transition-colors ${
                        sortBy === opt ? 'font-semibold' : ''
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 font-label-caps text-label-caps uppercase hover:opacity-70 transition-opacity"
          >
            <SlidersHorizontal size={14} />
            Filter{filterCount > 0 && ` (${filterCount})`}
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.aside
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 240 }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex-shrink-0 overflow-hidden"
            >
              <div className="w-[240px]">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-label-caps text-label-caps uppercase">Filters</span>
                  {filterCount > 0 && (
                    <button
                      onClick={() => { setSelectedSizes([]); setSelectedPrices([]) }}
                      className="text-xs text-secondary hover:text-primary transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Size Filter */}
                <div className="mb-8">
                  <h3 className="font-label-caps text-label-caps uppercase mb-4 text-[10px] text-secondary">Size</h3>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`px-3 py-2 border text-xs font-medium transition-all ${
                          selectedSizes.includes(size)
                            ? 'bg-primary text-white border-primary'
                            : 'border-primary-fixed text-secondary hover:border-primary hover:text-primary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-8">
                  <h3 className="font-label-caps text-label-caps uppercase mb-4 text-[10px] text-secondary">Price</h3>
                  <div className="flex flex-col gap-2">
                    {PRICE_RANGES.map((range) => (
                      <label key={range} className="flex items-center gap-3 cursor-pointer group">
                        <div
                          onClick={() => togglePrice(range)}
                          className={`w-4 h-4 border flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer ${
                            selectedPrices.includes(range)
                              ? 'bg-primary border-primary'
                              : 'border-primary-fixed group-hover:border-primary'
                          }`}
                        >
                          {selectedPrices.includes(range) && (
                            <span className="text-white text-[10px]">✓</span>
                          )}
                        </div>
                        <span className="text-sm text-secondary group-hover:text-primary transition-colors">
                          {range}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Sale Filter */}
                <div className="mb-8 border-t border-primary-fixed pt-6">
                  <Link
                    to="/collections/sale"
                    className="font-label-caps text-label-caps uppercase text-sale-red flex items-center gap-2 hover:opacity-70 transition-opacity"
                  >
                    <span className="w-2 h-2 bg-sale-red rounded-full" />
                    Sale Items Only
                  </Link>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          {products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-secondary text-body-lg mb-4">No products found.</p>
              <Link to="/collections/women" className="underline text-sm">Browse all products</Link>
            </div>
          ) : (
            <motion.div
              key={`${category}-${sortBy}`}
              variants={staggerContainer(0.05)}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-gutter gap-y-10"
            >
              {products.map((p) => (
                <motion.div key={p.id} variants={staggerItem}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Load more */}
          {products.length > 0 && (
            <div className="text-center mt-16">
              <button className="border border-primary px-12 py-4 font-label-caps text-label-caps uppercase hover:bg-primary hover:text-white transition-all">
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
