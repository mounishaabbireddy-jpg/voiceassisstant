import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppNotification,
  ConversationRecord,
  DoctorStaffMember,
  HospitalSettings,
  PatientProfile,
  UserRole,
} from '@/types';
import { StorageService } from '@/services/StorageService';
import { AIService, GeminiHealthResult } from '@/services/AIService';

interface AppContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  patientProfile: PatientProfile;
  updatePatientProfile: (profile: PatientProfile) => void;
  clearPatientProfile: () => void;
  patientsDirectory: PatientProfile[];
  deletePatientFromDirectory: (patientId: string) => void;
  conversations: ConversationRecord[];
  saveConversation: (record: ConversationRecord) => void;
  deleteConversation: (id: string) => void;
  clearAllConversations: () => void;
  refreshConversations: () => void;
  staff: DoctorStaffMember[];
  updateStaff: (staff: DoctorStaffMember[]) => void;
  hospitalSettings: HospitalSettings;
  updateHospitalSettings: (settings: HospitalSettings) => void;
  notifications: AppNotification[];
  geminiStatus: GeminiHealthResult;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>(() => StorageService.getRole());
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(() =>
    StorageService.getPatientProfile()
  );
  const [patientsDirectory, setPatientsDirectory] = useState<PatientProfile[]>(() =>
    StorageService.getPatientsDirectory()
  );
  const [conversations, setConversations] = useState<ConversationRecord[]>(() =>
    StorageService.getConversations()
  );
  const [staff, setStaff] = useState<DoctorStaffMember[]>(() => StorageService.getStaff());
  const [hospitalSettings, setHospitalSettings] = useState<HospitalSettings>(() =>
    StorageService.getHospitalSettings()
  );
  const [geminiStatus, setGeminiStatus] = useState<GeminiHealthResult>({
    configured: false,
    message: 'Checking Gemini API status...',
  });

  useEffect(() => {
    void AIService.checkHealth().then(setGeminiStatus);
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    StorageService.saveRole(newRole);
  };

  const refreshConversations = () => {
    setConversations(StorageService.getConversations());
    setPatientsDirectory(StorageService.getPatientsDirectory());
  };

  const updatePatientProfile = (profile: PatientProfile) => {
    StorageService.savePatientProfile(profile);
    setPatientProfile(StorageService.getPatientProfile());
    setPatientsDirectory(StorageService.getPatientsDirectory());
  };

  const clearPatientProfile = () => {
    StorageService.clearPatientProfile();
    setPatientProfile(StorageService.getPatientProfile());
  };

  const deletePatientFromDirectory = (patientId: string) => {
    StorageService.deletePatientFromDirectory(patientId);
    setPatientsDirectory(StorageService.getPatientsDirectory());
  };

  const saveConversation = (record: ConversationRecord) => {
    StorageService.saveConversation(record);
    refreshConversations();
  };

  const deleteConversation = (id: string) => {
    StorageService.deleteConversation(id);
    refreshConversations();
  };

  const clearAllConversations = () => {
    StorageService.clearAllConversations();
    refreshConversations();
  };

  const updateStaff = (updated: DoctorStaffMember[]) => {
    StorageService.saveStaff(updated);
    setStaff(updated);
  };

  const updateHospitalSettings = (settings: HospitalSettings) => {
    StorageService.saveHospitalSettings(settings);
    setHospitalSettings(settings);
  };

  const notifications = useMemo<AppNotification[]>(() => {
    const items: AppNotification[] = [];
    const emergencies = conversations.filter((c) => c.emergencyDetected);
    emergencies.slice(0, 3).forEach((e) => {
      items.push({
        id: `notif-emg-${e.id}`,
        title: 'Emergency Alert',
        message: `${e.patientName || 'Patient'}: ${e.patientStatement.slice(0, 50)}`,
        type: 'emergency',
        createdAt: e.createdAt,
        read: false,
      });
    });

    const pending = conversations.filter((c) => c.status === 'Awaiting Doctor Review');
    if (pending.length > 0) {
      items.push({
        id: 'notif-pending-doc',
        title: 'Pending Doctor Reviews',
        message: `${pending.length} consultation(s) awaiting doctor review.`,
        type: 'warning',
        createdAt: pending[0].updatedAt,
        read: false,
      });
    }

    if (!geminiStatus.configured) {
      items.push({
        id: 'notif-gemini-key',
        title: 'Gemini API Configuration',
        message: geminiStatus.message,
        type: 'info',
        createdAt: new Date().toISOString(),
        read: false,
      });
    }

    return items;
  }, [conversations, geminiStatus]);

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        patientProfile,
        updatePatientProfile,
        clearPatientProfile,
        patientsDirectory,
        deletePatientFromDirectory,
        conversations,
        saveConversation,
        deleteConversation,
        clearAllConversations,
        refreshConversations,
        staff,
        updateStaff,
        hospitalSettings,
        updateHospitalSettings,
        notifications,
        geminiStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
