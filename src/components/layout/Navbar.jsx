import { useState, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, User, ShoppingBag, Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { NAV_LINKS, SECONDARY_NAV } from '@/data/navigation'
import { useNavbar } from '@/hooks/useNavbar'
import { useCart } from '@/contexts/CartContext'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'
import SearchOverlay from './SearchOverlay'

export default function Navbar() {
  const location = useLocation()
  const { hidden, blurred } = useNavbar()
  const { count } = useCart()

  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [megaTimeout, setMegaTimeout] = useState(null)

  const openMega = useCallback(() => {
    if (megaTimeout) clearTimeout(megaTimeout)
    setMegaOpen(true)
  }, [megaTimeout])

  const closeMega = useCallback(() => {
    const t = setTimeout(() => setMegaOpen(false), 120)
    setMegaTimeout(t)
  }, [])

  const isHome = location.pathname === '/'
  const hasMega = location.pathname !== '/mega'

  return (
    <>
      <motion.header
        animate={{
          y: hidden ? '-100%' : '0%',
          backgroundColor: blurred ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,1)',
          boxShadow: blurred ? '0 1px 0 rgba(0,0,0,0.06)' : '0 1px 0 rgba(0,0,0,0.08)',
          backdropFilter: blurred ? 'blur(12px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 w-full z-50 border-b border-primary"
        style={{ willChange: 'transform' }}
      >
        {/* Main nav row */}
        <div className="ev-container flex justify-between items-center h-16 relative">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-1 hover:opacity-60 transition-opacity"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* Desktop left nav */}
          <nav className="hidden md:flex items-center gap-8 h-full">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onMouseEnter={link.hasMega ? openMega : closeMega}
                  onMouseLeave={link.hasMega ? closeMega : undefined}
                  className={`font-label-caps text-label-caps uppercase transition-colors duration-200 py-5 nav-underline${
                    isActive ? ' border-b-2 border-primary text-primary' : ' text-secondary hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Centered logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link to="/">
              <h1 className="font-display-xl text-[28px] md:text-display-xl tracking-tighter text-primary select-none">
                EVERLANE
              </h1>
            </Link>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 md:gap-5">
            <button
              onClick={() => setSearchOpen(true)}
              className="hover:opacity-60 transition-opacity p-1"
              aria-label="Open search"
            >
              <Search size={20} />
            </button>
            <Link
              to="/login"
              className="hidden md:block hover:opacity-60 transition-opacity p-1"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            <Link
              to="/cart"
              className="relative hover:opacity-60 transition-opacity p-1"
              aria-label={`Cart (${count} items)`}
            >
              <ShoppingBag size={20} />
              {count > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold"
                >
                  {count}
                </motion.span>
              )}
            </Link>
          </div>
        </div>

        {/* Secondary nav (mega_navigation style) */}
        <div
          className="hidden md:flex ev-container justify-center gap-6 py-2 border-t border-surface-container"
          onMouseEnter={closeMega}
        >
          {SECONDARY_NAV.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`font-label-caps text-[10px] uppercase tracking-[0.08em] transition-colors hover:text-primary ${
                link.isRed ? 'text-sale-red hover:text-sale-red' : 'text-secondary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </motion.header>

      {/* Mega Menu */}
      <div onMouseEnter={openMega} onMouseLeave={closeMega}>
        <MegaMenu open={megaOpen} />
      </div>

      {/* Mobile Menu */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Search Overlay */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
