import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/types';

const LANGUAGES: { code: Language; native: string; label: string }[] = [
  { code: 'te', native: 'తెలుగు', label: 'Telugu' },
  { code: 'ta', native: 'தமிழ்', label: 'Tamil' },
  { code: 'hi', native: 'हिन्दी', label: 'Hindi' },
  { code: 'en', native: 'English', label: 'English' },
];

export const LanguageSelector: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-secondary-text">
        <Globe className="w-4 h-4 text-deep-green" />
        <span>భాష / Language</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {LANGUAGES.map((item) => {
          const active = language === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setLanguage(item.code)}
              aria-pressed={active}
              className={`min-h-[48px] px-2 py-2 rounded-xl flex flex-col items-center justify-center transition-all duration-200 border ${
                active
                  ? 'bg-gradient-to-br from-deep-green to-emerald text-white border-deep-green shadow-md scale-[1.02]'
                  : 'bg-white text-main-text border-soft-mint hover:bg-soft-mint'
              }`}
            >
              <span className="text-sm sm:text-base font-bold leading-tight">{item.native}</span>
              <span
                className={`text-[10px] mt-0.5 ${
                  active ? 'text-soft-mint' : 'text-secondary-text'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
