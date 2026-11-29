import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface PatientStatementCardProps {
  originalText: string;
  organizedEnglish: string;
}

export const PatientStatementCard: React.FC<PatientStatementCardProps> = ({
  originalText,
  organizedEnglish,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-3">
      <div className="mint-card p-5 relative overflow-hidden">
        <Quote className="w-8 h-8 text-emerald/35 absolute top-3 right-3" />
        <p className="text-xs font-bold uppercase tracking-wider text-deep-green mb-2 font-telugu">
          {t('patientStatementLabel')}
        </p>
        <p className="text-lg sm:text-xl font-semibold text-main-text font-telugu leading-relaxed">
          “{originalText}”
        </p>
      </div>

      {organizedEnglish && (
        <div className="bg-white rounded-2xl p-4 border border-emerald/35 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-deep-green mb-1.5">
            <Sparkles className="w-4 h-4 text-vibrant-red" />
            <span>{t('extractedInfoLabel')}</span>
          </div>
          <p className="text-sm sm:text-base text-main-text font-medium">{organizedEnglish}</p>
          <p className="text-[11px] text-secondary-text mt-2 font-telugu">
            {t('prototypeBadge')}
          </p>
        </div>
      )}
    </div>
  );
};
