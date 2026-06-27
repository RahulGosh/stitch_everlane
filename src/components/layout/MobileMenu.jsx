import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { NAV_LINKS, FOOTER_LINKS } from '@/data/navigation'

export default function MobileMenu({ open, onClose }) {
  const location = useLocation()

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 h-full w-[85vw] max-w-[360px] bg-white z-50 flex flex-col overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-primary-fixed">
              <Link to="/" onClick={onClose} className="font-display-xl text-[22px] tracking-tighter">
                EVERLANE
              </Link>
              <button
                onClick={onClose}
                className="p-1 hover:opacity-60 transition-opacity"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col px-6 py-6 gap-1 flex-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.href}
                    onClick={onClose}
                    className="block py-3 font-label-caps text-label-caps uppercase tracking-widest border-b border-primary-fixed/50 hover:opacity-60 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <div className="mt-8 grid grid-cols-2 gap-4">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="text-center border border-primary py-2.5 font-label-caps text-label-caps uppercase text-[10px] hover:bg-primary hover:text-white transition-all"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={onClose}
                  className="text-center bg-primary text-white py-2.5 font-label-caps text-label-caps uppercase text-[10px] hover:opacity-80 transition-opacity"
                >
                  Sign Up
                </Link>
              </div>
            </nav>

            {/* Bottom links */}
            <div className="px-6 py-6 border-t border-primary-fixed">
              <div className="flex gap-6">
                {['Stores', 'About', 'Sustainability'].map((label) => (
                  <Link
                    key={label}
                    to={`/${label.toLowerCase()}`}
                    onClick={onClose}
                    className="text-[11px] text-secondary uppercase tracking-wider hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
