import React from 'react';
import { Mic, Square, Loader2, AlertCircle } from 'lucide-react';

interface MicrophoneButtonProps {
  status: 'idle' | 'listening' | 'processing' | 'error';
  onClick: () => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({
  status,
  onClick,
  disabled = false,
  label,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative flex items-center justify-center">
        {status === 'listening' && (
          <>
            <span className="absolute w-28 h-28 rounded-full bg-emerald/40 mic-pulse-ring pointer-events-none" />
            <span className="absolute w-24 h-24 rounded-full bg-vibrant-red/30 mic-pulse-ring-2 pointer-events-none" />
          </>
        )}

        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          aria-label={label || 'Toggle microphone'}
          className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 active:scale-95 disabled:opacity-50 ${
            status === 'listening'
              ? 'bg-gradient-to-br from-vibrant-red to-red-700 text-white ring-4 ring-soft-mint'
              : status === 'error'
                ? 'bg-soft-rose text-vibrant-red border-2 border-vibrant-red/40'
                : 'bg-gradient-to-br from-deep-green to-emerald text-white hover:shadow-2xl'
          }`}
        >
          {status === 'listening' ? (
            <Square className="w-9 h-9 fill-current" />
          ) : status === 'processing' ? (
            <Loader2 className="w-10 h-10 animate-spin" />
          ) : status === 'error' ? (
            <AlertCircle className="w-10 h-10" />
          ) : (
            <Mic className="w-10 h-10" />
          )}
        </button>
      </div>
      {label && (
        <p className="mt-4 text-center text-base font-semibold text-main-text font-telugu">
          {label}
        </p>
      )}
    </div>
  );
};
