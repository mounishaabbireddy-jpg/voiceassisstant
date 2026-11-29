import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, CheckCircle2, UserCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { PatientProfile } from '@/types';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export const PatientProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { patientProfile, updatePatientProfile, clearPatientProfile } = useApp();

  const [form, setForm] = useState<PatientProfile>(patientProfile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePatientProfile(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleClear = () => {
    clearPatientProfile();
    setForm({
      patientId: `AM-PT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      age: '',
      gender: '',
      phone: '',
      allergies: '',
      medications: '',
      conditions: '',
    });
    setShowClearConfirm(false);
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
        <h1 className="text-xl font-extrabold text-main-text font-telugu">
          {t('profileTitle')}
        </h1>
        <div className="w-16" />
      </div>

      {savedNotice && (
        <div className="bg-soft-mint border border-deep-green/40 text-deep-green rounded-2xl p-4 flex items-center gap-2.5 font-semibold font-telugu">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>మీ సమాచారం స్థానికంగా సేవ్ చేయబడింది (Saved locally).</span>
        </div>
      )}

      <Card variant="default">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-deep-green font-bold pb-2 border-b border-soft-mint">
            <span className="flex items-center gap-2">
              <UserCheck className="w-5 h-5" />
              <span className="font-telugu">రోగి వివరాలు / Patient Information</span>
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-soft-mint text-deep-green">
              ID: {form.patientId || 'AM-PT-1001'}
            </span>
          </div>

          <div>
            <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
              పేరు / Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="ఉదా: లక్ష్మీ నరసమ్మ / Lakshmi"
              className="input-field font-telugu"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
                వయస్సు / Age
              </label>
              <input
                type="number"
                min={0}
                max={120}
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                placeholder="65"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
                లింగం / Gender
              </label>
              <select
                value={form.gender}
                onChange={(e) =>
                  setForm({
                    ...form,
                    gender: e.target.value as PatientProfile['gender'],
                  })
                }
                className="input-field font-telugu"
              >
                <option value="">ఎంచుకోండి / Select</option>
                <option value="female">స్త్రీ / Female</option>
                <option value="male">పురుషుడు / Male</option>
                <option value="other">ఇతర / Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
              ఫోన్ నంబర్ / Phone Number (Optional)
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="98XXXXXXXX"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
              తెలిసిన అలర్జీలు / Known Allergies
            </label>
            <textarea
              rows={2}
              value={form.allergies}
              onChange={(e) => setForm({ ...form, allergies: e.target.value })}
              placeholder="ఉదా: పెన్సిలిన్ అలర్జీ / None"
              className="input-field font-telugu"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
              ప్రస్తుత మందులు / Current Medications
            </label>
            <textarea
              rows={2}
              value={form.medications}
              onChange={(e) => setForm({ ...form, medications: e.target.value })}
              placeholder="ఉదా: బీపీ లేదా షుగర్ మందులు"
              className="input-field font-telugu"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-main-text mb-1.5 font-telugu">
              పాత ఆరోగ్య సమస్యలు / Existing Conditions
            </label>
            <textarea
              rows={2}
              value={form.conditions}
              onChange={(e) => setForm({ ...form, conditions: e.target.value })}
              placeholder="ఉదా: మధుమేహం (Diabetes), అధిక రక్తపోటు (BP)"
              className="input-field font-telugu"
            />
          </div>

          <div className="pt-2 space-y-3">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              icon={<Save className="w-5 h-5" />}
            >
              <span className="font-telugu">{t('saveProfile')}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="md"
              fullWidth
              icon={<Trash2 className="w-4 h-4 text-vibrant-red" />}
              onClick={() => setShowClearConfirm(true)}
              className="!border-vibrant-red/40 !text-vibrant-red hover:!bg-soft-rose"
            >
              <span className="font-telugu">{t('clearProfile')}</span>
            </Button>
          </div>
        </form>
      </Card>

      <ConfirmDialog
        open={showClearConfirm}
        title={t('clearProfile')}
        message="Are you sure you want to delete your saved patient information from this device?"
        confirmLabel={t('delete')}
        cancelLabel={t('cancel')}
        danger
        onConfirm={handleClear}
        onCancel={() => setShowClearConfirm(false)}
      />
    </div>
  );
};
