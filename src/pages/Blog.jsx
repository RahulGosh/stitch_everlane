import { useState } from 'react'
import { motion } from 'framer-motion'
import BlogCard from '@/components/common/BlogCard'
import { BLOG_POSTS } from '@/data/products'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants'

const CATEGORIES = ['All', 'Sustainability', 'Transparency', 'Press', 'Style', 'Culture']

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

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === activeCategory)

  const [featured, ...rest] = filtered

  return (
    <div className="ev-container py-section-gap">
      {/* Header */}
      <ScrollReveal>
        <div className="text-center mb-12">
          <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block mb-4">
            Everlane Journal
          </span>
          <h1 className="font-display-xl text-display-xl mb-4">Everworld</h1>
          <p className="text-secondary text-body-lg max-w-md mx-auto">
            Stories on sustainability, transparency, style, and the world we're building together.
          </p>
        </div>
      </ScrollReveal>

      {/* Category Filter */}
      <ScrollReveal className="flex gap-2 justify-center mb-16 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 font-label-caps text-label-caps uppercase text-[10px] border transition-all ${
              activeCategory === cat
                ? 'bg-primary text-white border-primary'
                : 'border-primary-fixed text-secondary hover:border-primary hover:text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </ScrollReveal>

      {/* Featured Post */}
      {featured && (
        <ScrollReveal className="mb-16">
          <BlogCard post={featured} featured />
        </ScrollReveal>
      )}

      {/* Post Grid */}
      {rest.length > 0 && (
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mt-16 border-t border-primary-fixed pt-16"
        >
          {rest.map((post) => (
            <motion.div key={post.id} variants={staggerItem}>
              <BlogCard post={post} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Newsletter CTA */}
      <ScrollReveal className="mt-24 bg-primary text-white p-12 text-center">
        <h3 className="font-display-xl text-[32px] mb-3">Stay in the know</h3>
        <p className="text-sm opacity-80 mb-8 font-body-md">
          New stories, early access, and exclusive offers — straight to your inbox.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="flex max-w-sm mx-auto gap-0">
          <input
            type="email"
            placeholder="Your email"
            className="flex-1 bg-white/10 border border-white/30 px-4 py-3 text-sm outline-none text-white placeholder:text-white/50 focus:bg-white/20 transition-all"
          />
          <button
            type="submit"
            className="bg-white text-primary px-6 py-3 font-label-caps text-[10px] uppercase hover:bg-off-white transition-colors flex-shrink-0"
          >
            Subscribe
          </button>
        </form>
      </ScrollReveal>
    </div>
  )
}
