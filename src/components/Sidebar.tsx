import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  MessageSquare,
  FileText,
  AlertTriangle,
  Bell,
  BarChart3,
  Settings,
  UserCog,
  LogOut,
  Menu,
  X,
  Shield,
  HeartPulse,
  Mic,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: 'admin' | 'doctor' | 'receptionist' | 'patient';
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, userRole }) => {
  const { t } = useLanguage();
  const location = useLocation();

  const navigationItems = [
    // Admin only
    ...(userRole === 'admin'
      ? [
          { to: '/dashboard', label: t('navDashboard'), icon: LayoutDashboard, roles: ['admin'] },
          { to: '/patients', label: t('navPatients'), icon: Users, roles: ['admin', 'receptionist'] },
          { to: '/doctors', label: t('navDoctors'), icon: UserCog, roles: ['admin'] },
          { to: '/staff', label: t('navStaff'), icon: Shield, roles: ['admin'] },
          { to: '/reports', label: t('navReports'), icon: BarChart3, roles: ['admin'] },
          { to: '/settings', label: t('navSettings'), icon: Settings, roles: ['admin'] },
        ]
      : []),
    // Doctor only
    ...(userRole === 'doctor'
      ? [
          { to: '/doctor', label: t('navDoctorDashboard'), icon: LayoutDashboard, roles: ['doctor'] },
          { to: '/doctor/queue', label: t('navConsultationQueue'), icon: HeartPulse, roles: ['doctor'] },
          { to: '/doctor/patients', label: t('navMyPatients'), icon: Users, roles: ['doctor'] },
        ]
      : []),
    // Receptionist only
    ...(userRole === 'receptionist'
      ? [
          { to: '/reception', label: t('navReceptionDashboard'), icon: LayoutDashboard, roles: ['receptionist'] },
          { to: '/patients', label: t('navPatients'), icon: Users, roles: ['receptionist'] },
          { to: '/appointments', label: t('navAppointments'), icon: FileText, roles: ['receptionist'] },
        ]
      : []),
    // Patient only
    ...(userRole === 'patient'
      ? [
          { to: '/', label: t('navHome'), icon: LayoutDashboard, roles: ['patient'] },
          { to: '/voice', label: t('navVoiceAssistant'), icon: Mic, roles: ['patient'] },
          { to: '/profile', label: t('navMyProfile'), icon: Users, roles: ['patient'] },
          { to: '/history', label: t('navMyHistory'), icon: FileText, roles: ['patient'] },
          { to: '/advice', label: t('navDoctorAdvice'), icon: Stethoscope, roles: ['patient'] },
        ]
      : []),
    // Common for all authenticated roles
    ...((userRole !== 'patient')
      ? [
          { to: '/consultations', label: t('navConsultations'), icon: MessageSquare, roles: ['admin', 'doctor', 'receptionist'] },
          { to: '/emergency', label: t('navEmergency'), icon: AlertTriangle, roles: ['admin', 'doctor', 'receptionist'] },
          { to: '/notifications', label: t('navNotifications'), icon: Bell, roles: ['admin', 'doctor', 'receptionist'] },
        ]
      : []),
  ].flat();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`hospital-sidebar ${isOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-mint flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-green flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-extrabold text-primary-green font-telugu text-lg">
                  AAROGYA MESA
                </h1>
                <p className="text-xs text-secondary-text font-telugu">{t('appTagline')}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-mint text-secondary-text"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Sidebar navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to ||
                (item.to !== '/dashboard' && location.pathname.startsWith(item.to));
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/dashboard' || item.to === '/'}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-mint text-primary-green font-semibold'
                      : 'text-secondary-text hover:bg-mint/50 hover:text-primary-green'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="font-telugu">{item.label}</span>
                </NavLink>
              );
            })}

            {/* Role indicator */}
            <div className="pt-4 mt-4 border-t border-mint">
              <p className="text-xs text-secondary-text font-telugu px-3 mb-2">
                {t('currentRole')}: <span className="font-medium capitalize">{userRole}</span>
              </p>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-mint">
            <button
              type="button"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-secondary-text hover:bg-mint/50 hover:text-primary-green transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-telugu">{t('navLogout')}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};