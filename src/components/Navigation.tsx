import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Mic,
  User,
  Clock,
  Stethoscope,
  Building2,
  ClipboardCheck,
  HeartPulse,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';

export const Navigation: React.FC = () => {
  const { t } = useLanguage();
  const { role, conversations } = useApp();

  const pendingCount = conversations.filter((c) => c.status === 'Awaiting Doctor Review').length;
  const emergencyCount = conversations.filter((c) => c.emergencyDetected).length;

  const mobileItems = [
    { to: '/', label: t('navHome'), icon: Home },
    { to: '/voice', label: t('navVoice'), icon: Mic },
    { to: '/history', label: t('navHistory'), icon: Clock },
    { to: '/doctor', label: t('navDoctor'), icon: Stethoscope },
    { to: '/admin', label: 'Admin', icon: Building2 },
  ];

  const desktopItems = [
    { to: '/', label: t('navHome'), icon: Home },
    { to: '/voice', label: t('navVoice'), icon: Mic },
    { to: '/profile', label: t('navInfo'), icon: User },
    { to: '/history', label: t('navHistory'), icon: Clock },
    { to: '/advice', label: t('navAdvice'), icon: ClipboardCheck },
    { to: '/doctor', label: t('navDoctor'), icon: Stethoscope, badge: pendingCount },
    { to: '/admin', label: 'Hospital Admin', icon: Building2, badge: emergencyCount },
  ];

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-soft-mint z-40">
        <div className="p-5 border-b border-soft-mint flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-green flex items-center justify-center text-white shadow-sm">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-base font-extrabold text-forest-green truncate">Aarogya Mesa</p>
            <p className="text-xs font-semibold text-deep-green font-telugu truncate">
              మీ స్వరం, మీ ఆరోగ్యం
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {desktopItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all min-h-[44px] ${
                    isActive
                      ? 'bg-soft-mint text-deep-green shadow-sm'
                      : 'text-secondary-text hover:bg-mint-canvas hover:text-deep-green'
                  }`
                }
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="font-telugu truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-vibrant-red text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        <div className="p-4 border-t border-soft-mint bg-mint-canvas/70 text-xs text-secondary-text space-y-1">
          <p className="font-bold text-forest-green">Active Role: {role}</p>
          <p className="text-[11px]">Demo Simulation Auth • LocalStorage</p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-soft-mint shadow-[0_-4px_20px_rgba(8,123,80,0.08)] safe-bottom"
      >
        <div className="max-w-3xl mx-auto grid grid-cols-5">
          {mobileItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center py-2 px-1 min-h-[58px] transition-colors ${
                    isActive
                      ? 'text-deep-green font-bold'
                      : 'text-secondary-text hover:text-deep-green/80'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`p-1.5 rounded-xl transition-all ${
                        isActive ? 'bg-soft-mint text-deep-green' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] mt-0.5 font-telugu truncate max-w-full">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
};
