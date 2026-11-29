import React from 'react';

interface CardProps {
  variant?: 'default' | 'glass' | 'mint' | 'accent' | 'rose';
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  title,
  subtitle,
  icon,
  action,
  className = '',
  onClick,
  children,
}) => {
  const variantClasses: Record<NonNullable<CardProps['variant']>, string> = {
    default: 'bg-white border border-soft-mint shadow-md',
    glass: 'bg-white/85 backdrop-blur-md border border-emerald/25 shadow-lg',
    mint: 'bg-soft-mint/90 border border-emerald/35 shadow-md',
    accent: 'bg-white border-2 border-vibrant-red/25 shadow-md',
    rose: 'bg-soft-rose/90 border border-vibrant-red/30 shadow-sm',
  };

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`rounded-2xl p-5 transition-all duration-200 ${variantClasses[variant]} ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.99]' : ''
      } ${className}`}
    >
      {(title || icon || action) && (
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-11 h-11 rounded-xl bg-deep-green/10 text-deep-green flex items-center justify-center shrink-0">
                {icon}
              </div>
            )}
            <div>
              {title && (
                <h3 className="text-lg font-bold text-main-text font-telugu leading-snug">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-secondary-text font-telugu mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
