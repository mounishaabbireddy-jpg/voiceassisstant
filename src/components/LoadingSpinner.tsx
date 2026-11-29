import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text, size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-12 h-12' : 'w-8 h-8';
  return (
    <div className="flex flex-col items-center justify-center p-6 gap-3">
      <Loader2 className={`${iconSize} text-deep-green animate-spin`} />
      {text && <p className="text-sm font-medium text-secondary-text font-telugu">{text}</p>}
    </div>
  );
};
