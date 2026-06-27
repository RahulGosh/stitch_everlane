import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Share2 } from 'lucide-react'
import { BLOG_POSTS } from '@/data/products'
import BlogCard from '@/components/common/BlogCard'
import { fadeUp } from '@/animations/variants'

export default function BlogDetail() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0]
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <article>
      {/* Hero Image */}
      <div className="relative h-[480px] overflow-hidden -mt-[104px]">
        <img
          src={post.image}
          alt={post.alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-end text-white pb-16 ev-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="font-label-caps text-label-caps uppercase">{post.category}</span>
              <span className="opacity-50">·</span>
              <span className="text-sm opacity-80">{post.date}</span>
              <span className="opacity-50">·</span>
              <span className="text-sm opacity-80">{post.readTime}</span>
            </div>
            <h1 className="font-display-xl text-[40px] md:text-[52px] leading-tight">{post.title}</h1>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="ev-container py-section-gap">
        <div className="max-w-2xl mx-auto">
          {/* Nav back */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors font-label-caps text-label-caps uppercase text-[10px] mb-12"
          >
            <ArrowLeft size={14} />
            Back to Everworld
          </Link>

          {/* Lead */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-body-lg text-body-lg text-secondary mb-8 text-xl leading-relaxed"
          >
            {post.excerpt}
          </motion.p>

          {/* Body */}
          <div className="prose prose-sm max-w-none text-on-surface space-y-6">
            <p className="text-body-md text-secondary leading-relaxed">
              At Everlane, we've always believed that transparency is the foundation of a better fashion industry.
              When we started sharing our true costs in 2010, people thought we were crazy. Why would a brand
              reveal its margins? Because we believe you deserve to know.
            </p>
            <p className="text-body-md text-secondary leading-relaxed">
              Our factories aren't just suppliers — they're partners. We visit each one regularly, audit their
              practices, and share what we find with you. Not just the good parts, but the challenges too.
              Because real transparency means sharing both.
            </p>
            <blockquote className="border-l-2 border-primary pl-6 my-8">
              <p className="font-display-xl text-[22px] italic leading-snug">
                "The goal was never to be perfect. The goal was to be honest."
              </p>
            </blockquote>
            <p className="text-body-md text-secondary leading-relaxed">
              As we continue to grow, our commitment to these values only deepens. We're constantly finding new
              ways to reduce our environmental impact, improve factory conditions, and make the economics of
              sustainable fashion work for everyone.
            </p>
            <p className="text-body-md text-secondary leading-relaxed">
              Thank you for being part of this journey. Every purchase you make is a vote for the kind of fashion
              industry you want to see — and together, we're building something different.
            </p>
          </div>

          {/* Share */}
          <div className="mt-12 pt-8 border-t border-primary-fixed flex items-center justify-between">
            <p className="font-label-caps text-label-caps uppercase text-secondary">Share this story</p>
            <button className="flex items-center gap-2 font-label-caps text-label-caps uppercase hover:opacity-60 transition-opacity">
              <Share2 size={14} />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="border-t border-primary-fixed ev-container py-section-gap">
          <h3 className="font-headline-md text-headline-md mb-12">More from Everworld</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((p) => (
              <BlogCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
