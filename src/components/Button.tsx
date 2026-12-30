import React from 'react';
import {Link} from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#4568FF] text-white hover:bg-[#2F52EB] border border-transparent shadow-sm',
  secondary:
    'bg-white text-[#171717] border border-[#EAEAEA] hover:border-[#171717] hover:bg-[#F4F5F7]',
  dark:
    'bg-[#171717] text-white hover:bg-[#2A2A2A] border border-transparent',
  'outline-light':
    'bg-transparent text-white border border-white/25 hover:bg-white hover:text-[#171717]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13px] min-h-[40px]',
  md: 'px-6 py-3 text-[14px] min-h-[44px]',
  lg: 'px-7 py-3 text-[15px] min-h-[48px]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 rounded-[4px] transition-all duration-200 cursor-pointer active:translate-y-[0.5px] disabled:opacity-55 disabled:cursor-not-allowed';

interface LinkButtonProps {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
}: LinkButtonProps) {
  return (
    <Link to={to} className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </Link>
  );
}

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export function ActionButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
