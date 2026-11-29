import {
  BilingualSummaryFields,
  DoctorResponse,
  FollowUpQuestion,
  Language,
  MedicineItem,
  PatientProfile,
  Symptom,
} from '@/types';
import { generateId } from '@/utils/helpers';
import { SymptomExtractionService } from './SymptomExtractionService';
import { SummaryGenerationService } from './SummaryGenerationService';
import { TranslationService } from './TranslationService';
import { EmergencyDetectionService } from './EmergencyDetectionService';

export interface PatientToDoctorAIResult {
  emergencyDetected: boolean;
  emergencyKeywords: string[];
  medicalEnglish: string;
  duration: string;
  severity: string;
  symptoms: Symptom[];
  englishSummary: BilingualSummaryFields;
  teluguSummary: BilingualSummaryFields;
  source: 'gemini' | 'demo-local';
  apiMessage?: string;
}

export interface DoctorToPatientAIResult {
  translations: DoctorResponse['translations'];
  source: 'gemini' | 'demo-local';
  apiMessage?: string;
}

export interface GeminiHealthResult {
  configured: boolean;
  message: string;
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs = 20000
): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

export const AIService = {
  async checkHealth(): Promise<GeminiHealthResult> {
    try {
      const res = await fetchWithTimeout('/api/gemini/health', { method: 'GET' }, 6000);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          configured: false,
          message:
            'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.',
        };
      }
      return {
        configured: Boolean(data.configured),
        message:
          data.message ||
          'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.',
      };
    } catch {
      return {
        configured: false,
        message:
          'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.',
      };
    }
  },

  async transcribeAudio(
    audioBase64: string,
    mimeType: string,
    language: Language
  ): Promise<string> {
    const res = await fetchWithTimeout('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64, mimeType, language }),
    });

    const raw = await res.text();
    let data: any = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = {};
    }
    if (!res.ok) {
      throw new Error(
        data?.error || `Voice transcription failed (HTTP ${res.status}). Please try again or type instead.`
      );
    }
    return data.transcript || '';
  },

  async analyzePatientToDoctor(params: {
    statement: string;
    language: Language;
    profile: PatientProfile;
    followUps: FollowUpQuestion[];
    isDemoMode?: boolean;
  }): Promise<PatientToDoctorAIResult> {
    const { statement, language, profile, followUps, isDemoMode = false } = params;

    // Independent rule-based emergency check ALWAYS runs first
    const localEmergency = EmergencyDetectionService.detectEmergency(statement);

    if (!isDemoMode) {
      try {
        const res = await fetchWithTimeout('/api/gemini/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            statement,
            language,
            profile,
            followUpAnswers: followUps
              .filter((f) => f.answered)
              .map((f) => ({ question: f.question.en, answer: f.answer })),
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error || 'Gemini summarize endpoint unavailable.');
        }

        const symptoms: Symptom[] = Array.isArray(data.symptoms)
          ? data.symptoms.map((s: { nameEn?: string; nameLocalized?: string }) => ({
              id: generateId(),
              nameEn: s.nameEn || 'Symptom',
              nameLocalized: s.nameLocalized || s.nameEn || 'Symptom',
              severity: 'not_specified',
            }))
          : [];

        return {
          emergencyDetected: Boolean(localEmergency.detected || data.emergencyDetected),
          emergencyKeywords:
            localEmergency.keywords.length > 0
              ? localEmergency.keywords
              : Array.isArray(data.emergencyKeywords)
                ? data.emergencyKeywords
                : [],
          medicalEnglish: data.medicalEnglish || statement,
          duration: data.duration || '',
          severity: data.severity || '',
          symptoms,
          englishSummary: data.englishSummary,
          teluguSummary: data.teluguSummary,
          source: 'gemini',
        };
      } catch (err: any) {
        const extracted = SymptomExtractionService.extractSymptoms(statement, language);
        const summaries = SummaryGenerationService.generateBilingualSummaries({
          profile,
          patientStatement: statement,
          symptoms: extracted.symptoms,
          duration: extracted.duration,
          severity: extracted.severity,
          followUps,
        });

        return {
          emergencyDetected: localEmergency.detected,
          emergencyKeywords: localEmergency.keywords,
          medicalEnglish: extracted.organizedEnglish,
          duration: extracted.duration,
          severity: extracted.severity,
          symptoms: extracted.symptoms,
          englishSummary: summaries.englishSummary,
          teluguSummary: summaries.teluguSummary,
          source: 'demo-local',
          apiMessage: err?.message,
        };
      }
    }

    // Explicit Demo Mode (never labeled as real Gemini AI output)
    const extracted = SymptomExtractionService.extractSymptoms(statement, language);
    const summaries = SummaryGenerationService.generateBilingualSummaries({
      profile,
      patientStatement: statement,
      symptoms: extracted.symptoms,
      duration: extracted.duration,
      severity: extracted.severity,
      followUps,
    });

    return {
      emergencyDetected: localEmergency.detected,
      emergencyKeywords: localEmergency.keywords,
      medicalEnglish: extracted.organizedEnglish,
      duration: extracted.duration,
      severity: extracted.severity,
      symptoms: extracted.symptoms,
      englishSummary: summaries.englishSummary,
      teluguSummary: summaries.teluguSummary,
      source: 'demo-local',
      apiMessage: 'DEMO DATA — Simulated output without calling Gemini API.',
    };
  },

  async translateDoctorToPatient(params: {
    instructions: string;
    medicines: MedicineItem[];
    precautions: string;
    followUpDate: string;
    notes: string;
  }): Promise<DoctorToPatientAIResult> {
    try {
      const res = await fetchWithTimeout('/api/gemini/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.translations) {
        throw new Error(data?.error || 'Gemini translation endpoint unavailable.');
      }

      return {
        translations: data.translations,
        source: 'gemini',
      };
    } catch (err: any) {
      const fallback = TranslationService.translateDoctorInstructions(
        params.instructions,
        params.precautions,
        params.notes
      );

      return {
        translations: fallback,
        source: 'demo-local',
        apiMessage: err?.message,
      };
    }
  },
};
