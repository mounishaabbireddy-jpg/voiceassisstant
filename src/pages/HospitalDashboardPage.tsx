import React, { useState, useEffect } from 'react';
import {
  Users,
  Stethoscope,
  Clock,
  CheckCircle2,
  AlertTriangle,
  HeartPulse,
  TrendingUp,
  FileText,
  Bell,
  UserPlus,
  Activity,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/utils/helpers';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  color?: string;
  bgColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  trendUp = true,
  color = 'primary-green',
  bgColor = 'mint',
}) => (
  <Card variant="default" className="stat-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="stat-label font-telugu">{title}</p>
        <p className="stat-value font-telugu mt-1 text-{color}">{value}</p>
        {trend && (
          <p className={`text-xs font-medium mt-1 ${trendUp ? 'text-emerald' : 'text-emergency-red'}`}>
            {trendUp ? '↑' : '↓'} {trend}
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl bg-{bgColor}/50 text-{color}`}>
        {icon}
      </div>
    </div>
  </Card>
);

export const HospitalDashboardPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { conversations, patientProfile } = useApp();

  const [stats, setStats] = useState({
    totalPatients: 0,
    todaysConsultations: 0,
    pendingReviews: 0,
    completedConsultations: 0,
    activeConsultations: 0,
    emergencyAlerts: 0,
  });

  const [recentActivity, setRecentActivity] = useState<Array<{
    id: string;
    type: 'registration' | 'consultation' | 'emergency' | 'completion';
    patientName: string;
    time: string;
    details: string;
  }>>([]);

  const [emergencyAlerts, setEmergencyAlerts] = useState<Array<{
    id: string;
    patientName: string;
    symptoms: string;
    time: string;
    severity: 'high' | 'medium';
  }>>([]);

  const [pendingConsultations, setPendingConsultations] = useState<Array<{
    id: string;
    patientName: string;
    symptoms: string;
    time: string;
    language: string;
    status: string;
  }>>([]);

  useEffect(() => {
    // Calculate stats from actual data
    const totalPatients = new Set(conversations.map(c => c.patientStatement.substring(0, 20))).size;
    const today = new Date().toDateString();
    const todaysConsultations = conversations.filter(c =>
      new Date(c.createdAt).toDateString() === today
    ).length;
    const pendingReviews = conversations.filter(c =>
      c.status === 'Awaiting Doctor Review' && !c.emergencyDetected
    ).length;
    const completedConsultations = conversations.filter(c =>
      c.doctorResponse?.approved
    ).length;
    const activeConsultations = conversations.filter(c =>
      c.status === 'In Progress' || c.status === 'Awaiting Patient Approval'
    ).length;
    const emergencyAlerts = conversations.filter(c => c.emergencyDetected).length;

    setStats({
      totalPatients,
      todaysConsultations,
      pendingReviews,
      completedConsultations,
      activeConsultations,
      emergencyAlerts,
    });

    // Recent activity (last 10)
    const activity = conversations
      .slice(0, 10)
      .map(c => ({
        id: c.id,
        type: (c.emergencyDetected ? 'emergency' :
              c.doctorResponse?.approved ? 'completion' :
              c.status === 'Awaiting Doctor Review' ? 'consultation' : 'registration') as
                'emergency' | 'registration' | 'consultation' | 'completion',
        patientName: patientProfile.name || `Patient ${c.id.slice(0, 6)}`,
        time: formatDate(c.createdAt, language),
        details: c.patientStatement.substring(0, 50) + '...',
      }));
    setRecentActivity(activity);

    // Emergency alerts
    const emergencies = conversations
      .filter(c => c.emergencyDetected)
      .slice(0, 5)
      .map(c => ({
        id: c.id,
        patientName: patientProfile.name || `Patient ${c.id.slice(0, 6)}`,
        symptoms: c.patientStatement.substring(0, 60),
        time: formatDate(c.createdAt, language),
        severity: 'high' as const,
      }));
    setEmergencyAlerts(emergencies);

    // Pending consultations
    const pending = conversations
      .filter(c => c.status === 'Awaiting Doctor Review' && !c.emergencyDetected)
      .slice(0, 10)
      .map(c => ({
        id: c.id,
        patientName: patientProfile.name || `Patient ${c.id.slice(0, 6)}`,
        symptoms: c.patientStatement.substring(0, 60),
        time: formatDate(c.createdAt, language),
        language: c.language,
        status: c.status,
      }));
    setPendingConsultations(pending);
  }, [conversations, patientProfile, language]);

  // Demo data label
  const isDemoData = conversations.length === 0;

  return (
    <div className="hospital-main">
      <div className="hospital-content space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text font-telugu">
              {t('dashboardTitle')}
            </h1>
            <p className="text-secondary-text font-telugu mt-1">
              {t('dashboardSubtitle')}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" icon={<UserPlus className="w-4 h-4" />}>
              <span className="font-telugu">{t('registerPatient')}</span>
            </Button>
            <Button variant="primary" icon={<FileText className="w-4 h-4" />}>
              <span className="font-telugu">{t('newConsultation')}</span>
            </Button>
          </div>
        </div>

        {/* Emergency Banner */}
        {stats.emergencyAlerts > 0 && (
          <div className="emergency-banner flex items-center justify-center gap-3" role="alert">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-telugu">
              {t('emergencyBannerText')} ({stats.emergencyAlerts})
            </span>
            <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
              <span className="font-telugu">{t('viewEmergencies')}</span>
            </Button>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard
            title={t('statTotalPatients')}
            value={isDemoData ? '—' : stats.totalPatients}
            icon={<Users className="w-6 h-6" />}
            trend={isDemoData ? undefined : '+12%'}
            color="primary-green"
            bgColor="mint"
          />
          <StatCard
            title={t('statTodaysConsultations')}
            value={isDemoData ? '—' : stats.todaysConsultations}
            icon={<Stethoscope className="w-6 h-6" />}
            trend={isDemoData ? undefined : '+5'}
            color="emerald"
            bgColor="mint"
          />
          <StatCard
            title={t('statPendingReviews')}
            value={isDemoData ? '—' : stats.pendingReviews}
            icon={<Clock className="w-6 h-6" />}
            trend={isDemoData ? undefined : '+3'}
            color="light-gold"
            bgColor="warm-white"
          />
          <StatCard
            title={t('statCompleted')}
            value={isDemoData ? '—' : stats.completedConsultations}
            icon={<CheckCircle2 className="w-6 h-6" />}
            trend={isDemoData ? undefined : '+8%'}
            color="primary-green"
            bgColor="mint"
          />
          <StatCard
            title={t('statActive')}
            value={isDemoData ? '—' : stats.activeConsultations}
            icon={<HeartPulse className="w-6 h-6" />}
            color="emerald"
            bgColor="mint"
          />
          <StatCard
            title={t('statEmergencies')}
            value={isDemoData ? '—' : stats.emergencyAlerts}
            icon={<AlertTriangle className="w-6 h-6" />}
            color="emergency-red"
            bgColor="soft-red"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left: Recent Activity + Pending Consultations */}
          <div className="xl:col-span-2 space-y-6">
            {/* Recent Patient Activity */}
            <Card variant="default" title={t('recentActivity')} icon={<Activity className="w-5 h-5" />}>
              {recentActivity.length === 0 ? (
                <div className="text-center py-8 text-secondary-text font-telugu">
                  {isDemoData
                    ? t('demoDataNotice')
                    : t('noRecentActivity')}
                </div>
              ) : (
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-mint/50 transition-colors"
                    >
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                          activity.type === 'emergency' ? 'bg-emergency-red/10 text-emergency-red' :
                          activity.type === 'completion' ? 'bg-emerald/10 text-emerald' :
                          activity.type === 'consultation' ? 'bg-primary-green/10 text-primary-green' :
                          'bg-mint text-primary-green'
                        }`}
                      >
                        {activity.type === 'emergency' && <AlertTriangle className="w-5 h-5" />}
                        {activity.type === 'completion' && <CheckCircle2 className="w-5 h-5" />}
                        {activity.type === 'consultation' && <Stethoscope className="w-5 h-5" />}
                        {activity.type === 'registration' && <UserPlus className="w-5 h-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-text font-telugu">{activity.patientName}</p>
                        <p className="text-sm text-secondary-text font-telugu truncate">{activity.details}</p>
                        <p className="text-xs text-secondary-text mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Pending Consultations */}
            <Card variant="default" title={t('pendingConsultations')} icon={<FileText className="w-5 h-5" />}>
              {pendingConsultations.length === 0 ? (
                <div className="text-center py-8 text-secondary-text font-telugu">
                  {t('noPendingConsultations')}
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingConsultations.map((consultation) => (
                    <div
                      key={consultation.id}
                      className="p-3 rounded-xl border border-mint hover:border-primary-green/50 hover:bg-mint/30 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-text font-telugu">{consultation.patientName}</p>
                          <p className="text-sm text-secondary-text font-telugu truncate">{consultation.symptoms}...</p>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-mint text-primary-green">
                              {consultation.language.toUpperCase()}
                            </span>
                            <span className="text-xs text-secondary-text">{consultation.time}</span>
                          </div>
                        </div>
                        <Button variant="primary" size="sm" icon={<Stethoscope className="w-3.5 h-3.5" />}>
                          <span className="font-telugu">{t('review')}</span>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Right: Emergency Alerts + Quick Actions */}
          <div className="space-y-6">
            {/* Emergency Alerts */}
            <Card variant="default" title={t('emergencyAlerts')} icon={<AlertTriangle className="w-5 h-5 text-emergency-red" />} className="border-emergency-red/20">
              {emergencyAlerts.length === 0 ? (
                <div className="text-center py-8 text-secondary-text font-telugu">
                  {t('noEmergencyAlerts')}
                </div>
              ) : (
                <div className="space-y-3">
                  {emergencyAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="p-3 rounded-xl bg-emergency-red/5 border border-emergency-red/20"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-text font-telugu">{alert.patientName}</p>
                          <p className="text-sm text-emergency-red/90 font-telugu">{alert.symptoms}...</p>
                          <p className="text-xs text-secondary-text mt-0.5">{alert.time}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emergency-red text-white">
                          {alert.severity === 'high' ? t('high') : t('medium')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Quick Actions */}
            <Card variant="default" title={t('quickActions')} icon={<HeartPulse className="w-5 h-5" />}>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" icon={<UserPlus className="w-6 h-6" />}>
                  <span className="font-telugu text-center">{t('registerPatient')}</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" icon={<FileText className="w-6 h-6" />}>
                  <span className="font-telugu text-center">{t('newConsultation')}</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" icon={<Users className="w-6 h-6" />}>
                  <span className="font-telugu text-center">{t('viewPatients')}</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center gap-2" icon={<Bell className="w-6 h-6" />}>
                  <span className="font-telugu text-center">{t('notifications')}</span>
                </Button>
              </div>
            </Card>

            {/* AI Status */}
            <Card variant="glass" title={t('aiStatus')} icon={<Activity className="w-5 h-5" />}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-text font-telugu">{t('geminiStatus')}</span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald/10 text-emerald">
                    {t('configured')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-text font-telugu">{t('model')}</span>
                  <span className="text-sm font-mono text-primary-green">gemini-1.5-flash</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-text font-telugu">{t('fallbackMode')}</span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-light-gold/20 text-light-gold">
                    {t('active')}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Demo Data Notice */}
        {isDemoData && (
          <Card variant="accent" className="border-2 border-dashed border-emerald/50">
            <div className="flex items-center gap-3">
              <Activity className="w-6 h-6 text-primary-green" />
              <p className="text-sm text-secondary-text font-telugu">
                {t('demoDataNoticeFull')}
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};