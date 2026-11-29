import React, { useState } from 'react';
import { Bell, ShieldCheck, Building2, Sparkles } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';

const ROLES: UserRole[] = ['Patient', 'Doctor', 'Administrator', 'Staff'];

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role, setRole, hospitalSettings, notifications, geminiStatus } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-mint-canvas flex flex-col lg:pl-64">
      {/* Top Hospital Header Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-soft-mint px-4 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Building2 className="w-5 h-5 text-deep-green shrink-0 lg:hidden" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-forest-green truncate">
                {hospitalSettings.hospitalName}
              </p>
              <p className="text-[11px] text-secondary-text truncate">
                Branch: {hospitalSettings.branchCode} • Emergency: {hospitalSettings.emergencyHelpline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Gemini API Status Pill */}
            <span
              title={geminiStatus.message}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                geminiStatus.configured
                  ? 'bg-soft-mint text-deep-green'
                  : 'bg-soft-rose text-vibrant-red'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {geminiStatus.configured ? 'Gemini AI Ready' : 'Gemini Key Missing'}
            </span>

            {/* Simulated Role Switcher */}
            <div className="flex items-center gap-1.5 bg-mint-canvas border border-soft-mint rounded-xl px-2.5 py-1">
              <ShieldCheck className="w-4 h-4 text-deep-green shrink-0" />
              <select
                aria-label="Demo Role Switcher"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="bg-transparent text-xs font-bold text-main-text outline-none cursor-pointer"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r} (Demo)
                  </option>
                ))}
              </select>
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl bg-soft-mint/70 text-deep-green hover:bg-soft-mint transition min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-vibrant-red text-white text-[10px] font-bold flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-soft-mint p-4 space-y-2.5 z-50">
                  <div className="flex items-center justify-between border-b border-soft-mint pb-2">
                    <span className="text-sm font-bold text-forest-green">Notifications</span>
                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="text-xs text-secondary-text hover:text-deep-green"
                    >
                      Close
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-xs text-secondary-text py-2">No new notifications.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-xl text-xs border ${
                          n.type === 'emergency'
                            ? 'bg-soft-rose border-vibrant-red/30 text-vibrant-red'
                            : 'bg-mint-canvas border-soft-mint text-main-text'
                        }`}
                      >
                        <p className="font-bold">{n.title}</p>
                        <p className="mt-0.5 text-secondary-text">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-24 lg:pb-10">
        {children}
      </main>
      <Navigation />
    </div>
  );
};
