import React from 'react';
import { AlertTriangle, PhoneCall, Hospital, ArrowLeft } from 'lucide-react';
import { EmergencyAlertResult } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

interface EmergencyAlertProps {
  alert: EmergencyAlertResult;
  onAcknowledge: () => void;
}

export const EmergencyAlert: React.FC<EmergencyAlertProps> = ({ alert, onAcknowledge }) => {
  const { language, t } = useLanguage();

  if (!alert.detected) return null;

  const localizedMessage = alert.message[language] || alert.message.te;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-vibrant-red text-white overflow-y-auto flex flex-col justify-between p-6 sm:p-10"
    >
      <div className="max-w-xl mx-auto w-full space-y-6 my-auto">
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-4 emergency-pulse">
            <AlertTriangle className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-telugu leading-tight">
            {t('emergencyTitle')}
          </h1>
          <p className="text-sm sm:text-base font-semibold bg-black/25 px-4 py-1.5 rounded-full mt-3">
            INDIA EMERGENCY HELPLINE: 112
          </p>
        </div>

        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/25 space-y-4">
          <p className="text-lg sm:text-xl font-bold font-telugu leading-relaxed">
            {localizedMessage}
          </p>
          {language !== 'en' && (
            <>
              <hr className="border-white/25" />
              <p className="text-base sm:text-lg font-medium leading-relaxed">
                {alert.message.en}
              </p>
            </>
          )}
          {alert.keywords.length > 0 && (
            <div className="pt-2 text-xs text-white/90">
              Flagged indicators: <span className="font-bold">{alert.keywords.join(', ')}</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <a
            href="tel:112"
            className="w-full min-h-[60px] rounded-2xl bg-white text-vibrant-red font-extrabold text-lg flex items-center justify-center gap-3 shadow-xl hover:bg-soft-rose transition"
          >
            <PhoneCall className="w-6 h-6" />
            <span className="font-telugu">Call 112 Emergency Services</span>
          </a>

          <div className="flex items-center justify-center gap-2 text-white/95 text-center py-2 font-telugu font-semibold">
            <Hospital className="w-5 h-5 shrink-0" />
            <span>{t('goNearestHospital')}</span>
          </div>
        </div>

        <div className="bg-black/25 rounded-xl p-4 text-xs sm:text-sm text-white/90 text-center space-y-1 font-telugu">
          <p>{t('emergencyDisclaimer')}</p>
          <p>
            Routine follow-up questions and AI summary generation are halted so emergency care is not delayed.
          </p>
        </div>

        <button
          type="button"
          onClick={onAcknowledge}
          className="w-full min-h-[48px] rounded-xl border-2 border-white/60 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition font-telugu"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('acknowledgeEmergency')}</span>
        </button>
      </div>
    </div>
  );
};
