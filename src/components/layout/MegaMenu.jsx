import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MEGA_MENU_DATA } from '@/data/navigation'
import { megaMenuVariants, staggerContainer, staggerItem } from '@/animations/variants'

export default function MegaMenu({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={megaMenuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed left-0 right-0 bg-white z-40 border-b border-primary shadow-sm"
          style={{ top: '96px' }}
        >
          <div className="max-w-container-max mx-auto px-margin-desktop py-12 pb-16 grid grid-cols-12 gap-gutter">
            {/* Highlights */}
            <motion.div
              className="col-span-2"
              variants={staggerContainer(0.04, 0.05)}
              initial="hidden"
              animate="visible"
            >
              <h3 className="font-label-caps text-[10px] tracking-widest text-on-primary-container uppercase mb-6">
                Highlights
              </h3>
              <ul className="flex flex-col gap-3">
                {MEGA_MENU_DATA.highlights.map((item) => (
                  <motion.li key={item.label} variants={staggerItem}>
                    <Link
                      to={item.href}
                      className={`text-body-md hover:underline decoration-1 transition-all${item.isBold ? ' font-semibold' : ''}`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Featured Shops */}
            <motion.div
              className="col-span-3"
              variants={staggerContainer(0.04, 0.08)}
              initial="hidden"
              animate="visible"
            >
              <h3 className="font-label-caps text-[10px] tracking-widest text-on-primary-container uppercase mb-6">
                Featured Shops
              </h3>
              <ul className="flex flex-col gap-3">
                {MEGA_MENU_DATA.featuredShops.map((item) => (
                  <motion.li key={item.label} variants={staggerItem}>
                    <Link to={item.href} className="text-body-md hover:underline decoration-1 transition-all">
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Visual Promos */}
            <div className="col-span-7 grid grid-cols-2 gap-gutter">
              {MEGA_MENU_DATA.promos.map((promo, i) => (
                <motion.div
                  key={promo.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative cursor-pointer editorial-card overflow-hidden"
                >
                  <Link to={promo.href}>
                    <div className="aspect-[4/5] bg-surface-container overflow-hidden">
                      <img
                        src={promo.image}
                        alt={promo.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                      />
                    </div>
                    <div className="absolute bottom-6 left-6 text-white z-10">
                      <h4 className="font-headline-md text-headline-md mb-2">{promo.title}</h4>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </div>
                    <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-20" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
