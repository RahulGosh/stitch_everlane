import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FOOTER_LINKS } from '@/data/navigation'
import { fadeUp } from '@/animations/variants'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-primary mt-section-gap">
      <div className="ev-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="font-label-caps text-label-caps uppercase mb-6">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="font-body-md text-secondary-fixed-variant hover:text-primary transition-colors link-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Connect column */}
          <div>
            <h4 className="font-label-caps text-label-caps uppercase mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              {['public', 'camera', 'mail'].map((icon) => (
                <button
                  key={icon}
                  className="text-secondary hover:text-primary transition-colors"
                  aria-label={icon}
                >
                  <span className="material-symbols-outlined text-[20px]">{icon}</span>
                </button>
              ))}
            </div>
            {/* Newsletter */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2"
            >
              <p className="text-xs text-secondary mb-1 uppercase tracking-wider font-label-caps">
                Email updates
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 border border-outline-variant px-3 py-2 text-xs outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  className="bg-primary text-white px-3 py-2 text-[10px] uppercase tracking-wider font-label-caps hover:opacity-80 transition-opacity"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-fixed flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <Link to="/" className="font-display-xl text-[20px] tracking-tighter">
            EVERLANE
          </Link>
          <p className="text-body-md text-secondary text-sm">
            © {new Date().getFullYear()} Everlane. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-secondary">
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map((item) => (
              <Link
                key={item}
                to="#"
                className="hover:text-primary transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
