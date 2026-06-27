import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function CategoryCard({ category }) {
  return (
    <Link to={`/collections/${category.slug}`} className="group cursor-pointer block">
      <div className="aspect-[3/4] bg-surface-container mb-4 overflow-hidden">
        <img
          src={category.image}
          alt={category.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
          loading="lazy"
        />
      </div>
      <p className="font-label-caps text-label-caps uppercase text-center group-hover:underline underline-offset-2 transition-all">
        {category.name}
      </p>
    </Link>
  )
}
