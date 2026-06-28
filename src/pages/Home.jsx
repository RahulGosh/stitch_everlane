import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '@/components/common/ProductCard'
import CategoryCard from '@/components/common/CategoryCard'
import ProductShowcase from '@/components/animations/ProductShowcase'
import ScrollVelocityMarquee from '@/components/animations/ScrollVelocityMarquee'
import { PRODUCTS, CATEGORIES, COLLECTIONS } from '@/data/products'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants'

const HERO_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBQlAx6DvH-t-dUFZCP8Bn6jBZog9_4LVq6nYWNQlE9fqByJp_vH3ijc_M5p81IN2q7dju_7sdM9HXmAIaqls_aW6LWdY-4-pNXHuVYo29ispyVc7DpIVnyq-dQTSg46_rriGcnLQ4zpx2HLaoXrkxQJIPLHXoQHZMXgk0Iwu_BpIrtyTpiyd6t3S5waLl-gSWzpqtrm8p0wlqGrEG5w9xGhP4O62j70Av9LEuVRfsyqrigyGk2svbs1w'

const ETHICAL_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-M1K2vXjbPRrD2ix8ouSsCkuS10FTqFFmNWPOp3W8pKGaydt6493inKRAToq-JPBdZVYqh1VAoiTkPDBR04xfK2C0ntqLUl78yxtuFjz38SApkQt9g7EcM5HIVB5cyBa_lsHzPEWaKMjvB_twBOUa1khe4dM2BC_MzUSAoUy43S8YTNkvc9LJEllTXisqnlffNctzuegVawWJn2UmJoqNFsJJEeUUgFJQiAN3oySGJvL_oac2dJmMsg'

const TESTIMONIAL_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBZJgZ48xf1oDfUuor8vC2C-FZQryCM62UY-MLIoZDOtlzLc2R8O1tSH3_jyWciPebHgrMjkwzfOwOfWrgY3ZxOZvLru8hzwFw43dIOCym7UPq_khmlJESFB-d7wuCAUZn0vi1WE6oLp1OcqmI73-Czc0zjJ5PbpKf3ZFTHWaTqm6-BoR3kYdsaS8JHU_-9G_Sxb0P79tzwuonbra4FUWTYwm65QLKvfQJVxa94cMiDAPA3M9L9KwwffQ'

const INSTAGRAM_IMGS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBzoyzuR_bXNCbAzhkU8IeJQdsOazfM5CBAZ2uQVloUMSC4wAacnmqjMXKYaXeZPqLsOqrQx80Idn4ODdgZqX6vTCBNpkaGtwSKevXtkBRFoCycBuU-H4JDcOpJxfrVTLChLLfy1t9cG86BV6hhBCvnjj9dZFt6M4yuiiGLbyUZuCSHVAuCyq65JRs25V8w0S1SbsGsBeOK_V-QuxedHpSi_zaDPAj2dKXkkMLXbJWhim76_cmv9PqKWw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA1rsyF3_uzlW4qYmpux2eb24rY_LozzEHjahHALBV__rXcrGIHM9_s8V6HuZVfuo2z-_57kHFDopZ4v55CUOspsfLxXfTQjuWMdfsJQR9uTVH49KqNck_0H-9y3iLTp-JGmqDN969IEPfqa8fTiuH0GKtVSixFwg8s8q1P9IChj11E1KmK17BU_PwsoEu1uWIhFVgeSZmg6lGKBKR7t_FjrlJ3gdwEU8_sPsWJGNcPqHCB7nJfem8fCg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBQzKRVrDRVGEFvFjGAGH4lUqWDSi50eShqh_Rl5v9DTSC_2ioh_7LHQzP4W4sYP_uD_FlKoV61IueBykPy6DD7hbfMnLOaKLoYM1nMEqjO1yEm08u4PUb9eekMHdoJKVeFsuhz7PnQT0cOMWGidCoke1EiyFzNehob_rAFbdymCmI2FF384-0mbZ1ZwiUng3DqUnEPr1O6x7xvzqLEJf6oAmsDkv_Kf8Ee3an6luC-lXESRtaqotnODg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAfM0a5VFPykpCWfrEcnB0ti0gYUnvrf8Vh3Zl9xj1jrS_w57QUGlRJeVEYNFpxW3-gLxhOLpdUQO6RKOFGTWWpE95Gjzx5ZkfsWa3jBqNgYJkOZQhKHui_5MxjjAyzF_4gQf1KFX2QImxumZNjIQzYdUkA_WkulUjNWDq6RQlswDw9MtIIf0z1_utKZ-trmucqZKATdNcGoMCOL__7E0PukvYLSCokIB0TVWb4ldcV-iguZytMSYi8HA',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDqVmfQ9i9Jw3eL7YAmUlbbx7gFFnjvWrjxxv7d6BDsgSNCBMdn8FjBZBESBbBkJPdV2HAVv-YCpvQYaSrBDx5LmwyGPi05AmIUnh8z7qnPvU3mr8xvR7pxXUfwcxsNYzx0sdfZp5_DQeFnuekV8oXW4-C7qQUOXuL7Gw2MKiiqMYaQ0vmYGRtnfPIGaN9CJPDysqK8lWtf3EhNpubKHtjWyNMTRNwptvPGHQdjcIuhra8UEm1Ck_yr2Q',
]

const VALUES = [
  { icon: 'cycle', title: 'Ethically Made', desc: 'We partner with the best, ethical factories around the world.' },
  { icon: 'translate', title: 'Radical Transparency', desc: 'We share the true cost of every product we make.' },
  { icon: 'eco', title: 'Sustainable Materials', desc: 'Made to last using premium, low-impact materials.' },
]

const MARQUEE_WORDS = [
  'Radical Transparency',
  '·',
  'Ethically Made',
  '·',
  'Sustainable Materials',
  '·',
  'Premium Quality',
  '·',
  'Fair Pricing',
  '·',
]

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

function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])

  return (
    <section ref={ref} className="relative h-[870px] overflow-hidden -mt-[104px]">
      <motion.div
        style={{ backgroundImage: `url('${HERO_BG}')`, y, scale: heroScale }}
        className="absolute inset-0 bg-cover bg-center"
      />
      <div className="absolute inset-0 bg-black/10" />
      <motion.div
        style={{ opacity: heroOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-margin-mobile"
      >
        <motion.h2
          initial={{ opacity: 0, y: 32, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display-xl text-display-xl mb-4"
        >
          Your Cozy Era
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-body-lg text-body-lg mb-8 max-w-xl"
        >
          Ethically made knitwear designed for longevity. Soft on your skin, light on the planet.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-4"
        >
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/collections/women"
              className="block bg-white text-primary px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-off-white transition-colors"
            >
              Shop Women
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/collections/men"
              className="block bg-white text-primary px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-off-white transition-colors"
            >
              Shop Men
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function EditorialCard({ col }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <div ref={ref} className={`relative group overflow-hidden ${col.bg} aspect-[4/5] cursor-pointer`}>
      <Link to="/collections/new-arrivals">
        <motion.img
          src={col.image}
          alt={col.alt}
          style={{ scale: imgScale, y: imgY }}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          loading="lazy"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-end p-12 text-white">
          <motion.h4
            className="font-headline-lg text-headline-lg mb-4 italic"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {col.title}
          </motion.h4>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button className="bg-white text-primary px-6 py-2 font-label-caps text-label-caps uppercase hover:bg-off-white transition-all">
              {col.cta}
            </button>
          </motion.div>
        </div>
      </Link>
    </div>
  )
}

export default function Home() {
  const ethicalRef = useRef(null)
  const { scrollYProgress: ethicalScroll } = useScroll({ target: ethicalRef, offset: ['start end', 'end start'] })
  const ethicalBgY = useTransform(ethicalScroll, [0, 1], ['-10%', '10%'])

  return (
    <div className="-mt-[104px]">
      <HeroSection />

      {/* Shop by Category */}
      <section className="ev-container py-section-gap">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h3 className="font-headline-md text-headline-md uppercase tracking-widest mb-2">Shop by Category</h3>
          </div>
        </ScrollReveal>
        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-3 md:grid-cols-6 gap-gutter"
        >
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.id} variants={staggerItem}>
              <CategoryCard category={cat} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Scroll Velocity Marquee */}
      <section className="border-y border-primary-fixed py-6 overflow-hidden">
        <ScrollVelocityMarquee baseVelocity={-0.5}>
          <span className="font-label-caps text-[13px] uppercase tracking-[0.2em] text-secondary">
            {MARQUEE_WORDS.join('  ')}
          </span>
        </ScrollVelocityMarquee>
      </section>

      {/* Featured Collections with parallax images */}
      <section className="ev-container py-section-gap">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid md:grid-cols-3 gap-8"
        >
          {COLLECTIONS.map((col) => (
            <motion.div key={col.id} variants={staggerItem}>
              <EditorialCard col={col} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Ethical Impact Banner with Parallax */}
      <section ref={ethicalRef} className="relative h-[400px] overflow-hidden my-section-gap">
        <motion.div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: `url('${ETHICAL_BG}')`, y: ethicalBgY }}
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
        <ScrollReveal className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-margin-mobile">
          <span className="font-label-caps text-label-caps uppercase mb-4 tracking-[0.2em]">Our Commitment</span>
          <h3 className="font-display-xl text-display-xl mb-6">Radical Transparency</h3>
          <p className="max-w-2xl mb-8 font-body-lg text-body-lg opacity-90">
            We believe customers have a right to know what their clothes cost to make and where they were produced.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/about"
              className="border border-white text-white px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-white hover:text-primary transition-all"
            >
              Learn More
            </Link>
          </motion.div>
        </ScrollReveal>
      </section>

      {/* Product Showcase — Cinematic Scroll Float */}
      <section className="ev-container py-section-gap">
        <ScrollReveal>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="font-headline-md text-headline-md mb-2">Everlane Favorites</h3>
              <p className="text-secondary">Highly-rated essentials for your everyday rotation.</p>
            </div>
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 border border-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 border border-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </ScrollReveal>
        <ProductShowcase products={PRODUCTS.slice(0, 4)} />
      </section>

      {/* Testimonial */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="ev-container flex flex-col md:flex-row items-center gap-16">
          <ScrollReveal className="md:w-1/2 order-2 md:order-1">
            <div className="max-w-md">
              <div className="flex space-x-1 mb-6 text-primary">
                {[1, 2, 3, 4, 5].map((s) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: s * 0.08, type: 'spring', stiffness: 400, damping: 15 }}
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </motion.span>
                ))}
              </div>
              <h3 className="font-display-xl text-display-xl italic mb-8 leading-tight">
                "I love the brand's transparency and the alpaca check shirt just feels premium."
              </h3>
              <p className="font-label-caps text-label-caps uppercase text-secondary">
                — LIZ EPPS, REAL EVERLANE CUSTOMER
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal className="md:w-1/2 order-1 md:order-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <img
                src={TESTIMONIAL_IMG}
                alt="Customer wearing Everlane"
                className="w-full aspect-square object-cover shadow-xl"
              />
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Instagram Grid */}
      <section className="py-section-gap">
        <div className="ev-container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h3 className="font-headline-md text-headline-md uppercase tracking-widest mb-2">Everlane On You</h3>
              <p className="text-secondary">Tag @everlane and use #EverlaneOnYou to be featured.</p>
            </div>
          </ScrollReveal>
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4"
          >
            {INSTAGRAM_IMGS.map((src, i) => (
              <motion.div key={i} variants={staggerItem} className="overflow-hidden">
                <motion.img
                  src={src}
                  alt={`Everlane on you ${i + 1}`}
                  className="w-full aspect-square object-cover cursor-pointer"
                  loading="lazy"
                  whileHover={{ scale: 1.08, filter: 'brightness(1.05)' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Row */}
      <section className="border-y border-primary-fixed py-16">
        <div className="ev-container grid md:grid-cols-3 gap-12 text-center">
          {VALUES.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.1} className="flex flex-col items-center">
              <motion.span
                className="material-symbols-outlined text-4xl mb-4"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                {v.icon}
              </motion.span>
              <h5 className="font-label-caps text-label-caps uppercase mb-2">{v.title}</h5>
              <p className="text-secondary text-sm">{v.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  )
}
