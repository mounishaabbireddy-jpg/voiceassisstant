import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Volume2,
  RefreshCw,
  Pause,
  Square,
  Copy,
  Download,
  Share2,
  CheckCircle2,
  HelpCircle,
  Pill,
  Calendar,
  AlertTriangle,
  Mic,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { SpeechRecognitionService } from '@/services/SpeechRecognitionService';
import { SpeechSynthesisService } from '@/services/SpeechSynthesisService';
import { PDFService } from '@/services/PDFService';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export const DoctorAdvicePage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const { conversations, patientProfile, saveConversation } = useApp();

  const record = id
    ? conversations.find((c) => c.id === id)
    : conversations.find((c) => c.doctorResponse && c.doctorResponse.approved);

  const [speechError, setSpeechError] = useState('');
  const [copied, setCopied] = useState(false);
  const [clarificationText, setClarificationText] = useState(
    record?.patientClarificationNote || ''
  );
  const [clarificationSent, setClarificationSent] = useState(false);
  const [isRecordingQuestion, setIsRecordingQuestion] = useState(false);

  useEffect(() => {
    return () => {
      SpeechSynthesisService.stop();
      SpeechRecognitionService.stop();
    };
  }, []);

  if (!record || !record.doctorResponse || !record.doctorResponse.approved) {
    return (
      <div className="space-y-5 fade-in">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-deep-green font-semibold min-h-[44px] px-3 rounded-xl hover:bg-soft-mint"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-telugu">{t('back')}</span>
        </button>

        <Card variant="mint" className="text-center py-12 space-y-4">
          <h1 className="text-xl font-bold text-main-text font-telugu">
            {t('doctorAdviceScreenTitle')}
          </h1>
          <p className="text-secondary-text font-telugu">
            ఇంకా డాక్టర్ సూచనలు అందుబాటులో లేవు. ముందుగా వాయిస్ సహాయకుడు లేదా డాక్టర్ డ్యాష్‌బోర్డ్ ఉపయోగించండి.
          </p>
          <Button variant="primary" onClick={() => navigate('/doctor')}>
            Go to Doctor Dashboard (Demo)
          </Button>
        </Card>
      </div>
    );
  }

  const dr = record.doctorResponse;
  const translated = dr.translations[language] || dr.translations.te;

  const fullTextLocalized = [
    translated.instructions,
    translated.simpleExplanation || '',
    dr.medicines
      .map((m) => `${m.name}, ${m.dosage}, ${m.timing}, ${m.duration}`)
      .join('. '),
    translated.precautions,
  ]
    .filter(Boolean)
    .join('. ');

  const fullTextEnglish = [
    dr.instructions,
    dr.medicines
      .map((m) => `Medicine: ${m.name}, Dosage: ${m.dosage}, Timing: ${m.timing}, Duration: ${m.duration}`)
      .join('. '),
    dr.precautions ? `Precautions: ${dr.precautions}` : '',
  ]
    .filter(Boolean)
    .join('. ');

  const handlePlayLocalized = () => {
    setSpeechError('');
    SpeechSynthesisService.speak(fullTextLocalized, language, {
      onError: (msg) => setSpeechError(msg),
    });
  };

  const handlePlayEnglish = () => {
    setSpeechError('');
    SpeechSynthesisService.speakIndianEnglish(fullTextEnglish, {
      onError: (msg) => setSpeechError(msg),
    });
  };

  const handlePlayBoth = () => {
    setSpeechError('');
    if (language === 'en') {
      handlePlayEnglish();
      return;
    }
    SpeechSynthesisService.speakSequence(
      [
        { text: fullTextLocalized, lang: language },
        { text: fullTextEnglish, lang: 'en' },
      ],
      {
        onError: (msg) => setSpeechError(msg),
      }
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${translated.instructions}${
          translated.simpleExplanation ? `\n\n${translated.simpleExplanation}` : ''
        }\n\nMedicines:\n${dr.medicines
          .map((m) => `- ${m.name} (${m.dosage}, ${m.timing}, ${m.duration})`)
          .join('\n')}\n\nPrecautions: ${translated.precautions}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Aarogya Mesa - Doctor Advice',
          text: `${fullTextLocalized}\n\n${fullTextEnglish}`,
        });
      } catch {
        // User cancelled share
      }
    } else {
      await handleCopy();
    }
  };

  const handleUnderstanding = (choice: 'understood' | 'needs_clarification') => {
    saveConversation({
      ...record,
      patientUnderstanding: choice,
    });
  };

  const handleSendClarification = () => {
    saveConversation({
      ...record,
      patientUnderstanding: 'needs_clarification',
      patientClarificationNote: clarificationText,
    });
    setClarificationSent(true);
  };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-deep-green font-semibold min-h-[44px] px-3 rounded-xl hover:bg-soft-mint"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-telugu">{t('back')}</span>
        </button>
        <h1 className="text-lg sm:text-xl font-extrabold text-main-text font-telugu text-center">
          {t('doctorAdviceScreenTitle')}
        </h1>
        <div className="w-12" />
      </div>

      {/* Audio Playback Controls (Telugu + English) */}
      <Card variant="glass" className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <Button variant="primary" size="md" icon={<Volume2 className="w-5 h-5" />} onClick={handlePlayBoth}>
            <span className="font-telugu">Play Both (తెలుగు + English)</span>
          </Button>
          <Button variant="secondary" size="md" icon={<Volume2 className="w-5 h-5" />} onClick={handlePlayLocalized}>
            <span className="font-telugu">{t('playVoice')}</span>
          </Button>
          <Button variant="secondary" size="md" icon={<Volume2 className="w-5 h-5" />} onClick={handlePlayEnglish}>
            <span>Listen in English</span>
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <Button variant="outline" size="sm" icon={<RefreshCw className="w-4 h-4" />} onClick={handlePlayBoth}>
            <span className="font-telugu">{t('replayVoice')}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={<Pause className="w-4 h-4" />}
            onClick={() => SpeechSynthesisService.pause()}
          >
            <span className="font-telugu">{t('pauseVoice')}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={<Square className="w-4 h-4" />}
            onClick={() => SpeechSynthesisService.stop()}
          >
            <span className="font-telugu">{t('stopVoice')}</span>
          </Button>
        </div>

        {speechError && (
          <p className="text-xs text-vibrant-red bg-soft-rose p-2.5 rounded-xl font-telugu">
            {speechError}
          </p>
        )}
      </Card>

      {/* Translated Instructions */}
      <Card variant="mint" title="డాక్టర్ సూచనలు / Doctor-Approved Instructions">
        <p className="text-lg sm:text-xl font-bold text-main-text font-telugu leading-relaxed">
          {translated.instructions}
        </p>
        {translated.simpleExplanation && (
          <div className="mt-3 p-3.5 rounded-xl bg-white/80 border border-emerald/25">
            <p className="text-xs font-bold uppercase tracking-wider text-deep-green mb-1">
              Simple Explanation
            </p>
            <p className="text-base text-main-text font-telugu leading-relaxed">
              {translated.simpleExplanation}
            </p>
          </div>
        )}
        {language !== 'en' && (
          <p className="text-sm text-secondary-text mt-3 pt-3 border-t border-emerald/30">
            Original (EN): {dr.instructions}
          </p>
        )}
      </Card>

      {/* Medicines */}
      {dr.medicines.length > 0 && (
        <Card variant="default" title="మందులు / Prescribed Medicines" icon={<Pill className="w-5 h-5" />}>
          <div className="space-y-3">
            {dr.medicines.map((m) => (
              <div
                key={m.id}
                className="p-4 rounded-xl bg-mint-canvas border border-emerald/40 space-y-1"
              >
                <p className="text-lg font-extrabold text-deep-green">{m.name}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 text-sm text-main-text">
                  <span>
                    <strong>Dosage:</strong> {m.dosage || 'As directed'}
                  </span>
                  <span>
                    <strong>Timing:</strong> {m.timing || 'As directed'}
                  </span>
                  <span>
                    <strong>Duration:</strong> {m.duration || 'As directed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Precautions & Follow-up */}
      {translated.precautions && (
        <Card variant="rose" title="జాగ్రత్తలు / Precautions" icon={<AlertTriangle className="w-5 h-5 text-vibrant-red" />}>
          <p className="text-base font-semibold text-main-text font-telugu">
            {translated.precautions}
          </p>
        </Card>
      )}

      {dr.followUpDate && (
        <Card variant="accent" title="తదుపరి సందర్శన తేదీ / Follow-up Date" icon={<Calendar className="w-5 h-5 text-vibrant-red" />}>
          <p className="text-lg font-bold text-deep-green">{dr.followUpDate}</p>
        </Card>
      )}

      {/* Utility Actions: Copy, PDF, Share */}
      <div className="grid grid-cols-3 gap-2.5">
        <Button variant="secondary" size="md" icon={<Copy className="w-4 h-4" />} onClick={() => void handleCopy()}>
          {copied ? 'Copied!' : t('copyText')}
        </Button>
        <Button
          variant="secondary"
          size="md"
          icon={<Download className="w-4 h-4" />}
          onClick={() => PDFService.generateConversationPDF(record, patientProfile)}
        >
          {t('downloadPdf')}
        </Button>
        <Button variant="secondary" size="md" icon={<Share2 className="w-4 h-4" />} onClick={() => void handleShare()}>
          {t('shareAdvice')}
        </Button>
      </div>

      {/* Patient Understanding Confirmation */}
      <Card variant="default" className="border-2 border-deep-green/30 space-y-4">
        <h2 className="text-lg font-extrabold text-main-text font-telugu text-center">
          {t('understandingQuestion')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant={record.patientUnderstanding === 'understood' ? 'primary' : 'outline'}
            size="lg"
            icon={<CheckCircle2 className="w-5 h-5" />}
            onClick={() => handleUnderstanding('understood')}
          >
            <span className="font-telugu">{t('yesUnderstood')}</span>
          </Button>
          <Button
            variant={record.patientUnderstanding === 'needs_clarification' ? 'danger' : 'outline'}
            size="lg"
            icon={<HelpCircle className="w-5 h-5" />}
            onClick={() => handleUnderstanding('needs_clarification')}
          >
            <span className="font-telugu">{t('noNeedClarification')}</span>
          </Button>
        </div>

        {record.patientUnderstanding === 'needs_clarification' && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-deep-green font-telugu">
                Speak or type your question about medicines
              </span>
              {SpeechRecognitionService.isSupported() && (
                <Button
                  type="button"
                  variant={isRecordingQuestion ? 'danger' : 'secondary'}
                  size="sm"
                  icon={isRecordingQuestion ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  onClick={() => {
                    if (isRecordingQuestion) {
                      SpeechRecognitionService.stop();
                      setIsRecordingQuestion(false);
                      return;
                    }
                    SpeechRecognitionService.start(language, {
                      onStart: () => setIsRecordingQuestion(true),
                      onResult: (text) => setClarificationText(text),
                      onError: () => setIsRecordingQuestion(false),
                      onEnd: () => setIsRecordingQuestion(false),
                    });
                  }}
                >
                  {isRecordingQuestion ? 'Stop Mic' : 'Speak Question'}
                </Button>
              )}
            </div>
            <textarea
              rows={2}
              value={clarificationText}
              onChange={(e) => setClarificationText(e.target.value)}
              placeholder="మీ సందేహం ఏమిటో ఇక్కడ రాయండి / Write your question for the doctor..."
              className="input-field font-telugu"
            />
            <Button variant="primary" size="md" fullWidth onClick={handleSendClarification}>
              Send Question to Doctor
            </Button>
            {clarificationSent && (
              <p className="text-sm font-semibold text-deep-green font-telugu">
                మీ ప్రశ్న డాక్టర్‌కు సేవ్ చేయబడింది.
              </p>
            )}
          </div>
        )}
      </Card>

      <p className="text-center text-xs text-secondary-text font-telugu pb-2">
        {t('disclaimerMedical')}
      </p>
    </div>
  );
};
