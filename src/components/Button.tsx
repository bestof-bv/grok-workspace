import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const button = cva(
  'inline-flex items-center justify-center gap-2 font-semibold rounded-md transition duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap',
  {
    variants: {
      variant: {
        primary: 'bg-brand-500 text-white hover:bg-brand-700',
        secondary: 'bg-white text-brand-500 border border-brand-500 hover:bg-brand-100',
        ghost: 'text-brand-500 hover:bg-brand-100',
        danger: 'bg-danger-500 text-white hover:brightness-95',
      },
      size: {
        l: 'h-10 px-4 text-sm',
        m: 'h-8 px-3 text-sm',
        s: 'h-7 px-2.5 text-xs',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'l' },
  }
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, leadingIcon, trailingIcon, children, ...props }, ref) => (
    <button ref={ref} className={button({ variant, size, className })} {...props}>
      {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
      {children}
      {trailingIcon && <span className="shrink-0">{trailingIcon}</span>}
    </button>
  )
);
Button.displayName = 'Button';
