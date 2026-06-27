import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Lock, ChevronRight } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import toast from 'react-hot-toast'
import { fadeUp } from '@/animations/variants'

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  address: z.string().min(5, 'Please enter your address'),
  city: z.string().min(2, 'Required'),
  state: z.string().min(2, 'Required'),
  zip: z.string().min(5, 'Please enter a valid ZIP code'),
  country: z.string().min(1, 'Required'),
  cardName: z.string().min(2, 'Required'),
  cardNumber: z.string().regex(/^\d{16}$/, 'Enter a valid 16-digit card number'),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, 'Format: MM/YY'),
  cvv: z.string().regex(/^\d{3,4}$/, 'Enter a valid CVV'),
})

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">{label}</label>
      {children}
      {error && <p className="text-sale-red text-xs mt-1">{error}</p>}
    </div>
  )
}

const inputClass = 'w-full border border-outline-variant px-3 py-3 text-sm outline-none focus:border-primary transition-colors'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    clearCart()
    toast.success('Order placed successfully!', { duration: 4000 })
    navigate('/')
    setLoading(false)
  }

  if (items.length === 0) {
    return (
      <div className="ev-container py-section-gap text-center">
        <p className="text-secondary mb-6">Your bag is empty.</p>
        <Link to="/collections/women" className="bg-primary text-white px-8 py-4 font-label-caps text-label-caps uppercase">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="ev-container py-section-gap">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <Link to="/" className="font-display-xl text-[24px] tracking-tighter">EVERLANE</Link>
        <div className="flex items-center gap-2 text-secondary text-xs">
          <Lock size={12} />
          Secure Checkout
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex items-center gap-3 mb-12">
        {['Shipping', 'Payment', 'Review'].map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div className={`flex items-center gap-2 ${step >= i + 1 ? 'text-primary' : 'text-secondary'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                step > i + 1 ? 'bg-primary border-primary text-white' :
                step === i + 1 ? 'border-primary text-primary' :
                'border-primary-fixed text-secondary'
              }`}>
                {step > i + 1 ? '✓' : i + 1}
              </span>
              <span className="font-label-caps text-[10px] uppercase hidden sm:block">{s}</span>
            </div>
            {i < 2 && <ChevronRight size={14} className="text-outline" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-7 space-y-8">
            {step === 1 && (
              <motion.div variants={fadeUp} initial="hidden" animate="visible" className="space-y-6">
                <h2 className="font-headline-md text-headline-md">Shipping Information</h2>
                <Field label="Email" error={errors.email?.message}>
                  <input {...register('email')} type="email" placeholder="you@example.com" className={inputClass} />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="First Name" error={errors.firstName?.message}>
                    <input {...register('firstName')} placeholder="Jane" className={inputClass} />
                  </Field>
                  <Field label="Last Name" error={errors.lastName?.message}>
                    <input {...register('lastName')} placeholder="Doe" className={inputClass} />
                  </Field>
                </div>
                <Field label="Address" error={errors.address?.message}>
                  <input {...register('address')} placeholder="123 Main Street" className={inputClass} />
                </Field>
                <div className="grid grid-cols-6 gap-4">
                  <div className="col-span-3">
                    <Field label="City" error={errors.city?.message}>
                      <input {...register('city')} placeholder="New York" className={inputClass} />
                    </Field>
                  </div>
                  <div className="col-span-1">
                    <Field label="State" error={errors.state?.message}>
                      <input {...register('state')} placeholder="NY" className={inputClass} />
                    </Field>
                  </div>
                  <div className="col-span-2">
                    <Field label="ZIP" error={errors.zip?.message}>
                      <input {...register('zip')} placeholder="10001" className={inputClass} />
                    </Field>
                  </div>
                </div>
                <Field label="Country" error={errors.country?.message}>
                  <select {...register('country')} className={inputClass}>
                    <option value="">Select country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                  </select>
                </Field>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div variants={fadeUp} initial="hidden" animate="visible" className="space-y-6">
                <h2 className="font-headline-md text-headline-md">Payment</h2>
                <div className="bg-surface-container-low p-4 flex items-center gap-3 text-sm text-secondary">
                  <Lock size={14} />
                  Your payment information is encrypted and secure.
                </div>
                <Field label="Name on Card" error={errors.cardName?.message}>
                  <input {...register('cardName')} placeholder="Jane Doe" className={inputClass} />
                </Field>
                <Field label="Card Number" error={errors.cardNumber?.message}>
                  <input {...register('cardNumber')} placeholder="1234 5678 9012 3456" maxLength={16} className={inputClass} />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry (MM/YY)" error={errors.expiry?.message}>
                    <input {...register('expiry')} placeholder="12/28" maxLength={5} className={inputClass} />
                  </Field>
                  <Field label="CVV" error={errors.cvv?.message}>
                    <input {...register('cvv')} placeholder="123" maxLength={4} className={inputClass} />
                  </Field>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 border border-primary py-4 font-label-caps text-label-caps uppercase hover:bg-primary hover:text-white transition-all">
                    Back
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="flex-1 bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity">
                    Review Order
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div variants={fadeUp} initial="hidden" animate="visible" className="space-y-6">
                <h2 className="font-headline-md text-headline-md">Review Your Order</h2>
                <ul className="divide-y divide-primary-fixed">
                  {items.map((item) => (
                    <li key={item.cartKey} className="flex gap-4 py-4">
                      <div className="w-16 h-20 flex-shrink-0 bg-surface-container overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{item.name}</p>
                        <p className="text-secondary text-xs">{item.color} · {item.size}</p>
                        <p className="text-xs text-secondary">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 border border-primary py-4 font-label-caps text-label-caps uppercase hover:bg-primary hover:text-white transition-all">
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                    {loading ? 'Placing Order…' : 'Place Order'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-low p-6 lg:sticky lg:top-28">
              <h3 className="font-label-caps text-label-caps uppercase mb-4">Your Bag</h3>
              <ul className="space-y-3 mb-6">
                {items.map((item) => (
                  <li key={item.cartKey} className="flex justify-between text-sm">
                    <span className="text-secondary truncate pr-4">{item.name} × {item.quantity}</span>
                    <span className="flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-primary-fixed pt-4 space-y-2">
                <div className="flex justify-between text-sm text-secondary">
                  <span>Subtotal</span><span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-secondary">
                  <span>Shipping</span><span>{total >= 100 ? 'Free' : '$8.00'}</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t border-primary-fixed">
                  <span>Total</span>
                  <span>${(total >= 100 ? total : total + 8).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
