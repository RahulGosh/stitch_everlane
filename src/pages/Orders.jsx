import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, ChevronRight, ArrowLeft } from 'lucide-react'
import { PRODUCTS } from '@/data/products'
import { staggerContainer, staggerItem, fadeUp } from '@/animations/variants'

const MOCK_ORDERS = [
  {
    id: 'EV-2024-0891',
    date: 'Dec 14, 2024',
    status: 'Delivered',
    total: 243.00,
    items: [PRODUCTS[0], PRODUCTS[3]],
  },
  {
    id: 'EV-2024-0654',
    date: 'Nov 29, 2024',
    status: 'Delivered',
    total: 88.00,
    items: [PRODUCTS[1]],
  },
  {
    id: 'EV-2024-0412',
    date: 'Oct 5, 2024',
    status: 'Delivered',
    total: 50.00,
    items: [PRODUCTS[2]],
  },
]

const STATUS_COLORS = {
  Delivered: 'text-primary bg-primary/5',
  Shipped: 'text-blue-600 bg-blue-50',
  Processing: 'text-yellow-600 bg-yellow-50',
  Cancelled: 'text-sale-red bg-sale-red/10',
}

export default function Orders() {
  return (
    <div className="ev-container py-section-gap">
      <div className="max-w-2xl mx-auto">
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors font-label-caps text-label-caps uppercase text-[10px] mb-8"
        >
          <ArrowLeft size={14} />
          Back to Profile
        </Link>

        <h1 className="font-headline-lg text-headline-lg mb-2">Your Orders</h1>
        <p className="text-secondary text-sm mb-10">{MOCK_ORDERS.length} orders placed</p>

        {MOCK_ORDERS.length === 0 ? (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center py-20"
          >
            <Package size={48} className="text-outline mx-auto mb-4" strokeWidth={1} />
            <h2 className="font-headline-md text-headline-md mb-3">No orders yet</h2>
            <p className="text-secondary mb-8">When you place an order, it will appear here.</p>
            <Link
              to="/collections/women"
              className="bg-primary text-white px-10 py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity"
            >
              Shop Now
            </Link>
          </motion.div>
        ) : (
          <motion.ul
            variants={staggerContainer(0.1)}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {MOCK_ORDERS.map((order) => (
              <motion.li
                key={order.id}
                variants={staggerItem}
                className="border border-primary-fixed"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-5 bg-surface-container-low border-b border-primary-fixed">
                  <div className="flex flex-wrap gap-x-8 gap-y-1">
                    <div>
                      <p className="font-label-caps text-[10px] uppercase text-secondary">Order</p>
                      <p className="text-sm font-medium mt-0.5">{order.id}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-[10px] uppercase text-secondary">Date</p>
                      <p className="text-sm mt-0.5">{order.date}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-[10px] uppercase text-secondary">Total</p>
                      <p className="text-sm font-medium mt-0.5">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-label-caps text-[10px] uppercase px-2 py-1 ${STATUS_COLORS[order.status] || ''}`}>
                      {order.status}
                    </span>
                    <ChevronRight size={16} className="text-secondary" />
                  </div>
                </div>

                {/* Items */}
                <div className="p-5">
                  <div className="flex gap-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="relative">
                        <div className="w-16 h-20 bg-surface-container overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    ))}
                    <div className="flex flex-col justify-center ml-2">
                      <p className="text-sm font-medium">{order.items[0].name}</p>
                      {order.items.length > 1 && (
                        <p className="text-secondary text-xs mt-0.5">+{order.items.length - 1} more item{order.items.length > 2 ? 's' : ''}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button className="flex-1 border border-primary py-2.5 font-label-caps text-[10px] uppercase hover:bg-primary hover:text-white transition-all">
                      View Details
                    </button>
                    {order.status === 'Delivered' && (
                      <button className="border border-primary-fixed px-4 py-2.5 font-label-caps text-[10px] uppercase text-secondary hover:border-primary hover:text-primary transition-colors">
                        Reorder
                      </button>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </div>
  )
}
