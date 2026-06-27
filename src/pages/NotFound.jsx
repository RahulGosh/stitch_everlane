import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants'

const LINKS = [
  { label: "Women's", href: '/collections/women' },
  { label: "Men's", href: '/collections/men' },
  { label: 'New Arrivals', href: '/collections/new-arrivals' },
  { label: 'Sale', href: '/collections/sale' },
]

export default function NotFound() {
  return (
    <div className="ev-container py-section-gap min-h-[60vh] flex flex-col items-center justify-center text-center">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-md"
      >
        <p className="font-label-caps text-[10px] uppercase text-secondary tracking-widest mb-4">404</p>
        <h1 className="font-display-xl text-display-xl mb-4 tracking-tighter">Page not found</h1>
        <p className="text-secondary text-body-lg mb-12">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block bg-primary text-white px-10 py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity mb-10"
        >
          Back to Home
        </Link>

        <div className="border-t border-primary-fixed pt-10">
          <p className="font-label-caps text-[10px] uppercase text-secondary mb-6">Popular Categories</p>
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3 justify-center"
          >
            {LINKS.map((link) => (
              <motion.div key={link.label} variants={staggerItem}>
                <Link
                  to={link.href}
                  className="px-6 py-3 border border-primary-fixed font-label-caps text-label-caps uppercase text-[10px] hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
