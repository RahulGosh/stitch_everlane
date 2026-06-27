import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail } from 'lucide-react'
import { fadeUp } from '@/animations/variants'

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
})

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000))
    setSent(true)
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <Link to="/" className="font-display-xl text-[28px] tracking-tighter block mb-8">EVERLANE</Link>
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h1 className="font-headline-md text-headline-md mb-2">Forgot your password?</h1>
                <p className="text-secondary text-sm">Enter your email and we'll send you a reset link.</p>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Mail size={24} className="text-white" />
                </div>
                <h1 className="font-headline-md text-headline-md mb-2">Check your inbox</h1>
                <p className="text-secondary text-sm">
                  We've sent a reset link to <strong>{getValues('email')}</strong>.
                  Check your spam if you don't see it.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!sent && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">Email</label>
              <input
                {...register('email')}
                type="email"
                placeholder="you@example.com"
                className="w-full border border-outline-variant px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
              />
              {errors.email && <p className="text-sale-red text-xs mt-1">{errors.email.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {isSubmitting ? 'Sending…' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-secondary mt-6">
          <Link to="/login" className="hover:text-primary transition-colors underline">Back to Sign In</Link>
        </p>
      </motion.div>
    </div>
  )
}
