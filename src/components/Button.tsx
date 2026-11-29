import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...rest
}) => {
  const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-gradient-to-r from-deep-green to-emerald text-white shadow-md hover:shadow-lg hover:brightness-105',
    secondary:
      'bg-soft-mint text-deep-green hover:bg-emerald/20 border border-emerald/30',
    outline:
      'border-2 border-deep-green text-deep-green bg-white/90 hover:bg-soft-mint',
    danger:
      'bg-vibrant-red text-white shadow-md hover:bg-red-800',
    ghost:
      'bg-transparent text-deep-green hover:bg-soft-mint/70',
    accent:
      'bg-gradient-to-r from-vibrant-red to-red-600 text-white font-bold shadow-md hover:brightness-105',
  };

  const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-3.5 py-2 text-sm min-h-[40px]',
    md: 'px-5 py-3 text-base min-h-[48px]',
    lg: 'px-6 py-3.5 text-lg min-h-[54px]',
    xl: 'px-8 py-4 text-lg font-bold min-h-[60px]',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...rest}
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : icon}
      <span>{children}</span>
    </button>
  );
};
