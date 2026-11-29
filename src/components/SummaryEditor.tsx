import React, { useState } from 'react';
import { Edit3, Check } from 'lucide-react';
import { BilingualSummaryFields } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

interface SummaryEditorProps {
  teluguSummary: BilingualSummaryFields;
  englishSummary: BilingualSummaryFields;
  editable?: boolean;
  onChangeTelugu?: (updated: BilingualSummaryFields) => void;
  onChangeEnglish?: (updated: BilingualSummaryFields) => void;
}

const FIELD_KEYS: {
  key: keyof BilingualSummaryFields;
  labelTe: string;
  labelEn: string;
}[] = [
  { key: 'patientDetails', labelTe: 'రోగి వివరాలు', labelEn: 'Patient Details' },
  { key: 'chiefConcern', labelTe: 'ప్రధాన సమస్య', labelEn: 'Chief Concern' },
  { key: 'symptomsReported', labelTe: 'చెప్పిన లక్షణాలు', labelEn: 'Symptoms Reported' },
  { key: 'durationOnset', labelTe: 'వ్యవధి / ప్రారంభం', labelEn: 'Duration / Onset' },
  { key: 'severity', labelTe: 'తీవ్రత', labelEn: 'Patient-Reported Severity' },
  { key: 'associatedSymptoms', labelTe: 'అదనపు లక్షణాలు', labelEn: 'Associated Symptoms' },
  { key: 'currentMedications', labelTe: 'ప్రస్తుత మందులు', labelEn: 'Current Medications' },
  { key: 'knownAllergies', labelTe: 'అలర్జీలు', labelEn: 'Known Allergies' },
  { key: 'medicalHistory', labelTe: 'వైద్య చరిత్ర', labelEn: 'Medical History' },
  { key: 'additionalInfo', labelTe: 'అదనపు సమాచారం', labelEn: 'Additional Information' },
  { key: 'questionsForDoctor', labelTe: 'డాక్టర్‌ను అడగాల్సిన ప్రశ్నలు', labelEn: 'Questions for Doctor' },
];

export const SummaryEditor: React.FC<SummaryEditorProps> = ({
  teluguSummary,
  englishSummary,
  editable = true,
  onChangeTelugu,
  onChangeEnglish,
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'te' | 'en'>('te');
  const [editingField, setEditingField] = useState<keyof BilingualSummaryFields | null>(null);

  const currentSummary = activeTab === 'te' ? teluguSummary : englishSummary;

  const handleFieldChange = (key: keyof BilingualSummaryFields, val: string) => {
    if (activeTab === 'te' && onChangeTelugu) {
      onChangeTelugu({ ...teluguSummary, [key]: val });
    } else if (activeTab === 'en' && onChangeEnglish) {
      onChangeEnglish({ ...englishSummary, [key]: val });
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-soft-mint rounded-xl">
        <button
          type="button"
          onClick={() => {
            setActiveTab('te');
            setEditingField(null);
          }}
          className={`min-h-[44px] rounded-lg font-bold text-sm sm:text-base transition font-telugu ${
            activeTab === 'te'
              ? 'bg-deep-green text-white shadow'
              : 'text-deep-green hover:bg-white/70'
          }`}
        >
          {t('teluguSummaryTab')}
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('en');
            setEditingField(null);
          }}
          className={`min-h-[44px] rounded-lg font-bold text-sm sm:text-base transition ${
            activeTab === 'en'
              ? 'bg-deep-green text-white shadow'
              : 'text-deep-green hover:bg-white/70'
          }`}
        >
          {t('englishSummaryTab')}
        </button>
      </div>

      <div className="space-y-3">
        {FIELD_KEYS.map((field) => {
          const isEditing = editable && editingField === field.key;
          const value = currentSummary[field.key] || (activeTab === 'te' ? 'అందించలేదు' : 'Not provided');
          const label = activeTab === 'te' ? field.labelTe : field.labelEn;

          return (
            <div
              key={field.key}
              className={`rounded-xl p-4 border transition ${
                isEditing
                  ? 'bg-white border-deep-green ring-2 ring-deep-green/15'
                  : 'bg-white border-soft-mint'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wide text-deep-green font-telugu">
                  {label}
                </span>
                {editable && (
                  <button
                    type="button"
                    onClick={() => setEditingField(isEditing ? null : field.key)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-deep-green hover:underline px-2 py-1 rounded-lg bg-soft-mint/70"
                  >
                    {isEditing ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Done
                      </>
                    ) : (
                      <>
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </>
                    )}
                  </button>
                )}
              </div>

              {isEditing ? (
                <textarea
                  rows={2}
                  value={currentSummary[field.key]}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  className="input-field text-sm font-telugu"
                />
              ) : (
                <p className="text-main-text text-base font-telugu whitespace-pre-wrap leading-relaxed">
                  {value}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
