import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  Keyboard,
  User,
  Clock,
  Stethoscope,
  ShieldCheck,
  Zap,
  AlertTriangle,
  HeartHandshake,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { conversations } = useApp();

  const latestDoctorAdvice = conversations.find(
    (c) => c.doctorResponse && c.doctorResponse.approved
  );

  return (
    <div className="space-y-6 fade-in">
      {/* Hero Banner */}
      <header className="gradient-green-dark rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-soft-mint/15 blur-xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-emerald/25 blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5">
          {/* Friendly Elderly Patient & Healthcare Illustration (SVG) */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/15 backdrop-blur-md border border-soft-mint/50 flex items-center justify-center shrink-0 shadow-inner">
            <svg
              viewBox="0 0 100 100"
              className="w-20 h-20"
              aria-label="Elderly healthcare illustration"
            >
              <circle cx="50" cy="34" r="17" fill="#FDECEC" />
              <path
                d="M35 28 C35 16, 65 16, 65 28"
                stroke="#FFFFFF"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="44" cy="34" r="2" fill="#055336" />
              <circle cx="56" cy="34" r="2" fill="#055336" />
              <path
                d="M44 41 Q50 46 56 41"
                stroke="#055336"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M24 85 C24 62, 76 62, 76 85 Z"
                fill="#DDF3E5"
              />
              <circle cx="72" cy="70" r="12" fill="#C62828" stroke="#FFFFFF" strokeWidth="2" />
              <path
                d="M72 64 V76 M66 70 H78"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="text-center sm:text-left space-y-1.5">
            <div className="inline-flex items-center gap-1.5 bg-white/15 text-soft-mint px-3 py-1 rounded-full text-xs font-bold tracking-wide border border-soft-mint/30">
              <HeartHandshake className="w-3.5 h-3.5 text-soft-rose" />
              <span>AAROGYA MESA</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-telugu tracking-tight">
              {t('appName')}
            </h1>
            <p className="text-soft-mint font-bold text-lg font-telugu">
              {t('appTagline')}
            </p>
            <p className="text-white/90 text-sm sm:text-base font-telugu leading-relaxed max-w-md">
              {t('heroSubtitle')}
            </p>
          </div>
        </div>
      </header>

      {/* Language Selector */}
      <Card variant="glass" className="p-4">
        <LanguageSelector />
      </Card>

      {/* Primary Action Buttons */}
      <div className="space-y-3">
        <Button
          variant="primary"
          size="xl"
          fullWidth
          icon={<Mic className="w-6 h-6" />}
          onClick={() => navigate('/voice')}
          className="text-lg sm:text-xl shadow-xl"
        >
          <span className="font-telugu">{t('startSpeaking')}</span>
        </Button>

        <Button
          variant="secondary"
          size="lg"
          fullWidth
          icon={<Keyboard className="w-5 h-5" />}
          onClick={() => navigate('/voice?mode=type')}
        >
          <span className="font-telugu">{t('typeInstead')}</span>
        </Button>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <Card
          variant="mint"
          title={t('navInfo')}
          subtitle={t('myInformationCardDesc')}
          icon={<User className="w-6 h-6" />}
          onClick={() => navigate('/profile')}
        />

        <Card
          variant="mint"
          title={t('navHistory')}
          subtitle={t('historyCardDesc')}
          icon={<Clock className="w-6 h-6" />}
          onClick={() => navigate('/history')}
          action={
            conversations.length > 0 ? (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-deep-green text-white">
                {conversations.length}
              </span>
            ) : undefined
          }
        />

        <Card
          variant="accent"
          title={t('navAdvice')}
          subtitle={t('doctorAdviceCardDesc')}
          icon={<Stethoscope className="w-6 h-6 text-vibrant-red" />}
          onClick={() =>
            navigate(latestDoctorAdvice ? `/advice/${latestDoctorAdvice.id}` : '/advice')
          }
          action={
            latestDoctorAdvice ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-vibrant-red text-white">
                New
              </span>
            ) : undefined
          }
        />
      </div>

      {/* Hackathon Demo Buttons */}
      <Card variant="default" className="border-2 border-dashed border-emerald/50">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-5 h-5 text-deep-green" />
          <h2 className="text-base font-bold text-deep-green font-telugu">
            {t('demoSectionTitle')}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="md"
            icon={<Zap className="w-4 h-4" />}
            onClick={() => navigate('/voice?demo=normal')}
          >
            <span className="font-telugu">{t('normalDemoBtn')}</span>
          </Button>
          <Button
            variant="outline"
            size="md"
            icon={<AlertTriangle className="w-4 h-4 text-vibrant-red" />}
            onClick={() => navigate('/voice?demo=emergency')}
            className="!border-vibrant-red !text-vibrant-red hover:!bg-soft-rose"
          >
            <span className="font-telugu">{t('emergencyDemoBtn')}</span>
          </Button>
        </div>
      </Card>

      {/* Privacy Notice */}
      <div className="flex items-start gap-3 bg-white rounded-2xl p-4 border border-soft-mint text-xs sm:text-sm text-secondary-text font-telugu">
        <ShieldCheck className="w-5 h-5 text-deep-green shrink-0 mt-0.5" />
        <p>{t('privacyNoticeHome')}</p>
      </div>
    </div>
  );
};
