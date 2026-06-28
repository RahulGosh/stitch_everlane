import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants'
import CountUp from '@/components/animations/CountUp'
import TextReveal from '@/components/animations/TextReveal'

const FACTORY_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDz4VnWPl09J3cSFf_2yQCYMSvTKnrHkIy3s2F9j3__tNl7A-nYO7mi44rP35KWIo6-ec0GaN1G2KAnpuwwk1EakVFQydrLv545yMRBXQwxqoKmS6Ht-ukb36AlsXrJRAAxFC-37JXtoGURMlkgVdPpHPTZiyNtwOxr9mJPHUljN2eUSgpWLzaoJYIsybEoFXGIKEg1B0T_nyVrlhch_3H0b3pGOLlZfXc47ZIFwN4su9a8lXjZoe-T2A'

const HERO_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuArXXchGlxGZASqQGbYgprkcIVDfihjAmP759UgyKkZlytvWPPwAzwYtg0Sg2d0nMRibF-Szx47hbtW10f-3qzAyk7kdnYidH5Wvhi9ESXbUkHQJeH1vwWGKL1R7SsSjtgmMALedtEVcbv89ywbgzaoWUHUAwgiZVnse6kRZnXkvO6U9zHHK0LewMVTAIdZ95CkJzL3BDoh2Q2aXfR9bp9Qlf2LjuamGtUz0P7tddeDiSNVYRE8Ml-aAw'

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

const STATS = [
  { value: '18+', label: 'Ethical Factories' },
  { value: '100%', label: 'Radically Transparent' },
  { value: '2010', label: 'Founded in San Francisco' },
  { value: '5M+', label: 'Happy Customers' },
]

const PRINCIPLES = [
  {
    icon: 'translate',
    title: 'Radical Transparency',
    desc: 'We share the true cost of every product we make — materials, labor, duties, and our markup. No secrets.',
  },
  {
    icon: 'factory',
    title: 'Ethical Factories',
    desc: 'We partner exclusively with factories that provide fair wages, safe conditions, and reasonable hours.',
  },
  {
    icon: 'eco',
    title: 'Sustainable Impact',
    desc: "By 2025, we're committed to 100% sustainable materials. We're already more than halfway there.",
  },
]

function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Multi-layer parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.35, 0.6])

  return (
    <section ref={ref} className="relative h-[540px] md:h-[680px] overflow-hidden -mt-[104px]">
      {/* Background layer — moves slowest */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${HERO_IMG}')`, y: bgY, scale: bgScale }}
      />
      {/* Overlay — darkens on scroll */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: 'black', opacity: overlayOpacity }}
      />
      {/* Text layer — moves fastest */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-margin-mobile"
      >
        <motion.span
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7 }}
          className="font-label-caps text-label-caps uppercase tracking-[0.2em] mb-4"
        >
          Our Story
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display-xl text-[52px] md:text-[72px] tracking-tighter leading-none mb-6"
        >
          Built on Radical Transparency
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="max-w-xl font-body-lg text-body-lg opacity-90"
        >
          Since 2010, we've believed that customers have the right to know what their clothes cost to make and where they were produced.
        </motion.p>
      </motion.div>
    </section>
  )
}

function StorySection() {
  const imgRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [-2, 2])

  return (
    <section className="ev-container py-section-gap">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <ScrollReveal>
          <div ref={imgRef} className="aspect-square overflow-hidden bg-surface-container">
            <motion.img
              src={FACTORY_IMG}
              alt="Ethical factory workers"
              className="w-full h-full object-cover"
              style={{ scale: imgScale, rotate: imgRotate }}
              loading="lazy"
            />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="max-w-md">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block mb-6">
              Who We Are
            </span>
            <h2 className="font-display-xl text-display-xl mb-8">Radical Transparency</h2>
            <TextReveal
              text="We believe customers have a right to know what their products cost to make and where they are made. At Everlane, we share our true costs — then we share them with you."
              className="text-body-lg text-secondary mb-6"
            />
            <TextReveal
              text="Our prices reflect the actual cost of production, plus a fair markup. Not the inflated retail markups you'll find elsewhere."
              className="text-body-lg text-secondary mb-8"
            />
            <motion.div whileHover={{ x: 6 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
              <Link
                to="/collections/women"
                className="inline-block border-b-2 border-primary pb-1 font-label-caps text-label-caps uppercase hover:opacity-70 transition-opacity"
              >
                Shop the Collection →
              </Link>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <div>
      <HeroSection />

      {/* Stats with CountUp */}
      <section className="ev-container py-16 border-b border-primary-fixed">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {STATS.map((s) => (
            <motion.div key={s.value} variants={staggerItem}>
              <p className="font-display-xl text-[40px] tracking-tighter mb-1">
                <CountUp target={s.value} duration={2} />
              </p>
              <p className="font-label-caps text-label-caps uppercase text-secondary">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Story Section with TextReveal + Parallax Image */}
      <StorySection />

      {/* Our Principles */}
      <section className="bg-off-white py-section-gap">
        <div className="ev-container">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-display-xl text-display-xl mb-4">Our Principles</h2>
            <p className="text-secondary text-body-lg max-w-xl mx-auto">
              Three pillars guide every decision we make — from design to production to pricing.
            </p>
          </ScrollReveal>
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-12"
          >
            {PRINCIPLES.map((p) => (
              <motion.div key={p.title} variants={staggerItem} className="text-center group">
                <motion.span
                  className="material-symbols-outlined text-5xl mb-6 block"
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                >
                  {p.icon}
                </motion.span>
                <h3 className="font-headline-md text-headline-md mb-4">{p.title}</h3>
                <p className="text-secondary text-body-md">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission CTA */}
      <section className="ev-container py-section-gap text-center">
        <ScrollReveal>
          <h2 className="font-display-xl text-[40px] md:text-display-xl mb-6 max-w-2xl mx-auto">
            Fashion doesn't have to be wasteful or unfair.
          </h2>
          <TextReveal
            text="We're proving that you can make beautiful clothes ethically, transparently, and sustainably — at prices that make sense."
            className="text-secondary text-body-lg max-w-xl mx-auto mb-10 justify-center"
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/collections/women"
              className="inline-block bg-primary text-white px-12 py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity"
            >
              Start Shopping
            </Link>
          </motion.div>
        </ScrollReveal>
      </section>
    </div>
  )
}
