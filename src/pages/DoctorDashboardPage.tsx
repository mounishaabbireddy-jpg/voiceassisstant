import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Stethoscope,
  Mic,
  Square,
  Volume2,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Globe,
  ShieldAlert,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { AudioRecorderService } from '@/services/AudioRecorderService';
import { SpeechRecognitionService } from '@/services/SpeechRecognitionService';
import { SpeechSynthesisService } from '@/services/SpeechSynthesisService';
import { AIService } from '@/services/AIService';
import { DoctorResponseService } from '@/services/DoctorResponseService';
import { ConversationRecord, DoctorResponse, MedicineItem } from '@/types';
import { formatDate, generateId } from '@/utils/helpers';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PatientStatementCard } from '@/components/PatientStatementCard';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export const DoctorDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { conversations, patientProfile, refreshConversations } = useApp();

  const eligibleConversations = conversations.filter((c) => !c.emergencyDetected);
  const [selectedId, setSelectedId] = useState<string | null>(
    eligibleConversations[0]?.id || null
  );

  const selectedRecord: ConversationRecord | undefined = eligibleConversations.find(
    (c) => c.id === selectedId
  );

  const [instructions, setInstructions] = useState(
    'Take rest and drink plenty of water. Take prescribed medicine after food. Visit again if fever persists.'
  );
  const [precautions, setPrecautions] = useState('Avoid cold food and oily food.');
  const [followUpDate, setFollowUpDate] = useState('');
  const [notes, setNotes] = useState('Monitor temperature twice daily.');
  const [medicines, setMedicines] = useState<MedicineItem[]>([
    {
      id: generateId(),
      name: 'Paracetamol 500mg',
      dosage: '1 tablet',
      timing: 'Twice a day (after food)',
      duration: '3 days',
    },
  ]);

  const [isListeningDoctor, setIsListeningDoctor] = useState(false);
  const [isTranscribingDoctor, setIsTranscribingDoctor] = useState(false);
  const [doctorMicError, setDoctorMicError] = useState('');
  const [isSpeakingPatientSummary, setIsSpeakingPatientSummary] = useState(false);
  const [isTranslatingAI, setIsTranslatingAI] = useState(false);
  const [translationSource, setTranslationSource] = useState<'gemini' | 'demo-local' | null>(null);
  const [previewTranslations, setPreviewTranslations] =
    useState<DoctorResponse['translations'] | null>(null);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [approvedToast, setApprovedToast] = useState(false);
  const [speakingPreviewLang, setSpeakingPreviewLang] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      AudioRecorderService.cancelRecording();
      SpeechRecognitionService.stop();
      SpeechSynthesisService.stop();
    };
  }, []);

  const handleDoctorMic = async () => {
    setDoctorMicError('');
    if (isListeningDoctor) {
      if (SpeechRecognitionService.getIsListening()) {
        SpeechRecognitionService.stop();
        setIsListeningDoctor(false);
      } else if (AudioRecorderService.isSupported()) {
        setIsListeningDoctor(false);
        setIsTranscribingDoctor(true);
        try {
          const { audioBase64, mimeType } = await AudioRecorderService.stopRecording();
          const text = await AIService.transcribeAudio(audioBase64, mimeType, 'en');
          if (text) {
            setInstructions(text);
          }
        } catch (err: any) {
          setDoctorMicError(err?.message || 'Could not transcribe doctor audio.');
        } finally {
          setIsTranscribingDoctor(false);
        }
      } else {
        setIsListeningDoctor(false);
      }
      return;
    }

    if (SpeechRecognitionService.isSupported()) {
      SpeechRecognitionService.start('en', {
        onStart: () => setIsListeningDoctor(true),
        onResult: (text) => setInstructions(text),
        onError: (msg) => {
          setIsListeningDoctor(false);
          setDoctorMicError(msg);
        },
        onEnd: () => setIsListeningDoctor(false),
      });
      return;
    }

    if (AudioRecorderService.isSupported()) {
      try {
        await AudioRecorderService.startRecording();
        setIsListeningDoctor(true);
        return;
      } catch (err: any) {
        setDoctorMicError(err?.message || 'Unable to access microphone.');
      }
    } else {
      setDoctorMicError('Voice input is not supported in this browser. Please type instructions.');
    }
  };

  const handleSpeakPatientSummary = () => {
    if (!selectedRecord) return;
    if (isSpeakingPatientSummary) {
      SpeechSynthesisService.stop();
      setIsSpeakingPatientSummary(false);
      return;
    }
    const es = selectedRecord.englishSummary;
    const summaryText = `Patient summary. Chief concern: ${es.chiefConcern}. Symptoms: ${es.symptomsReported}. Duration: ${es.durationOnset}. Severity: ${es.severity}. Allergies: ${es.knownAllergies}. Current medications: ${es.currentMedications}.`;
    SpeechSynthesisService.speakIndianEnglish(summaryText, {
      onStart: () => setIsSpeakingPatientSummary(true),
      onEnd: () => setIsSpeakingPatientSummary(false),
      onError: () => setIsSpeakingPatientSummary(false),
    });
  };

  const handleAddMedicine = () => {
    setMedicines([
      ...medicines,
      { id: generateId(), name: '', dosage: '', timing: '', duration: '' },
    ]);
  };

  const handleRemoveMedicine = (id: string) => {
    setMedicines(medicines.filter((m) => m.id !== id));
  };

  const handleMedicineChange = (
    id: string,
    field: keyof MedicineItem,
    value: string
  ) => {
    setMedicines(
      medicines.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handlePreviewTranslations = async () => {
    setIsTranslatingAI(true);
    try {
      const result = await AIService.translateDoctorToPatient({
        instructions,
        medicines: medicines.filter((m) => m.name.trim() !== ''),
        precautions,
        followUpDate,
        notes,
      });
      setPreviewTranslations(result.translations);
      setTranslationSource(result.source);
    } finally {
      setIsTranslatingAI(false);
    }
  };

  const handleApproveAndSend = async () => {
    if (!selectedRecord) return;
    let translations = previewTranslations;
    if (!translations) {
      setIsTranslatingAI(true);
      const result = await AIService.translateDoctorToPatient({
        instructions,
        medicines: medicines.filter((m) => m.name.trim() !== ''),
        precautions,
        followUpDate,
        notes,
      });
      translations = result.translations;
      setIsTranslatingAI(false);
    }

    const response: DoctorResponse = {
      instructions,
      medicines: medicines.filter((m) => m.name.trim() !== ''),
      precautions,
      followUpDate,
      notes,
      translations,
      approved: true,
      doctorName: 'Dr. Demo (Simulated)',
      isSimulatedDoctor: true,
    };

    DoctorResponseService.saveAndApproveResponse(selectedRecord.id, response);
    refreshConversations();
    setShowApproveConfirm(false);
    setApprovedToast(true);
    setTimeout(() => setApprovedToast(false), 4000);
  };

  return (
    <div className="space-y-5 fade-in">
      {/* Header */}
      <header className="gradient-green-dark rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/15 border border-soft-mint/50 flex items-center justify-center text-soft-mint shrink-0">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold font-telugu">
              {t('doctorDashboardTitle')}
            </h1>
            <p className="text-soft-mint text-sm font-semibold">
              Dr. Demo • General Medicine (AI-Assisted Communication)
            </p>
          </div>
        </div>
      </header>

      {/* Simulation Notice */}
      <div className="bg-soft-rose border border-vibrant-red/30 rounded-2xl p-4 flex items-start gap-3 text-sm text-main-text font-telugu">
        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-vibrant-red" />
        <p className="font-semibold">{t('doctorSimNotice')}</p>
      </div>

      {approvedToast && selectedRecord && (
        <div className="bg-soft-mint border-2 border-deep-green rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-deep-green font-bold font-telugu">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Doctor instructions approved and shared with patient!</span>
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            icon={<ArrowRight className="w-4 h-4" />}
            onClick={() => navigate(`/advice/${selectedRecord.id}`)}
          >
            Listen & View Patient Advice
          </Button>
        </div>
      )}

      {/* Patient Queue */}
      <Card variant="default" title="Patient Records (Local Demo)">
        {eligibleConversations.length === 0 ? (
          <p className="text-secondary-text text-sm font-telugu py-4">
            No patient summaries submitted yet. Run a Normal Patient Demo or Voice Assistant session first.
          </p>
        ) : (
          <div className="space-y-2.5">
            {eligibleConversations.map((c) => {
              const active = c.id === selectedId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(c.id);
                    setPreviewTranslations(null);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-soft-mint border-deep-green shadow-sm'
                      : 'bg-white border-soft-mint hover:bg-soft-mint/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-main-text">
                        {patientProfile.name || 'Patient (Local Demo)'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          c.doctorResponse?.approved
                            ? 'bg-vibrant-red text-white'
                            : 'bg-deep-green text-white'
                        }`}
                      >
                        {c.doctorResponse?.approved ? 'Responded' : 'Pending Review'}
                      </span>
                    </div>
                    <p className="text-sm text-secondary-text truncate font-telugu mt-1">
                      {c.patientStatement}
                    </p>
                    <p className="text-xs text-secondary-text mt-0.5">
                      {formatDate(c.createdAt, language)}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-deep-green shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </Card>

      {/* Selected Patient Details + Doctor Response Composer */}
      {selectedRecord && (
        <div className="space-y-5">
          <PatientStatementCard
            originalText={selectedRecord.patientStatement}
            organizedEnglish={selectedRecord.organizedEnglish}
          />

          <Card
            variant="default"
            title="English Clinical Summary for Doctor"
            action={
              <Button
                type="button"
                variant="secondary"
                size="sm"
                icon={
                  isSpeakingPatientSummary ? (
                    <Square className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )
                }
                onClick={handleSpeakPatientSummary}
              >
                {isSpeakingPatientSummary ? 'Stop' : 'Listen (en-IN)'}
              </Button>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="font-bold text-deep-green">Patient Details:</span>{' '}
                {selectedRecord.englishSummary.patientDetails}
              </div>
              <div>
                <span className="font-bold text-deep-green">Duration:</span>{' '}
                {selectedRecord.englishSummary.durationOnset}
              </div>
              <div>
                <span className="font-bold text-deep-green">Severity:</span>{' '}
                {selectedRecord.englishSummary.severity}
              </div>
              <div>
                <span className="font-bold text-deep-green">Allergies:</span>{' '}
                {selectedRecord.englishSummary.knownAllergies}
              </div>
              <div>
                <span className="font-bold text-deep-green">Current Medications:</span>{' '}
                {selectedRecord.englishSummary.currentMedications}
              </div>
              <div>
                <span className="font-bold text-deep-green">Medical History:</span>{' '}
                {selectedRecord.englishSummary.medicalHistory}
              </div>
            </div>
          </Card>

          {/* Doctor-to-Patient Voice & Text Composer */}
          <Card variant="glass" title={t('doctorRespondBtn')}>
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="text-sm font-bold text-main-text">
                    Doctor Instructions (English)
                  </label>
                  <Button
                    type="button"
                    variant={isListeningDoctor ? 'danger' : 'secondary'}
                    size="sm"
                    loading={isTranscribingDoctor}
                    icon={
                      isListeningDoctor ? (
                        <Square className="w-4 h-4" />
                      ) : (
                        <Mic className="w-4 h-4" />
                      )
                    }
                    onClick={() => void handleDoctorMic()}
                  >
                    {isListeningDoctor
                      ? 'Stop Recording'
                      : isTranscribingDoctor
                        ? 'Transcribing...'
                        : 'Speak Instructions'}
                  </Button>
                </div>
                {doctorMicError && (
                  <p className="text-xs text-vibrant-red bg-soft-rose p-2 rounded-lg mb-2">
                    {doctorMicError}
                  </p>
                )}
                <textarea
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Medicines List (Exact dosage/timing preserved) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-main-text">
                    Medicines (Exact Name, Dosage, Timing, Duration)
                  </label>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    icon={<Plus className="w-4 h-4" />}
                    onClick={handleAddMedicine}
                  >
                    Add Medicine
                  </Button>
                </div>

                {medicines.map((med) => (
                  <div
                    key={med.id}
                    className="p-3.5 rounded-xl bg-soft-mint/60 border border-emerald/30 grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-center"
                  >
                    <input
                      type="text"
                      placeholder="Medicine Name"
                      value={med.name}
                      onChange={(e) => handleMedicineChange(med.id, 'name', e.target.value)}
                      className="input-field text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Dosage (e.g. 1 tab)"
                      value={med.dosage}
                      onChange={(e) => handleMedicineChange(med.id, 'dosage', e.target.value)}
                      className="input-field text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Timing (e.g. After food)"
                      value={med.timing}
                      onChange={(e) => handleMedicineChange(med.id, 'timing', e.target.value)}
                      className="input-field text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Duration"
                        value={med.duration}
                        onChange={(e) => handleMedicineChange(med.id, 'duration', e.target.value)}
                        className="input-field text-sm"
                      />
                      <button
                        type="button"
                        aria-label="Remove medicine"
                        onClick={() => handleRemoveMedicine(med.id)}
                        className="p-2.5 rounded-xl bg-soft-rose text-vibrant-red hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-main-text mb-1.5">
                    Precautions
                  </label>
                  <textarea
                    rows={2}
                    value={precautions}
                    onChange={(e) => setPrecautions(e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-main-text mb-1.5">
                    Follow-Up Date
                  </label>
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-main-text mb-1.5">
                  Additional Doctor Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  fullWidth
                  loading={isTranslatingAI}
                  icon={<Globe className="w-4 h-4" />}
                  onClick={() => void handlePreviewTranslations()}
                >
                  Translate with AI (TE / TA / HI / EN)
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  fullWidth
                  loading={isTranslatingAI}
                  icon={<CheckCircle2 className="w-5 h-5" />}
                  onClick={() => setShowApproveConfirm(true)}
                >
                  <span className="font-telugu">{t('doctorApproveSendBtn')}</span>
                </Button>
              </div>
            </div>
          </Card>

          {/* Editable Translation Preview */}
          {previewTranslations && (
            <Card variant="mint" title="Translation Preview (Editable Before Approval)">
              <p className="text-xs text-secondary-text mb-3">
                {translationSource === 'gemini'
                  ? 'Translated into simple patient-friendly words using Google Gemini. Medicine names & dosages are preserved verbatim.'
                  : 'Local dictionary fallback used (API unavailable). Please verify translations before approval.'}
              </p>
              <div className="space-y-3">
                {(['te', 'ta', 'hi', 'en'] as const).map((langKey) => (
                  <div
                    key={langKey}
                    className="bg-white rounded-xl p-4 space-y-2 border border-emerald/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-deep-green uppercase text-xs">
                        {langKey === 'te'
                          ? 'తెలుగు (Telugu)'
                          : langKey === 'ta'
                            ? 'தமிழ் (Tamil)'
                            : langKey === 'hi'
                              ? 'हिन्दी (Hindi)'
                              : 'Simple English'}
                      </span>
                      <div className="flex items-center gap-2">
                        {previewTranslations[langKey].ambiguousFlag && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-vibrant-red bg-soft-rose px-2 py-0.5 rounded-full">
                            <AlertTriangle className="w-3.5 h-3.5" /> Verify Translation
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (speakingPreviewLang === langKey) {
                              SpeechSynthesisService.stop();
                              setSpeakingPreviewLang(null);
                              return;
                            }
                            const medText = medicines
                              .filter((m) => m.name.trim())
                              .map((m) => `${m.name}, ${m.dosage}, ${m.timing}, ${m.duration}`)
                              .join('. ');
                            const fullText = [
                              previewTranslations[langKey].instructions,
                              previewTranslations[langKey].simpleExplanation || '',
                              medText,
                              previewTranslations[langKey].precautions,
                            ]
                              .filter(Boolean)
                              .join('. ');
                            SpeechSynthesisService.speak(fullText, langKey, {
                              onStart: () => setSpeakingPreviewLang(langKey),
                              onEnd: () => setSpeakingPreviewLang(null),
                              onError: () => setSpeakingPreviewLang(null),
                            });
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-soft-mint text-deep-green hover:bg-emerald/20 transition"
                        >
                          {speakingPreviewLang === langKey ? (
                            <>
                              <Square className="w-3.5 h-3.5" /> Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" /> Play Audio
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={previewTranslations[langKey].instructions}
                      onChange={(e) =>
                        setPreviewTranslations({
                          ...previewTranslations,
                          [langKey]: {
                            ...previewTranslations[langKey],
                            instructions: e.target.value,
                            ambiguousFlag: false,
                          },
                        })
                      }
                      className="input-field text-sm font-telugu"
                    />
                    {previewTranslations[langKey].simpleExplanation && (
                      <p className="text-xs text-secondary-text font-telugu">
                        <strong>Simple explanation:</strong>{' '}
                        {previewTranslations[langKey].simpleExplanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      <ConfirmDialog
        open={showApproveConfirm}
        title={t('doctorApproveSendBtn')}
        message="Approve these exact instructions, medicine dosages, and translations to share with the patient?"
        confirmLabel={t('confirm')}
        cancelLabel={t('cancel')}
        onConfirm={() => void handleApproveAndSend()}
        onCancel={() => setShowApproveConfirm(false)}
      />
    </div>
  );
};
