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
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function Login() {
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800))
    toast.success('Welcome back!')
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
          <h1 className="font-headline-md text-headline-md mb-2">Welcome back</h1>
          <p className="text-secondary text-sm">Sign in to your account</p>
        </div>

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

          <div>
            <label className="block font-label-caps text-[10px] uppercase text-secondary mb-1.5">Password</label>
            <div className="relative">
              <input
                {...register('password')}
                type={showPwd ? 'text' : 'password'}
                placeholder="••••••••"
                className="w-full border border-outline-variant px-4 py-3 pr-10 text-sm outline-none focus:border-primary transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              >
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-sale-red text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs text-secondary hover:text-primary transition-colors">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-white py-4 font-label-caps text-label-caps uppercase hover:opacity-85 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-secondary mt-6">
          New to Everlane?{' '}
          <Link to="/signup" className="text-primary font-medium hover:underline">Create account</Link>
        </p>

        <div className="mt-8 pt-8 border-t border-primary-fixed">
          <p className="text-center text-xs text-secondary mb-4">Or continue with</p>
          <div className="grid grid-cols-2 gap-3">
            {['Google', 'Apple'].map((provider) => (
              <button
                key={provider}
                className="border border-primary-fixed py-3 text-xs font-medium hover:bg-surface-container transition-colors flex items-center justify-center gap-2"
              >
                {provider}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
