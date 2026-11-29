import {
  BilingualSummaryFields,
  FollowUpQuestion,
  PatientProfile,
  Symptom,
} from '@/types';

export const SummaryGenerationService = {
  generateBilingualSummaries(params: {
    profile: PatientProfile;
    patientStatement: string;
    symptoms: Symptom[];
    duration: string;
    severity: string;
    followUps: FollowUpQuestion[];
  }): { teluguSummary: BilingualSummaryFields; englishSummary: BilingualSummaryFields } {
    const { profile, patientStatement, symptoms, duration, severity, followUps } = params;

    const notProvidedEn = 'Not provided';
    const notProvidedTe = 'అందించలేదు';

    const profilePartsEn: string[] = [];
    if (profile.name) profilePartsEn.push(`Name: ${profile.name}`);
    if (profile.age) profilePartsEn.push(`Age: ${profile.age}`);
    if (profile.gender) profilePartsEn.push(`Gender: ${profile.gender}`);
    if (profile.phone) profilePartsEn.push(`Phone: ${profile.phone}`);

    const profilePartsTe: string[] = [];
    if (profile.name) profilePartsTe.push(`పేరు: ${profile.name}`);
    if (profile.age) profilePartsTe.push(`వయస్సు: ${profile.age}`);
    if (profile.gender) profilePartsTe.push(`లింగం: ${profile.gender}`);
    if (profile.phone) profilePartsTe.push(`ఫోన్: ${profile.phone}`);

    const onsetAnswer = followUps.find((f) => f.key === 'onset' && f.answered && !f.skipped)?.answer;
    const severityAnswer = followUps.find((f) => f.key === 'severity' && f.answered && !f.skipped)?.answer;
    const associatedAnswer = followUps.find((f) => f.key === 'associated' && f.answered && !f.skipped)?.answer;

    const symptomsEn =
      symptoms.length > 0 ? symptoms.map((s) => s.nameEn).join(', ') : notProvidedEn;
    const symptomsTe =
      symptoms.length > 0 ? symptoms.map((s) => s.nameLocalized).join(', ') : notProvidedTe;

    const finalDurationEn = duration || onsetAnswer || notProvidedEn;
    const finalDurationTe = duration || onsetAnswer || notProvidedTe;

    const finalSeverityEn = severity || severityAnswer || notProvidedEn;
    const finalSeverityTe = severity || severityAnswer || notProvidedTe;

    const englishSummary: BilingualSummaryFields = {
      patientDetails: profilePartsEn.length > 0 ? profilePartsEn.join(', ') : notProvidedEn,
      chiefConcern: patientStatement || notProvidedEn,
      symptomsReported: symptomsEn,
      durationOnset: finalDurationEn,
      severity: finalSeverityEn,
      associatedSymptoms: associatedAnswer || notProvidedEn,
      currentMedications: profile.medications || notProvidedEn,
      knownAllergies: profile.allergies || notProvidedEn,
      medicalHistory: profile.conditions || notProvidedEn,
      additionalInfo: followUps.some((f) => f.skipped)
        ? 'Patient skipped one or more follow-up questions.'
        : notProvidedEn,
      questionsForDoctor: notProvidedEn,
    };

    const teluguSummary: BilingualSummaryFields = {
      patientDetails: profilePartsTe.length > 0 ? profilePartsTe.join(', ') : notProvidedTe,
      chiefConcern: patientStatement || notProvidedTe,
      symptomsReported: symptomsTe,
      durationOnset: finalDurationTe,
      severity: finalSeverityTe,
      associatedSymptoms: associatedAnswer || notProvidedTe,
      currentMedications: profile.medications || notProvidedTe,
      knownAllergies: profile.allergies || notProvidedTe,
      medicalHistory: profile.conditions || notProvidedTe,
      additionalInfo: followUps.some((f) => f.skipped)
        ? 'రోగి కొన్ని అదనపు ప్రశ్నలను దాటవేశారు.'
        : notProvidedTe,
      questionsForDoctor: notProvidedTe,
    };

    return { teluguSummary, englishSummary };
  },
};
