import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'dark' | 'darker';
}

export const Card = ({
  children,
  hover = false,
  padding = 'md',
  variant = 'default',
  className = '',
  ...props
}: CardProps) => {
  const baseStyles = 'rounded-lg shadow-md transition-all duration-200';

  const variants = {
    default: 'bg-gray-800',
    dark: 'bg-gray-900',
    darker: 'bg-gray-950',
  };

  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverStyles = hover
    ? 'hover:bg-gray-700 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer'
    : '';

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
