'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-bold transition-all duration-300 uppercase tracking-wider',
          {
            'bg-accent hover:bg-accent-dark text-white': variant === 'primary',
            'border-2 border-white hover:bg-white hover:text-dark text-white': variant === 'outline',
            'hover:text-accent text-white': variant === 'ghost',
          },
          {
            'px-4 py-2 text-xs': size === 'sm',
            'px-8 py-4 text-sm': size === 'md',
            'px-12 py-5 text-base': size === 'lg',
          },
          'disabled:opacity-50 disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
