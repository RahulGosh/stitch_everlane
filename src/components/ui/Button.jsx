import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

const variants = {
  primary: 'bg-primary text-on-primary hover:opacity-85',
  secondary: 'bg-transparent border border-primary text-primary hover:bg-primary hover:text-on-primary',
  ghost: 'bg-transparent text-primary hover:opacity-60',
  white: 'bg-white text-primary hover:bg-off-white',
  'white-outline': 'bg-transparent border border-white text-white hover:bg-white hover:text-primary',
}

const sizes = {
  sm: 'px-4 py-2 text-[10px]',
  md: 'px-6 py-3 text-label-caps',
  lg: 'px-8 py-4 text-label-caps',
  xl: 'px-12 py-4 text-label-caps',
}

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    className,
    children,
    disabled,
    loading,
    asChild,
    ...props
  },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileHover={{ y: disabled ? 0 : -1 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center gap-2',
        'font-label-caps uppercase tracking-[0.08em]',
        'transition-all duration-200',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        children
      )}
    </motion.button>
  )
})

export default Button
