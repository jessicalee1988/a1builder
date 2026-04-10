import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card = ({ children, className, hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      className={cn(
        'bg-white rounded-[2rem] p-6 shadow-xl shadow-blue-900/5 border border-blue-50',
        className
      )}
    >
      {children}
    </motion.div>
  );
};
