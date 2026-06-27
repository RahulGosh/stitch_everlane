import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const messages = [
  'Free shipping on orders over $100. Always.',
  'Get early access on launches and offers. Sign up for texts.',
  'Ethical factories. Radical transparency. Better prices.',
]

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx((i) => (i + 1) % messages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 1, 1] }}
          className="bg-primary text-on-primary overflow-hidden"
        >
          <div className="py-2 px-4 text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
                className="font-label-caps text-label-caps uppercase tracking-[0.15em]"
              >
                {messages[msgIdx]}{' '}
                <Link to="/signup" className="underline underline-offset-2 hover:opacity-80 transition-opacity">
                  Sign up →
                </Link>
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
