import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Package, Heart, Settings, LogOut, ChevronRight } from 'lucide-react'
import { useWishlist } from '@/contexts/WishlistContext'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/variants'

const MOCK_USER = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  memberSince: 'March 2022',
  points: 240,
}

const MENU_ITEMS = [
  { icon: Package, label: 'Orders', href: '/profile/orders', desc: 'Track and manage your orders' },
  { icon: Heart, label: 'Wishlist', href: '/wishlist', desc: 'Your saved items' },
  { icon: Settings, label: 'Account Settings', href: '/profile/settings', desc: 'Update your info and preferences' },
]

export default function Profile() {
  const { count } = useWishlist()

  return (
    <div className="ev-container py-section-gap">
      <div className="max-w-xl mx-auto">
        {/* Avatar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-6 mb-12 pb-12 border-b border-primary-fixed"
        >
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <User size={28} className="text-white" />
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md">{MOCK_USER.name}</h1>
            <p className="text-secondary text-sm">{MOCK_USER.email}</p>
            <p className="text-secondary text-xs mt-1">Member since {MOCK_USER.memberSince}</p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-4 mb-12"
        >
          {[
            { label: 'Orders', value: '12' },
            { label: 'Wishlist', value: String(count) },
            { label: 'Points', value: String(MOCK_USER.points) },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="text-center border border-primary-fixed p-6"
            >
              <p className="font-display-xl text-[28px] tracking-tighter mb-1">{stat.value}</p>
              <p className="font-label-caps text-[10px] uppercase text-secondary">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Menu */}
        <motion.nav
          variants={staggerContainer(0.07)}
          initial="hidden"
          animate="visible"
          className="divide-y divide-primary-fixed"
        >
          {MENU_ITEMS.map(({ icon: Icon, label, href, desc }) => (
            <motion.div key={label} variants={staggerItem}>
              <Link
                to={href}
                className="flex items-center gap-4 py-5 hover:opacity-70 transition-opacity group"
              >
                <div className="w-9 h-9 border border-primary-fixed flex items-center justify-center flex-shrink-0">
                  <Icon size={16} />
                </div>
                <div className="flex-1">
                  <p className="font-body-md font-semibold text-sm">{label}</p>
                  <p className="text-secondary text-xs mt-0.5">{desc}</p>
                </div>
                <ChevronRight size={16} className="text-secondary group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        {/* Logout */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mt-12 pt-8 border-t border-primary-fixed">
          <button className="flex items-center gap-3 text-secondary hover:text-primary transition-colors font-label-caps text-label-caps uppercase">
            <LogOut size={16} />
            Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  )
}
