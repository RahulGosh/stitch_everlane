import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Truck, RefreshCw, Shield, ChevronLeft } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import WishlistButton from '@/components/common/WishlistButton'
import ProductCard from '@/components/common/ProductCard'
import { AccordionItem } from '@/components/ui/Accordion'
import { PRODUCTS } from '@/data/products'
import { staggerContainer, staggerItem } from '@/animations/variants'

const GALLERY_IMGS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAC0Bk8tZGIiU7OJJydhFEeIz2_9qEj5FQApZ9it4yNYUpMG_QggrRtnzVFn9J6aPNTSkcyAoFsANGahyJ36WQekreKhFdEB2AeZl03Vv65AqWM4bJhj39_tmrbeyrYcB7iD1r4HE7UJKdjoSwjODsetu_y8GbQ_w-nmuwKjQkU8k0qbuIBZLQ5cuKL7Py3naUcnRGQRFeymI7rbQSomhUyheH8vHZ8jTRhjuqz9cXflT68_gSmrSBsgg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBOvTzpv6nAEcG3PrdawMOru9nsSILGO9vX-3J4tw9HoFLWtqgna56WKdxuvIUVWct9ipd8wq-lq-82lIMMS46BbjWWmNQ6LDzh849ATIBZkbztndq2nBpVbtth7snqfX9jj6snMKgiSyLHt9aH1dziK8MxP-ET5A0SPR-Nbzr6UmLjutaORNbGpaqFRkgpuvso-0DYe9fX5BVAyWE3ZJAAwihKX33hRLgTsmE3kXNJ4RLIpap21z7YwQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDy0cV8vgDDTnKRkL7M0tg26Bs9fI9PcsUBnLoQKnXlUdvpFO1uyo9QRHvaIlBv2LCqx2GimB7DE0nFGk8l4d6wqgaanEnBV3yluZh4ieUU8krxX_2_DzznMdBc9FnBbV1iegfQCfJmT9-TJ8iiePyprI7cjbKbiydWAH7zk2yrYBGQzSl1vwyBESlzAbGSxbg_sTFUOaoyBfJL3RzxXVJ5UKGljHjfUcNU1iEip9i30hUE0r876LLuAw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC4MUbI_bBD_FTeRufp94xMrpoEFfdgy06PiiufmLds-TxcnVLIsJulQx0KFOZnoz6rdtsSZAURH82PYXNtTrItBnKYnheWA24pntt9i-AIoOhbpublkBjOJQhzSmfDVcyrfZA8gPCKqExqErQNiMes-RuoEbaOzJVU_Qc-jBEipcIGa8e_GNx1WFjijvdbXKJMczga53jRslaykiq_qog5VMkT1fasISwtyAykhiYYdQ6ErlgpkroMYQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBsTgDGtgexsSuN3nzmnuYEyGTQ6e5fAPzQTf_T6Y_MOEgkeu5c0H1R4yi0aOLFg5fxAiUIFHyZWYSvc_NlH0AaaBy1Oh-9bXkJMtR3KKbyGPapIFHqiIR-tulxz85ougk9HGAlNbZE05eaWA9RkyQGNiNaeS1u9aT-aZWxtt9EkT3auDHb9E13UmiPBM6I2jEXqGOB-aFcGHZ7hvr5bwSYt4fveoo8s4sTeyHB4exXl-kKuExpDGWG2Q',
]

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const COST_BREAKDOWN = [
  { label: 'Materials', value: '$38.00' },
  { label: 'Hardware', value: '$8.50' },
  { label: 'Labor', value: '$22.00' },
  { label: 'Duties', value: '$7.20' },
  { label: 'Transport', value: '$5.50' },
  { label: 'True Cost', value: '$81.20', bold: true },
  { label: 'Our Price', value: '$228', highlight: true },
]

export default function ProductDetail() {
  const { id } = useParams()
  const product = PRODUCTS.find((p) => p.id === Number(id)) || PRODUCTS[0]
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)

  const { addItem } = useCart()
  const [activeImg, setActiveImg] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(0)
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return }
    setSizeError(false)
    addItem({ ...product, size: selectedSize })
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 1800)
  }

  return (
    <div className="ev-container py-8">
      {/* Breadcrumb */}
      <nav className="flex gap-2 text-[10px] font-label-caps uppercase text-secondary mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link to="/collections/men" className="hover:text-primary transition-colors">Men</Link>
        <span>/</span>
        <span className="text-primary">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid md:grid-cols-12 gap-gutter">
        {/* Gallery — 8 cols */}
        <div className="md:col-span-8">
          <div className="grid grid-cols-2 gap-4">
            {GALLERY_IMGS.slice(0, 4).map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActiveImg(i)}
                className={`relative group overflow-hidden bg-off-white aspect-[3/4] cursor-pointer ${
                  activeImg === i ? 'ring-2 ring-primary' : ''
                }`}
              >
                <img
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                />
              </motion.div>
            ))}
            {/* Full-width final image */}
            {GALLERY_IMGS[4] && (
              <div className="col-span-2 relative overflow-hidden bg-off-white aspect-[21/9] group">
                <img
                  src={GALLERY_IMGS[4]}
                  alt={`${product.name} back view`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Sticky Product Panel — 4 cols */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28 overflow-y-auto max-h-[calc(100vh-8rem)] no-scrollbar">
            {/* Breadcrumb */}
            <div className="flex gap-2 text-on-secondary-container font-label-caps text-[10px] uppercase mb-4">
              <span>Men</span><span>/</span><span>Jackets & Coats</span>
            </div>

            {/* Name & Price */}
            <div className="flex justify-between items-start mb-2">
              <h1 className="font-headline-md text-headline-md pr-4">{product.name}</h1>
              <div className="text-right flex-shrink-0">
                {product.badge === 'Sale' && (
                  <span className="text-secondary line-through text-body-md block">$228</span>
                )}
                <span className={`font-bold text-headline-md block leading-none ${product.badge === 'Sale' ? 'text-sale-red' : ''}`}>
                  ${product.price}
                </span>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className="material-symbols-outlined text-[14px]"
                    style={{ fontVariationSettings: `'FILL' ${s <= Math.round(product.rating || 4.8) ? 1 : 0}` }}
                  >star</span>
                ))}
              </div>
              <span className="text-xs text-secondary">({product.reviews || 234} reviews)</span>
            </div>

            {/* Color */}
            {product.colors && (
              <div className="mb-6">
                <p className="font-label-caps text-[10px] uppercase mb-3 text-secondary">
                  Color: <span className="text-primary">{product.color}</span>
                </p>
                <div className="flex gap-2">
                  {product.colors.map((hex, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-7 h-7 rounded-full border transition-all ${
                        selectedColor === i
                          ? 'ring-2 ring-offset-1 ring-primary border-outline'
                          : 'border-outline hover:ring-1 hover:ring-outline'
                      }`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Color ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <p className="font-label-caps text-[10px] uppercase text-secondary">Size</p>
                <button className="text-[10px] underline text-secondary hover:text-primary transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`py-2.5 border text-sm font-medium transition-all ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-white'
                        : 'border-primary-fixed text-secondary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="text-sale-red text-xs mt-2">Please select a size</p>
              )}
            </div>

            {/* Add to Cart */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={addedFeedback ? 'added' : 'add'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    {addedFeedback ? '✓ Added to Bag' : 'Add to Bag'}
                  </motion.span>
                </AnimatePresence>
              </button>
              <WishlistButton product={product} className="w-12 h-12 border border-primary-fixed rounded-none" />
            </div>

            {/* Shipping info */}
            <div className="space-y-3 mb-8 py-6 border-t border-b border-primary-fixed">
              {[
                { icon: Truck, text: 'Free shipping on orders over $100' },
                { icon: RefreshCw, text: 'Free 30-day returns' },
                { icon: Shield, text: 'Ethically made, radically transparent' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-secondary">
                  <Icon size={14} className="flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Accordions */}
            <div className="space-y-0">
              <AccordionItem title="Product Details">
                <p className="text-sm text-secondary leading-relaxed">
                  Crafted from recycled wool and recycled polyester. Oversized shirt jacket with utility pockets and a relaxed collar. Structured but light — the kind of piece you'll reach for constantly.
                </p>
                <ul className="mt-3 space-y-1 text-sm text-secondary">
                  <li>• 90% Recycled Wool, 10% Recycled Polyester</li>
                  <li>• Oversized fit — size down if you prefer a relaxed silhouette</li>
                  <li>• 4 utility pockets</li>
                  <li>• Machine washable cold, tumble dry low</li>
                  <li>• Made in Portugal</li>
                </ul>
              </AccordionItem>

              <AccordionItem title="Radical Transparency">
                <p className="text-xs text-secondary mb-4">We share the true cost of this product so you can see exactly where your money goes.</p>
                <div className="space-y-2">
                  {COST_BREAKDOWN.map((row) => (
                    <div
                      key={row.label}
                      className={`flex justify-between text-sm py-1 ${row.bold ? 'font-semibold border-t border-primary-fixed pt-3 mt-2' : ''} ${row.highlight ? 'text-primary font-bold' : 'text-secondary'}`}
                    >
                      <span>{row.label}</span>
                      <span>{row.value}</span>
                    </div>
                  ))}
                </div>
              </AccordionItem>

              <AccordionItem title="Shipping & Returns">
                <div className="text-sm text-secondary space-y-2">
                  <p>Free standard shipping on orders over $100. Expedited and overnight available at checkout.</p>
                  <p>Free returns within 30 days of delivery. Items must be unworn and in original condition.</p>
                </div>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>

      {/* You Might Also Like */}
      <section className="mt-24 border-t border-primary-fixed pt-16">
        <h2 className="font-headline-md text-headline-md mb-10">You Might Also Like</h2>
        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-gutter"
        >
          {related.map((p) => (
            <motion.div key={p.id} variants={staggerItem}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  )
}
