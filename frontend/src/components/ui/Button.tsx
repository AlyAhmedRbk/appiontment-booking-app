import type { ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading,
  className, 
  disabled,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-glow hover:brightness-110",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "border border-border bg-transparent hover:bg-white/5",
    ghost: "bg-transparent hover:bg-white/5 text-muted-foreground hover:text-foreground",
    accent: "bg-accent text-accent-foreground shadow-premium"
  }

  const sizes = {
    sm: "h-9 px-4 text-sm rounded-xl",
    md: "h-11 px-6 rounded-2xl",
    lg: "h-14 px-8 text-base rounded-3xl"
  }

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props as any}
    >
      {isLoading ? (
        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </motion.button>
  )
}