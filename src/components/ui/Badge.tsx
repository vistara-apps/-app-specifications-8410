import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'profit' | 'loss' | 'neutral' | 'primary';
  className?: string;
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-profit/10 text-profit': variant === 'profit',
          'bg-loss/10 text-loss': variant === 'loss',
          'bg-surface text-textMuted': variant === 'neutral',
          'bg-primary/10 text-primary': variant === 'primary',
        },
        className
      )}
    >
      {children}
    </span>
  );
}