import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Stethoscope, Copy } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { PDFService } from '@/services/PDFService';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { SummaryEditor } from '@/components/SummaryEditor';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export const SummaryViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const { conversations, patientProfile, saveConversation } = useApp();

  const record = conversations.find((c) => c.id === id);
  const [showShareConsent, setShowShareConsent] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!record) {
    return (
      <div className="space-y-4 fade-in">
        <Button variant="secondary" onClick={() => navigate('/history')}>
          Back to History
        </Button>
        <Card variant="mint">
          <p className="font-telugu">Summary record not found.</p>
        </Card>
      </div>
    );
  }

  const handleShareConfirmed = async () => {
    setShowShareConsent(false);
    const shareText = `Aarogya Mesa Summary\nChief Concern: ${record.englishSummary.chiefConcern}\nSymptoms: ${record.englishSummary.symptomsReported}\nDuration: ${record.englishSummary.durationOnset}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Aarogya Mesa Summary', text: shareText });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/history')}
          className="inline-flex items-center gap-2 text-deep-green font-semibold min-h-[44px] px-3 rounded-xl hover:bg-soft-mint"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-telugu">{t('back')}</span>
        </button>
        <h1 className="text-xl font-extrabold text-main-text font-telugu">
          {t('summaryTitle')}
        </h1>
        <div className="w-16" />
      </div>

      <Card variant="accent" className="text-center py-3">
        <p className="text-sm font-bold text-vibrant-red font-telugu">
          {t('disclaimerMedical')}
        </p>
      </Card>

      <SummaryEditor
        teluguSummary={record.teluguSummary}
        englishSummary={record.englishSummary}
        editable
        onChangeTelugu={(updated) =>
          saveConversation({ ...record, teluguSummary: updated })
        }
        onChangeEnglish={(updated) =>
          saveConversation({ ...record, englishSummary: updated })
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Button
          variant="secondary"
          icon={<Download className="w-4 h-4" />}
          onClick={() => PDFService.generateConversationPDF(record, patientProfile)}
        >
          {t('downloadPdf')}
        </Button>

        <Button
          variant="secondary"
          icon={copied ? <Copy className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          onClick={() => setShowShareConsent(true)}
        >
          {copied ? 'Copied!' : t('shareAdvice')}
        </Button>

        <Button
          variant="primary"
          icon={<Stethoscope className="w-4 h-4" />}
          onClick={() => navigate('/doctor')}
        >
          Open Doctor Dashboard
        </Button>
      </div>

      <ConfirmDialog
        open={showShareConsent}
        title="Consent to Share Summary"
        message="Do you consent to sharing this health summary? Only share with trusted healthcare providers or family."
        confirmLabel="I Consent & Share"
        cancelLabel={t('cancel')}
        onConfirm={handleShareConfirmed}
        onCancel={() => setShowShareConsent(false)}
      />
    </div>
  );
};
