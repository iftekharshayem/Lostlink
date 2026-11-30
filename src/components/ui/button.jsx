import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-teal text-white shadow-sm hover:bg-[#0e938b]',
        primary: 'bg-teal text-white shadow-sm hover:bg-[#0e938b]',
        secondary: 'border border-slate-200 bg-white text-navy hover:bg-slate-50',
        outline: 'border border-slate-200 bg-transparent text-navy hover:bg-slate-50',
        ghost: 'text-slate-600 hover:bg-slate-100',
        dark: 'bg-navy text-white hover:bg-[#1b4264]',
        destructive: 'bg-rose-600 text-white hover:bg-rose-700',
        danger: 'bg-rose-50 text-rose-700 hover:bg-rose-100'
      },
      size: {
        default: 'h-10 px-4 py-2',
        md: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-lg px-3 text-xs',
        lg: 'h-12 rounded-xl px-5',
        icon: 'h-10 w-10'
      },
      block: { true: 'w-full', false: '' }
    },
    defaultVariants: { variant: 'default', size: 'default', block: false }
  }
)

const Button = React.forwardRef(({ className, variant, size, block, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button'
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size, block, className }))} {...props} />
})
Button.displayName = 'Button'

export { Button, buttonVariants }
