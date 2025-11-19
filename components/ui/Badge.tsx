import React from 'react';

interface BadgeProps {
  text: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ text, className = '' }) => {
  return (
    <span className={`inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs md:text-sm font-bold tracking-wide border border-brand-primary/20 ${className}`}>
      {text}
    </span>
  );
};