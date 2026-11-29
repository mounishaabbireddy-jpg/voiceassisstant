import React from 'react';
import { Menu, Bell, User, Shield, LogOut, HeartPulse } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TopBarProps {
  onMenuClick: () => void;
  userRole: 'admin' | 'doctor' | 'receptionist' | 'patient';
  userName?: string;
  notificationCount?: number;
  emergencyCount?: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  onMenuClick,
  userRole,
  userName,
  notificationCount = 0,
  emergencyCount = 0,
}) => {
  const { t, language, setLanguage } = useLanguage();

  const roleLabels: Record<string, string> = {
    admin: t('navAdmin') || 'Administrator',
    doctor: t('navDoctor') || 'Doctor',
    receptionist: t('navReceptionist') || 'Receptionist',
    patient: t('navPatient') || 'Patient',
  };

  return (
    <header className="hospital-topbar" role="banner">
      <div className="flex items-center justify-between h-full px-4 lg:px-8">
        {/* Left: Menu toggle + Hospital name */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-mint text-secondary-text"
            aria-label="Open menu"
            aria-expanded="false"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-green flex items-center justify-center">
              <HeartPulse className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold text-primary-green font-telugu text-base">
                AAROGYA MESA
              </h1>
              <p className="text-xs text-secondary-text font-telugu">{t('appTagline')}</p>
            </div>
          </div>

          {/* Emergency alert indicator */}
          {emergencyCount > 0 && (
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emergency-red/10 border border-emergency-red/30">
              <span className="relative flex items-center justify-center w-5 h-5 rounded-full bg-emergency-red text-white text-xs font-bold">
                {emergencyCount > 9 ? '9+' : emergencyCount}
              </span>
              <span className="text-sm font-semibold text-emergency-red font-telugu">
                {t('emergencyAlerts')}
              </span>
            </div>
          )}
        </div>

        {/* Right: Notifications, Language, User */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <button
            type="button"
            className="relative p-2 rounded-lg hover:bg-mint text-secondary-text transition-colors"
            aria-label={`Notifications ${notificationCount > 0 ? `(${notificationCount})` : ''}`}
          >
            <Bell className="w-5 h-5" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emergency-red text-white text-[10px] font-bold flex items-center justify-center">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </button>

          {/* Language Selector */}
          <div className="hidden sm:block">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'te' | 'ta' | 'hi' | 'en')}
              className="px-3 py-1.5 rounded-lg border border-mint bg-white text-sm font-medium text-text focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 outline-none appearance-none bg-no-repeat bg-right pr-8"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2368776D' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundSize: '16px 16px',
              }}
              aria-label="Select language"
            >
              <option value="te">తెలుగు</option>
              <option value="ta">தமிழ்</option>
              <option value="hi">हिन्दी</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-2 ml-2">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs text-secondary-text font-telugu">{roleLabels[userRole]}</span>
              {userName && (
                <span className="text-sm font-semibold text-text font-telugu">{userName}</span>
              )}
            </div>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green hover:bg-primary-green/20 transition-colors"
              aria-label="User menu"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};