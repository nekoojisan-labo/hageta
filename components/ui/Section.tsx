import React, { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: 'light' | 'white' | 'warm' | 'dark';
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  className = '', 
  id,
  background = 'light' 
}) => {
  const bgClasses = {
    light: 'bg-slate-50',
    white: 'bg-white',
    warm: 'bg-yellow-50/50',
    dark: 'bg-slate-900 text-white',
  };

  return (
    <section id={id} className={`py-16 md:py-24 px-6 md:px-12 lg:px-20 ${bgClasses[background]} ${className}`}>
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
};