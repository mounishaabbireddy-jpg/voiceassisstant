import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, FileText, Stethoscope, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { formatDate, getLanguageNativeName, truncateText } from '@/utils/helpers';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export const ConversationHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { conversations, deleteConversation, clearAllConversations } = useApp();

  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [showDeleteAllConfirm, setShowDeleteAllConfirm] = useState(false);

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
        <h1 className="text-xl font-extrabold text-main-text font-telugu">
          {t('historyTitle')}
        </h1>
        <div className="w-16" />
      </div>

      {conversations.length === 0 ? (
        <Card variant="mint" className="text-center py-12 space-y-4">
          <Clock className="w-12 h-12 text-deep-green/70 mx-auto" />
          <p className="text-lg font-bold text-main-text font-telugu">
            ఇంకా సంభాషణలు లేవు / No conversations yet
          </p>
          <Button variant="primary" onClick={() => navigate('/voice')}>
            <span className="font-telugu">{t('startSpeaking')}</span>
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {conversations.map((item) => (
            <Card key={item.id} variant="default" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-secondary-text">
                  {formatDate(item.createdAt, language)}
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-soft-mint text-deep-green">
                    {getLanguageNativeName(item.language)}
                  </span>
                  {item.isDemoData && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-soft-rose text-vibrant-red">
                      DEMO DATA
                    </span>
                  )}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      item.emergencyDetected
                        ? 'bg-soft-rose text-vibrant-red'
                        : item.status === 'Completed'
                          ? 'bg-deep-green text-white'
                          : 'bg-soft-mint text-deep-green'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              <p className="text-base font-bold text-main-text font-telugu">
                “{truncateText(item.patientStatement, 120)}”
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {!item.emergencyDetected && (
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<FileText className="w-4 h-4" />}
                    onClick={() => navigate(`/summary/${item.id}`)}
                  >
                    Summary
                  </Button>
                )}

                {item.doctorResponse?.approved && (
                  <Button
                    variant="accent"
                    size="sm"
                    icon={<Stethoscope className="w-4 h-4" />}
                    onClick={() => navigate(`/advice/${item.id}`)}
                  >
                    {t('navAdvice')}
                  </Button>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  icon={<Trash2 className="w-4 h-4 text-vibrant-red" />}
                  onClick={() => setDeleteTargetId(item.id)}
                  className="ml-auto !text-vibrant-red"
                >
                  {t('delete')}
                </Button>
              </div>
            </Card>
          ))}

          <Button
            variant="outline"
            size="md"
            fullWidth
            icon={<Trash2 className="w-4 h-4" />}
            onClick={() => setShowDeleteAllConfirm(true)}
            className="!border-vibrant-red/50 !text-vibrant-red hover:!bg-soft-rose"
          >
            <span className="font-telugu">{t('deleteAll')}</span>
          </Button>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        title={t('delete')}
        message="Delete this conversation record?"
        confirmLabel={t('delete')}
        cancelLabel={t('cancel')}
        danger
        onConfirm={() => {
          if (deleteTargetId) deleteConversation(deleteTargetId);
          setDeleteTargetId(null);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />

      <ConfirmDialog
        open={showDeleteAllConfirm}
        title={t('deleteAll')}
        message="Are you sure you want to delete ALL saved conversation records from this device?"
        confirmLabel={t('deleteAll')}
        cancelLabel={t('cancel')}
        danger
        onConfirm={() => {
          clearAllConversations();
          setShowDeleteAllConfirm(false);
        }}
        onCancel={() => setShowDeleteAllConfirm(false)}
      />
    </div>
  );
};
