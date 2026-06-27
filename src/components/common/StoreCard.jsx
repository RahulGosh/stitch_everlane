import { MapPin, Clock, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export default function StoreCard({ store }) {
  return (
    <div className="group">
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden bg-surface-container mb-5">
        <img
          src={store.image}
          alt={store.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-headline-md text-headline-md">{store.city}</h3>
            {store.isNew && (
              <span className="font-label-caps text-[9px] uppercase bg-sale-red text-white px-1.5 py-0.5">
                New
              </span>
            )}
          </div>
          <p className="text-secondary text-sm">{store.neighborhood}</p>
        </div>
        <button className="font-label-caps text-label-caps uppercase text-[10px] border border-primary px-3 py-2 hover:bg-primary hover:text-white transition-all">
          Get Directions
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-2 text-sm text-secondary">
          <MapPin size={14} className="flex-shrink-0 mt-0.5" />
          <span>{store.address}</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-secondary">
          <Clock size={14} className="flex-shrink-0 mt-0.5" />
          <span>{store.hours}</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-secondary">
          <Phone size={14} className="flex-shrink-0 mt-0.5" />
          <span>{store.phone}</span>
        </div>
      </div>
    </div>
  )
}
