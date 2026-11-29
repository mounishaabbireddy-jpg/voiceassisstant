export type Language = 'te' | 'ta' | 'hi' | 'en';

export type UserRole = 'Patient' | 'Doctor' | 'Administrator' | 'Staff';

export interface PatientProfile {
  patientId: string;
  name: string;
  age: string;
  gender: 'male' | 'female' | 'other' | '';
  phone: string;
  allergies: string;
  medications: string;
  conditions: string;
  updatedAt?: string;
}

export interface DoctorStaffMember {
  id: string;
  name: string;
  role: 'Doctor' | 'Staff';
  department: string;
  languages: string;
  status: 'Active' | 'On Leave';
}

export interface HospitalSettings {
  hospitalName: string;
  branchCode: string;
  emergencyHelpline: string;
  defaultLanguage: Language;
  requireDoctorApprovalBeforeShare: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'emergency';
  createdAt: string;
  read: boolean;
}

export interface Symptom {
  id: string;
  nameEn: string;
  nameLocalized: string;
  severity?: 'mild' | 'moderate' | 'severe' | 'not_specified';
  duration?: string;
}

export interface FollowUpQuestion {
  id: string;
  key: 'onset' | 'severity' | 'associated';
  question: Record<Language, string>;
  answered: boolean;
  answer: string;
  skipped: boolean;
}

export interface BilingualSummaryFields {
  patientDetails: string;
  chiefConcern: string;
  symptomsReported: string;
  durationOnset: string;
  severity: string;
  associatedSymptoms: string;
  currentMedications: string;
  knownAllergies: string;
  medicalHistory: string;
  additionalInfo: string;
  questionsForDoctor: string;
}

export interface MedicineItem {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  duration: string;
  flaggedAmbiguous?: boolean;
}

export interface DoctorResponse {
  instructions: string;
  medicines: MedicineItem[];
  precautions: string;
  followUpDate: string;
  notes: string;
  translations: Record<
    Language,
    {
      instructions: string;
      simpleExplanation?: string;
      precautions: string;
      notes: string;
      isMockTranslation: boolean;
      ambiguousFlag?: boolean;
    }
  >;
  approved: boolean;
  approvedAt?: string;
  doctorName: string;
  isSimulatedDoctor: boolean;
}

export type ConversationStatus =
  | 'New'
  | 'In Progress'
  | 'Awaiting Patient Approval'
  | 'Awaiting Doctor Review'
  | 'Awaiting Translation Approval'
  | 'Completed'
  | 'Emergency';

export interface ConversationRecord {
  id: string;
  patientId: string;
  patientName: string;
  createdAt: string;
  updatedAt: string;
  language: Language;
  patientStatement: string;
  extractedSymptoms: Symptom[];
  extractedDuration: string;
  extractedSeverity: string;
  organizedEnglish: string;
  followUpQuestions: FollowUpQuestion[];
  teluguSummary: BilingualSummaryFields;
  englishSummary: BilingualSummaryFields;
  patientApproved: boolean;
  sharingConsentGiven: boolean;
  emergencyDetected: boolean;
  emergencyKeywords: string[];
  status: ConversationStatus;
  doctorResponse: DoctorResponse | null;
  patientUnderstanding?: 'understood' | 'needs_clarification' | null;
  patientClarificationNote?: string;
  isDemoData?: boolean;
  aiProvider?: 'gemini' | 'demo-local';
}

export interface EmergencyAlertResult {
  detected: boolean;
  keywords: string[];
  message: {
    te: string;
    en: string;
    ta: string;
    hi: string;
  };
}
