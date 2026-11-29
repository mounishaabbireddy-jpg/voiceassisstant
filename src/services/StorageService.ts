import {
  ConversationRecord,
  DoctorStaffMember,
  HospitalSettings,
  Language,
  PatientProfile,
  UserRole,
} from '@/types';

const KEYS = {
  PROFILE: 'aarogya_patient_profile',
  PATIENTS_DIR: 'aarogya_patients_directory',
  CONVERSATIONS: 'aarogya_conversations',
  LANGUAGE: 'aarogya_language',
  ROLE: 'aarogya_demo_role',
  STAFF: 'aarogya_hospital_staff',
  SETTINGS: 'aarogya_hospital_settings',
};

function createPatientId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `AM-PT-${num}`;
}

const DEFAULT_PROFILE: PatientProfile = {
  patientId: 'AM-PT-1001',
  name: '',
  age: '',
  gender: '',
  phone: '',
  allergies: '',
  medications: '',
  conditions: '',
};

const DEFAULT_STAFF: DoctorStaffMember[] = [
  {
    id: 'doc-1',
    name: 'Dr. Ananya Rao (Demo)',
    role: 'Doctor',
    department: 'General Medicine',
    languages: 'Telugu, English',
    status: 'Active',
  },
  {
    id: 'doc-2',
    name: 'Dr. Karthik Reddy (Demo)',
    role: 'Doctor',
    department: 'Geriatrics & Rural Care',
    languages: 'Telugu, Hindi, English',
    status: 'Active',
  },
  {
    id: 'staff-1',
    name: 'Smt. Padma Devi (Demo)',
    role: 'Staff',
    department: 'Outpatient Reception',
    languages: 'Telugu, Tamil',
    status: 'Active',
  },
];

const DEFAULT_SETTINGS: HospitalSettings = {
  hospitalName: 'Aarogya Mesa Community Health Center',
  branchCode: 'AM-HYD-01',
  emergencyHelpline: '112',
  defaultLanguage: 'te',
  requireDoctorApprovalBeforeShare: true,
};

export const StorageService = {
  getLanguage(): Language {
    try {
      const saved = localStorage.getItem(KEYS.LANGUAGE);
      if (saved === 'te' || saved === 'ta' || saved === 'hi' || saved === 'en') {
        return saved;
      }
      return 'te';
    } catch {
      return 'te';
    }
  },

  saveLanguage(lang: Language): void {
    try {
      localStorage.setItem(KEYS.LANGUAGE, lang);
    } catch {
      // Ignore storage errors
    }
  },

  getRole(): UserRole {
    try {
      const r = localStorage.getItem(KEYS.ROLE);
      if (r === 'Administrator' || r === 'Doctor' || r === 'Staff' || r === 'Patient') {
        return r;
      }
      return 'Patient';
    } catch {
      return 'Patient';
    }
  },

  saveRole(role: UserRole): void {
    try {
      localStorage.setItem(KEYS.ROLE, role);
    } catch {
      // Ignore storage errors
    }
  },

  getPatientProfile(): PatientProfile {
    try {
      const raw = localStorage.getItem(KEYS.PROFILE);
      if (!raw) return DEFAULT_PROFILE;
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_PROFILE,
        ...parsed,
        patientId: parsed.patientId || DEFAULT_PROFILE.patientId,
      };
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  savePatientProfile(profile: PatientProfile): void {
    try {
      const withId: PatientProfile = {
        ...profile,
        patientId: profile.patientId || createPatientId(),
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(KEYS.PROFILE, JSON.stringify(withId));

      // Also sync into patients directory
      const dir = this.getPatientsDirectory();
      const idx = dir.findIndex((p) => p.patientId === withId.patientId);
      if (idx >= 0) {
        dir[idx] = withId;
      } else if (withId.name.trim()) {
        dir.unshift(withId);
      }
      localStorage.setItem(KEYS.PATIENTS_DIR, JSON.stringify(dir));
    } catch {
      // Ignore storage errors
    }
  },

  clearPatientProfile(): void {
    try {
      localStorage.removeItem(KEYS.PROFILE);
    } catch {
      // Ignore storage errors
    }
  },

  getPatientsDirectory(): PatientProfile[] {
    try {
      const raw = localStorage.getItem(KEYS.PATIENTS_DIR);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  deletePatientFromDirectory(patientId: string): void {
    try {
      const filtered = this.getPatientsDirectory().filter((p) => p.patientId !== patientId);
      localStorage.setItem(KEYS.PATIENTS_DIR, JSON.stringify(filtered));
    } catch {
      // Ignore storage errors
    }
  },

  getConversations(): ConversationRecord[] {
    try {
      const raw = localStorage.getItem(KEYS.CONVERSATIONS);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  getConversationById(id: string): ConversationRecord | null {
    const all = this.getConversations();
    return all.find((c) => c.id === id) || null;
  },

  saveConversation(record: ConversationRecord): void {
    try {
      const all = this.getConversations();
      const index = all.findIndex((c) => c.id === record.id);
      const updatedRecord = { ...record, updatedAt: new Date().toISOString() };
      if (index >= 0) {
        all[index] = updatedRecord;
      } else {
        all.unshift(updatedRecord);
      }
      localStorage.setItem(KEYS.CONVERSATIONS, JSON.stringify(all));
    } catch {
      // Ignore storage errors
    }
  },

  deleteConversation(id: string): void {
    try {
      const all = this.getConversations().filter((c) => c.id !== id);
      localStorage.setItem(KEYS.CONVERSATIONS, JSON.stringify(all));
    } catch {
      // Ignore storage errors
    }
  },

  clearAllConversations(): void {
    try {
      localStorage.removeItem(KEYS.CONVERSATIONS);
    } catch {
      // Ignore storage errors
    }
  },

  getStaff(): DoctorStaffMember[] {
    try {
      const raw = localStorage.getItem(KEYS.STAFF);
      if (!raw) return DEFAULT_STAFF;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_STAFF;
    } catch {
      return DEFAULT_STAFF;
    }
  },

  saveStaff(staff: DoctorStaffMember[]): void {
    try {
      localStorage.setItem(KEYS.STAFF, JSON.stringify(staff));
    } catch {
      // Ignore storage errors
    }
  },

  getHospitalSettings(): HospitalSettings {
    try {
      const raw = localStorage.getItem(KEYS.SETTINGS);
      if (!raw) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveHospitalSettings(settings: HospitalSettings): void {
    try {
      localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  },
};
