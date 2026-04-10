import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'yellow';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-deep-blue text-white hover:bg-blue-700 shadow-lg shadow-blue-200',
      secondary: 'bg-soft-pink text-deep-pink hover:bg-pink-100',
      yellow: 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500 shadow-lg shadow-yellow-100',
      outline: 'border-2 border-deep-blue text-deep-blue hover:bg-blue-50',
      ghost: 'text-deep-blue hover:bg-blue-50',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-xl',
      md: 'px-6 py-3 text-base rounded-2xl font-bold',
      lg: 'px-8 py-4 text-lg rounded-3xl font-black',
      xl: 'px-10 py-6 text-2xl rounded-[2rem] font-black tracking-wide',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'inline-flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
