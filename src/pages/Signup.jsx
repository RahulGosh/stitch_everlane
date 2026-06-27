import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { fadeUp } from '@/animations/variants'

const schema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Must be at least 8 characters'),
  confirmPassword: z.string(),
  marketing: z.boolean().optional(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export default function Signup() {
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000))
    toast.success('Account created! Welcome to Everlane.')
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <Link to="/" className="font-display-xl text-[28px] tracking-tighter block mb-8">EVERLANE</Link>
          <h1 className="font-headline-md text-headline-md mb-2">Create your account</h1>
          <p className="text-secondary text-sm">Join Everlane for early access and exclusive offers.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">First Name</label>
              <input {...register('firstName')} placeholder="Jane" className="w-full border border-outline-variant px-3 py-3 text-sm outline-none focus:border-primary transition-colors" />
              {errors.firstName && <p className="text-sale-red text-xs mt-1">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">Last Name</label>
              <input {...register('lastName')} placeholder="Doe" className="w-full border border-outline-variant px-3 py-3 text-sm outline-none focus:border-primary transition-colors" />
              {errors.lastName && <p className="text-sale-red text-xs mt-1">{errors.lastName.message}</p>}
            </div>
          </div>

          <div>
            <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">Email</label>
            <input {...register('email')} type="email" placeholder="you@example.com" className="w-full border border-outline-variant px-4 py-3 text-sm outline-none focus:border-primary transition-colors" />
            {errors.email && <p className="text-sale-red text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">Password</label>
            <div className="relative">
              <input {...register('password')} type={showPwd ? 'text' : 'password'} placeholder="Min. 8 characters" className="w-full border border-outline-variant px-4 py-3 pr-10 text-sm outline-none focus:border-primary transition-colors" />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors">
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-sale-red text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">Confirm Password</label>
            <input {...register('confirmPassword')} type="password" placeholder="••••••••" className="w-full border border-outline-variant px-4 py-3 text-sm outline-none focus:border-primary transition-colors" />
            {errors.confirmPassword && <p className="text-sale-red text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input {...register('marketing')} type="checkbox" className="mt-0.5 accent-black" />
            <span className="text-xs text-secondary leading-relaxed">
              I'd like to receive early access to new products and exclusive offers from Everlane.
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {isSubmitting ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-xs text-secondary mt-4">
          By creating an account, you agree to our{' '}
          <Link to="#" className="underline hover:text-primary">Terms of Use</Link> and{' '}
          <Link to="#" className="underline hover:text-primary">Privacy Policy</Link>.
        </p>

        <p className="text-center text-sm text-secondary mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
