import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';

interface HospitalLayoutProps {
  userRole?: 'admin' | 'doctor' | 'receptionist' | 'patient';
  userName?: string;
}

export const HospitalLayout: React.FC<HospitalLayoutProps> = ({
  userRole = 'patient',
  userName,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [emergencyCount, setEmergencyCount] = useState(0);

  return (
    <div className="min-h-screen bg-mint-canvas">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userRole={userRole}
      />

      <TopBar
        onMenuClick={() => setSidebarOpen(true)}
        userRole={userRole}
        userName={userName}
        notificationCount={notificationCount}
        emergencyCount={emergencyCount}
      />

      <main className="hospital-main">
        <div className="hospital-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};