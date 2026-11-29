import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Send,
  Sparkles,
  SkipForward,
  RotateCcw,
  AlertCircle,
  Volume2,
  Square,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { AudioRecorderService } from '@/services/AudioRecorderService';
import { SpeechRecognitionService } from '@/services/SpeechRecognitionService';
import { SpeechSynthesisService } from '@/services/SpeechSynthesisService';
import { EmergencyDetectionService } from '@/services/EmergencyDetectionService';
import { SymptomExtractionService } from '@/services/SymptomExtractionService';
import { FollowUpQuestionService } from '@/services/FollowUpQuestionService';
import { AIService } from '@/services/AIService';
import {
  BilingualSummaryFields,
  ConversationRecord,
  EmergencyAlertResult,
  FollowUpQuestion,
  Symptom,
} from '@/types';
import { generateId, sanitizeInput } from '@/utils/helpers';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { MicrophoneButton } from '@/components/MicrophoneButton';
import { PatientStatementCard } from '@/components/PatientStatementCard';
import { EmergencyAlert } from '@/components/EmergencyAlert';
import { SummaryEditor } from '@/components/SummaryEditor';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { LoadingSpinner } from '@/components/LoadingSpinner';

type Phase = 'input' | 'followup' | 'summary' | 'emergency';

const NORMAL_DEMO_STATEMENT = 'నాకు రెండు రోజులుగా జ్వరం, తలనొప్పి, శరీరం నొప్పుతోంది.';
const EMERGENCY_DEMO_STATEMENT = 'నాకు ఛాతిలో తీవ్రమైన నొప్పిగా ఉంది.';

export const VoiceAssistantPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { language, t } = useLanguage();
  const { patientProfile, saveConversation } = useApp();

  const [phase, setPhase] = useState<Phase>('input');
  const [micStatus, setMicStatus] = useState<'idle' | 'listening' | 'processing' | 'error'>('idle');
  const [recorderSupported] = useState(() => AudioRecorderService.isSupported());
  const [speechSupported] = useState(() => SpeechRecognitionService.isSupported());
  const [speechError, setSpeechError] = useState('');
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiSource, setAiSource] = useState<'gemini' | 'demo-local' | null>(null);
  const isDemoSession = Boolean(searchParams.get('demo'));

  const [transcript, setTranscript] = useState('');
  const [isEditingTranscript, setIsEditingTranscript] = useState(
    searchParams.get('mode') === 'type'
  );

  const [extractedSymptoms, setExtractedSymptoms] = useState<Symptom[]>([]);
  const [extractedDuration, setExtractedDuration] = useState('');
  const [extractedSeverity, setExtractedSeverity] = useState('');
  const [organizedEnglish, setOrganizedEnglish] = useState('');

  const [followUps, setFollowUps] = useState<FollowUpQuestion[]>([]);
  const [currentFollowUpIndex, setCurrentFollowUpIndex] = useState(0);
  const [followUpInput, setFollowUpInput] = useState('');

  const [emergencyAlert, setEmergencyAlert] = useState<EmergencyAlertResult | null>(null);

  const [teluguSummary, setTeluguSummary] = useState<BilingualSummaryFields | null>(null);
  const [englishSummary, setEnglishSummary] = useState<BilingualSummaryFields | null>(null);
  const [showSendConfirm, setShowSendConfirm] = useState(false);
  const [isSpeakingSummary, setIsSpeakingSummary] = useState(false);

  const buildSummariesWithAI = async (
    statement: string,
    questions: FollowUpQuestion[]
  ) => {
    setAiProcessing(true);
    try {
      const result = await AIService.analyzePatientToDoctor({
        statement,
        language,
        profile: patientProfile,
        followUps: questions,
        isDemoMode: isDemoSession,
      });

      if (result.emergencyDetected) {
        const alert = EmergencyDetectionService.detectEmergency(statement);
        setEmergencyAlert({
          ...alert,
          detected: true,
          keywords: result.emergencyKeywords.length > 0 ? result.emergencyKeywords : alert.keywords,
        });
        setPhase('emergency');
        return;
      }

      setExtractedSymptoms(result.symptoms);
      setExtractedDuration(result.duration);
      setExtractedSeverity(result.severity);
      setOrganizedEnglish(result.medicalEnglish);
      setTeluguSummary(result.teluguSummary);
      setEnglishSummary(result.englishSummary);
      setAiSource(result.source);
      setPhase('summary');
    } finally {
      setAiProcessing(false);
    }
  };

  const processPatientInput = async (rawText: string) => {
    const cleanText = sanitizeInput(rawText);
    if (!cleanText) return;

    setTranscript(cleanText);
    setIsEditingTranscript(false);

    // 1. Immediate Emergency Check FIRST
    const emergency = EmergencyDetectionService.detectEmergency(cleanText);
    if (emergency.detected) {
      setEmergencyAlert(emergency);
      setPhase('emergency');
      const emergencyRecord: ConversationRecord = {
        id: generateId(),
        patientId: patientProfile.patientId || 'AM-PT-1001',
        patientName: patientProfile.name || 'Patient',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        language,
        patientStatement: cleanText,
        extractedSymptoms: [],
        extractedDuration: '',
        extractedSeverity: '',
        organizedEnglish: 'EMERGENCY DETECTED — Routine summary disabled.',
        followUpQuestions: [],
        teluguSummary: {
          patientDetails: '',
          chiefConcern: cleanText,
          symptomsReported: 'అత్యవసర పరిస్థితి గుర్తించబడింది',
          durationOnset: '',
          severity: '',
          associatedSymptoms: '',
          currentMedications: '',
          knownAllergies: '',
          medicalHistory: '',
          additionalInfo: '',
          questionsForDoctor: '',
        },
        englishSummary: {
          patientDetails: '',
          chiefConcern: cleanText,
          symptomsReported: 'Emergency detected — routine summary disabled.',
          durationOnset: '',
          severity: '',
          associatedSymptoms: '',
          currentMedications: '',
          knownAllergies: '',
          medicalHistory: '',
          additionalInfo: '',
          questionsForDoctor: '',
        },
        patientApproved: false,
        sharingConsentGiven: false,
        emergencyDetected: true,
        emergencyKeywords: emergency.keywords,
        status: 'Emergency',
        doctorResponse: null,
        isDemoData: isDemoSession,
        aiProvider: 'demo-local',
      };
      saveConversation(emergencyRecord);
      return;
    }

    // 2. Quick symptom extraction for follow-up question filtering
    const extraction = SymptomExtractionService.extractSymptoms(cleanText, language);
    setExtractedSymptoms(extraction.symptoms);
    setExtractedDuration(extraction.duration);
    setExtractedSeverity(extraction.severity);
    setOrganizedEnglish(extraction.organizedEnglish);

    // 3. Build Follow-up Questions (max 3, skip already answered)
    const questions = FollowUpQuestionService.buildInitialQuestions(
      extraction.duration,
      extraction.severity
    );
    setFollowUps(questions);
    setCurrentFollowUpIndex(0);

    if (questions.length > 0) {
      setPhase('followup');
    } else {
      await buildSummariesWithAI(cleanText, []);
    }
  };

  useEffect(() => {
    const demo = searchParams.get('demo');
    if (demo === 'normal') {
      void processPatientInput(NORMAL_DEMO_STATEMENT);
    } else if (demo === 'emergency') {
      void processPatientInput(EMERGENCY_DEMO_STATEMENT);
    }
    return () => {
      AudioRecorderService.cancelRecording();
      SpeechRecognitionService.stop();
      SpeechSynthesisService.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const startBrowserSpeechFallback = () => {
    const started = SpeechRecognitionService.start(language, {
      onStart: () => setMicStatus('listening'),
      onResult: (text) => setTranscript(text),
      onError: (msg) => {
        setMicStatus('error');
        setSpeechError(msg);
      },
      onEnd: () => setMicStatus('idle'),
    });
    if (!started) {
      setMicStatus('error');
    }
  };

  const handleToggleMic = async () => {
    if (micStatus === 'listening') {
      if (SpeechRecognitionService.getIsListening()) {
        SpeechRecognitionService.stop();
        setMicStatus('idle');
      } else if (recorderSupported) {
        setMicStatus('processing');
        try {
          const { audioBase64, mimeType } = await AudioRecorderService.stopRecording();
          const text = await AIService.transcribeAudio(audioBase64, mimeType, language);
          if (text) {
            setTranscript((prev) => (prev ? `${prev} ${text}` : text));
          }
          setMicStatus('idle');
        } catch (err: any) {
          setMicStatus('error');
          setSpeechError(
            err?.message ||
              'Gemini transcription unavailable. You can edit or type your symptoms below.'
          );
        }
      } else {
        setMicStatus('idle');
      }
      return;
    }

    setSpeechError('');
    // Prefer instant live browser SpeechRecognition when supported (Chrome/Edge/Android)
    if (speechSupported) {
      startBrowserSpeechFallback();
      return;
    }

    // Fallback to MediaRecorder + Gemini /api/gemini/chat when SpeechRecognition is unavailable
    if (recorderSupported) {
      try {
        await AudioRecorderService.startRecording();
        setMicStatus('listening');
        return;
      } catch (err: any) {
        setMicStatus('error');
        setSpeechError(err?.message || t('speechNotSupported'));
        return;
      }
    }

    setMicStatus('error');
    setSpeechError(t('speechNotSupported'));
  };

  const handleFollowUpSubmit = async (skipped = false) => {
    const answerText = skipped ? 'తెలియదు (Skipped)' : sanitizeInput(followUpInput);
    const updated = followUps.map((q, idx) =>
      idx === currentFollowUpIndex
        ? {
            ...q,
            answered: true,
            skipped: skipped || FollowUpQuestionService.isUnknownAnswer(answerText),
            answer: answerText || 'తెలియదు',
          }
        : q
    );
    setFollowUps(updated);
    setFollowUpInput('');

    if (currentFollowUpIndex + 1 < updated.length) {
      setCurrentFollowUpIndex(currentFollowUpIndex + 1);
    } else {
      await buildSummariesWithAI(transcript, updated);
    }
  };

  const handleSpeakEnglishSummary = () => {
    if (!englishSummary) return;
    if (isSpeakingSummary) {
      SpeechSynthesisService.stop();
      setIsSpeakingSummary(false);
      return;
    }
    const text = `Patient summary. Chief concern: ${englishSummary.chiefConcern}. Symptoms reported: ${englishSummary.symptomsReported}. Duration: ${englishSummary.durationOnset}. Severity: ${englishSummary.severity}.`;
    SpeechSynthesisService.speakIndianEnglish(text, {
      onStart: () => setIsSpeakingSummary(true),
      onEnd: () => setIsSpeakingSummary(false),
      onError: () => setIsSpeakingSummary(false),
    });
  };

  const handleApproveAndSend = () => {
    if (!teluguSummary || !englishSummary) return;

    const record: ConversationRecord = {
      id: generateId(),
      patientId: patientProfile.patientId || 'AM-PT-1001',
      patientName: patientProfile.name || 'Patient',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      language,
      patientStatement: transcript,
      extractedSymptoms,
      extractedDuration,
      extractedSeverity,
      organizedEnglish,
      followUpQuestions: followUps,
      teluguSummary,
      englishSummary,
      patientApproved: true,
      sharingConsentGiven: true,
      emergencyDetected: false,
      emergencyKeywords: [],
      status: 'Awaiting Doctor Review',
      doctorResponse: null,
      isDemoData: isDemoSession,
      aiProvider: aiSource === 'gemini' ? 'gemini' : 'demo-local',
    };

    saveConversation(record);
    setShowSendConfirm(false);
    navigate(`/summary/${record.id}`);
  };

  return (
    <div className="space-y-5 fade-in">
      {phase === 'emergency' && emergencyAlert && (
        <EmergencyAlert
          alert={emergencyAlert}
          onAcknowledge={() => {
            setEmergencyAlert(null);
            navigate('/');
          }}
        />
      )}

      {/* Top Header */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-deep-green font-semibold min-h-[44px] px-3 rounded-xl hover:bg-soft-mint transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-telugu">{t('back')}</span>
        </button>
        <h1 className="text-xl font-extrabold text-main-text font-telugu">
          {t('voiceAssistantTitle')}
        </h1>
        <div className="w-16" />
      </div>

      {aiProcessing && (
        <Card variant="glass">
          <LoadingSpinner text="AI translating & structuring medical summary..." size="lg" />
        </Card>
      )}

      {/* PHASE 1: INPUT (VOICE OR TEXT) */}
      {!aiProcessing && phase === 'input' && (
        <div className="space-y-5">
          <Card variant="glass" className="text-center py-7">
            <MicrophoneButton
              status={micStatus}
              onClick={() => void handleToggleMic()}
              label={
                micStatus === 'listening'
                  ? t('listeningNow')
                  : micStatus === 'processing'
                    ? 'Transcribing speech...'
                    : t('tapMicToSpeak')
              }
            />

            {!recorderSupported && !speechSupported && (
              <div className="mt-4 bg-soft-rose text-main-text rounded-xl p-3 text-sm flex items-center gap-2 justify-center font-telugu">
                <AlertCircle className="w-4 h-4 text-vibrant-red shrink-0" />
                <span>{t('speechNotSupported')}</span>
              </div>
            )}

            {speechError && (
              <div className="mt-4 bg-soft-rose text-main-text rounded-xl p-3 text-sm font-telugu">
                {speechError}
              </div>
            )}

            {micStatus === 'listening' && (
              <div className="mt-4 flex justify-center gap-3">
                <Button variant="danger" size="sm" onClick={() => void handleToggleMic()}>
                  {t('stopListening')}
                </Button>
              </div>
            )}
          </Card>

          {/* Transcript / Manual Typing Box */}
          <Card variant="default" className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="patient-transcript"
                className="text-sm font-bold text-deep-green font-telugu"
              >
                {t('patientStatementLabel')}
              </label>
              <div className="flex gap-2">
                {transcript && (
                  <button
                    type="button"
                    onClick={() => setTranscript('')}
                    className="text-xs font-semibold text-secondary-text hover:text-deep-green inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {t('retrySpeaking')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsEditingTranscript(!isEditingTranscript)}
                  className="text-xs font-semibold text-deep-green inline-flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" /> {t('editTranscript')}
                </button>
              </div>
            </div>

            <textarea
              id="patient-transcript"
              rows={4}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder={t('typePlaceholder')}
              className="input-field text-base sm:text-lg font-telugu"
            />

            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={!transcript.trim()}
              icon={<Sparkles className="w-5 h-5" />}
              onClick={() => void processPatientInput(transcript)}
            >
              <span className="font-telugu">{t('analyzeSymptoms')}</span>
            </Button>
          </Card>
        </div>
      )}

      {/* PHASE 2: SMART FOLLOW-UP QUESTIONS */}
      {!aiProcessing && phase === 'followup' && (
        <div className="space-y-5">
          <PatientStatementCard
            originalText={transcript}
            organizedEnglish={organizedEnglish}
          />

          {followUps[currentFollowUpIndex] && (
            <Card variant="default" className="border-2 border-deep-green/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-deep-green font-telugu">
                  {t('followUpTitle')} ({currentFollowUpIndex + 1} / {followUps.length})
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs bg-soft-mint text-deep-green font-semibold">
                  Max 3
                </span>
              </div>

              <h2 className="text-xl font-bold text-main-text font-telugu leading-relaxed">
                {followUps[currentFollowUpIndex].question[language] ||
                  followUps[currentFollowUpIndex].question.en}
              </h2>

              <input
                type="text"
                value={followUpInput}
                onChange={(e) => setFollowUpInput(e.target.value)}
                placeholder={t('answerPlaceholder')}
                className="input-field font-telugu"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  variant="primary"
                  size="md"
                  disabled={!followUpInput.trim()}
                  icon={<CheckCircle2 className="w-5 h-5" />}
                  onClick={() => void handleFollowUpSubmit(false)}
                >
                  <span className="font-telugu">{t('submitAnswer')}</span>
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  icon={<SkipForward className="w-5 h-5" />}
                  onClick={() => void handleFollowUpSubmit(true)}
                >
                  <span className="font-telugu">{t('skipQuestion')}</span>
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* PHASE 3: BILINGUAL SUMMARY REVIEW & APPROVAL */}
      {!aiProcessing && phase === 'summary' && teluguSummary && englishSummary && (
        <div className="space-y-5">
          <PatientStatementCard
            originalText={transcript}
            organizedEnglish={organizedEnglish}
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                aiSource === 'gemini'
                  ? 'bg-soft-mint text-deep-green'
                  : 'bg-soft-rose text-vibrant-red'
              }`}
            >
              {aiSource === 'gemini'
                ? 'Gemini Medical Summary (Not a Diagnosis)'
                : 'DEMO DATA — Simulated Summary'}
            </span>
            <Button
              variant="secondary"
              size="sm"
              icon={isSpeakingSummary ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              onClick={handleSpeakEnglishSummary}
            >
              {isSpeakingSummary ? 'Stop Audio' : 'Listen (Indian English)'}
            </Button>
          </div>

          <Card variant="accent" className="text-center py-3">
            <p className="text-sm font-bold text-vibrant-red font-telugu">
              {t('disclaimerMedical')}
            </p>
          </Card>

          <SummaryEditor
            teluguSummary={teluguSummary}
            englishSummary={englishSummary}
            editable
            onChangeTelugu={setTeluguSummary}
            onChangeEnglish={setEnglishSummary}
          />

          <Button
            variant="primary"
            size="xl"
            fullWidth
            icon={<Send className="w-5 h-5" />}
            onClick={() => setShowSendConfirm(true)}
          >
            <span className="font-telugu">{t('approveAndSendDoctor')}</span>
          </Button>
        </div>
      )}

      <ConfirmDialog
        open={showSendConfirm}
        title={t('approveAndSendDoctor')}
        message="Do you approve this summary and consent to share it with the doctor dashboard on this device?"
        confirmLabel={t('confirm')}
        cancelLabel={t('cancel')}
        onConfirm={handleApproveAndSend}
        onCancel={() => setShowSendConfirm(false)}
      />
    </div>
  );
};
