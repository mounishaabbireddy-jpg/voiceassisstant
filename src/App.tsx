import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '@/context/LanguageContext';
import { AppProvider } from '@/context/AppContext';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { VoiceAssistantPage } from '@/pages/VoiceAssistantPage';
import { PatientProfilePage } from '@/pages/PatientProfilePage';
import { ConversationHistoryPage } from '@/pages/ConversationHistoryPage';
import { DoctorDashboardPage } from '@/pages/DoctorDashboardPage';
import { DoctorAdvicePage } from '@/pages/DoctorAdvicePage';
import { SummaryViewPage } from '@/pages/SummaryViewPage';
import { HospitalAdminPage } from '@/pages/HospitalAdminPage';

export function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <BrowserRouter>
          <MainLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/voice" element={<VoiceAssistantPage />} />
              <Route path="/profile" element={<PatientProfilePage />} />
              <Route path="/history" element={<ConversationHistoryPage />} />
              <Route path="/doctor" element={<DoctorDashboardPage />} />
              <Route path="/admin" element={<HospitalAdminPage />} />
              <Route path="/advice" element={<DoctorAdvicePage />} />
              <Route path="/advice/:id" element={<DoctorAdvicePage />} />
              <Route path="/summary/:id" element={<SummaryViewPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </AppProvider>
    </LanguageProvider>
  );
}

export default App;
