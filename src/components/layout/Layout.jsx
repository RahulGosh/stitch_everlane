import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Navbar from './Navbar'
import AnnouncementBar from './AnnouncementBar'
import Footer from './Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import MagneticCursor from '@/components/animations/MagneticCursor'
import { pageTransition } from '@/animations/variants'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 768)
    const handleResize = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className={`min-h-screen flex flex-col ${isDesktop ? 'cursor-custom' : ''}`}>
      {isDesktop && <MagneticCursor />}
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar />
      <motion.main
        key={pathname}
        variants={pageTransition}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex-1 pt-[104px]"
      >
        {children}
      </motion.main>
      <Footer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 2500,
          style: {
            background: '#fff',
            color: '#1a1c1c',
            border: '1px solid #e2e2e2',
            borderRadius: '2px',
            padding: '12px 16px',
            fontSize: '13px',
            fontFamily: 'Inter, sans-serif',
          },
        }}
      />
    </div>
  )
}
