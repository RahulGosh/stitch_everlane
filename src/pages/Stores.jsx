import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import StoreCard from '@/components/common/StoreCard'
import { STORES } from '@/data/products'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants'

function ScrollReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const REGIONS = ['All', 'East Coast', 'West Coast', 'Midwest']

export default function Stores() {
  const [region, setRegion] = useState('All')

  return (
    <div className="ev-container py-section-gap">
      {/* Header */}
      <ScrollReveal>
        <div className="text-center mb-16">
          <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block mb-4">
            Find Us In Person
          </span>
          <h1 className="font-display-xl text-display-xl mb-4">Our Stores</h1>
          <p className="text-secondary text-body-lg max-w-md mx-auto">
            Visit us in-store for the full Everlane experience. Our team is here to help you find exactly what you need.
          </p>
        </div>
      </ScrollReveal>

      {/* Region Filter */}
      <ScrollReveal className="flex gap-3 justify-center mb-16 flex-wrap">
        {REGIONS.map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={`px-6 py-2 font-label-caps text-label-caps uppercase text-[10px] border transition-all ${
              region === r
                ? 'bg-primary text-white border-primary'
                : 'border-primary-fixed text-secondary hover:border-primary hover:text-primary'
            }`}
          >
            {r}
          </button>
        ))}
      </ScrollReveal>

      {/* Store Grid */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {STORES.map((store) => (
          <motion.div key={store.id} variants={staggerItem}>
            <StoreCard store={store} />
          </motion.div>
        ))}
      </motion.div>

      {/* Map CTA */}
      <ScrollReveal className="mt-20 bg-off-white p-12 text-center">
        <MapPin size={32} className="mx-auto mb-4 text-secondary" />
        <h3 className="font-headline-md text-headline-md mb-3">Can't find one near you?</h3>
        <p className="text-secondary text-body-md mb-6">
          We're always expanding. Sign up to be notified when we open a store in your city.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="flex max-w-sm mx-auto gap-0">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 border border-outline-variant px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
          />
          <button
            type="submit"
            className="bg-primary text-white px-6 py-3 font-label-caps text-label-caps uppercase text-[10px] hover:opacity-85 transition-opacity flex-shrink-0"
          >
            Notify Me
          </button>
        </form>
      </ScrollReveal>
    </div>
  )
}
