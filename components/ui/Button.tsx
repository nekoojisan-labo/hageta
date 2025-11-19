import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, fullWidth = false, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group relative overflow-hidden
        bg-brand-cta hover:bg-brand-ctaHover text-white
        font-bold text-lg md:text-xl py-4 px-8 rounded-full
        shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300
        flex items-center justify-center gap-2
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${className}
      `}
    >
      <span className="relative z-10">{children}</span>
      <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
    </button>
  );
};