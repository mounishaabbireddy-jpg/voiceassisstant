import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  Stethoscope,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Settings,
  Search,
  Trash2,
  Plus,
  FileBarChart,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { formatDate, generateId } from '@/utils/helpers';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConversationStatus, DoctorStaffMember } from '@/types';

type AdminTab = 'overview' | 'patients' | 'staff' | 'consultations' | 'settings';

export const HospitalAdminPage: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const {
    conversations,
    patientsDirectory,
    deletePatientFromDirectory,
    staff,
    updateStaff,
    hospitalSettings,
    updateHospitalSettings,
    geminiStatus,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ConversationStatus | 'ALL'>('ALL');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<'Doctor' | 'Staff'>('Doctor');
  const [newStaffDept, setNewStaffDept] = useState('General Medicine');
  const [settingsSaved, setSettingsSaved] = useState(false);

  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayConsultations = conversations.filter((c) =>
      c.createdAt.startsWith(todayStr)
    ).length;
    const pendingReviews = conversations.filter(
      (c) =>
        c.status === 'Awaiting Doctor Review' ||
        c.status === 'Awaiting Translation Approval'
    ).length;
    const completed = conversations.filter((c) => c.status === 'Completed').length;
    const emergencies = conversations.filter((c) => c.emergencyDetected).length;

    return {
      totalPatients: Math.max(patientsDirectory.length, conversations.length > 0 ? 1 : 0),
      todayConsultations,
      pendingReviews,
      completed,
      emergencies,
    };
  }, [conversations, patientsDirectory]);

  const filteredPatients = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return patientsDirectory;
    return patientsDirectory.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.patientId.toLowerCase().includes(q) ||
        p.phone.toLowerCase().includes(q)
    );
  }, [patientsDirectory, searchQuery]);

  const filteredConsultations = useMemo(() => {
    return conversations.filter((c) => {
      const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        c.patientStatement.toLowerCase().includes(q) ||
        (c.patientName || '').toLowerCase().includes(q) ||
        (c.patientId || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [conversations, statusFilter, searchQuery]);

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim()) return;
    const member: DoctorStaffMember = {
      id: generateId(),
      name: newStaffName.trim(),
      role: newStaffRole,
      department: newStaffDept.trim() || 'General',
      languages: 'Telugu, English',
      status: 'Active',
    };
    updateStaff([member, ...staff]);
    setNewStaffName('');
  };

  const toggleStaffStatus = (id: string) => {
    updateStaff(
      staff.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'Active' ? 'On Leave' : 'Active' }
          : m
      )
    );
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Admin Header */}
      <header className="gradient-green-dark rounded-3xl p-6 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/15 border border-soft-mint/40 flex items-center justify-center shrink-0">
            <Building2 className="w-6 h-6 text-soft-mint" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">Hospital Administration</h1>
            <p className="text-soft-mint text-sm">
              {hospitalSettings.hospitalName} • {hospitalSettings.branchCode}
            </p>
          </div>
        </div>
        <div className="text-xs bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
          {geminiStatus.configured ? 'Gemini AI Connected' : 'Gemini Key Not Configured'}
        </div>
      </header>

      {/* Demo Auth & Storage Notice */}
      <div className="bg-soft-rose border border-vibrant-red/30 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-main-text">
        <ShieldAlert className="w-5 h-5 text-vibrant-red shrink-0 mt-0.5" />
        <p>
          <strong>Prototype Notice:</strong> Role selection and local data use browser{' '}
          <code>localStorage</code> (not encrypted clinical storage). Real hospital deployment requires
          backend database storage, RBAC authentication, encryption, and audit logging.
        </p>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'overview', label: 'Overview', icon: FileBarChart },
            { id: 'consultations', label: 'Consultations', icon: Clock },
            { id: 'patients', label: 'Patients', icon: Users },
            { id: 'staff', label: 'Doctors & Staff', icon: Stethoscope },
            { id: 'settings', label: 'Settings', icon: Settings },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition min-h-[44px] ${
                active
                  ? 'bg-deep-green text-white shadow-sm'
                  : 'bg-white text-secondary-text border border-soft-mint hover:bg-soft-mint/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB: OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
            <Card variant="default" className="p-4">
              <p className="text-xs font-bold text-secondary-text uppercase">Total Patients</p>
              <p className="text-3xl font-extrabold text-deep-green mt-1">
                {stats.totalPatients}
              </p>
            </Card>
            <Card variant="default" className="p-4">
              <p className="text-xs font-bold text-secondary-text uppercase">Today's Visits</p>
              <p className="text-3xl font-extrabold text-deep-green mt-1">
                {stats.todayConsultations}
              </p>
            </Card>
            <Card variant="default" className="p-4">
              <p className="text-xs font-bold text-secondary-text uppercase">Pending Reviews</p>
              <p className="text-3xl font-extrabold text-emerald mt-1">
                {stats.pendingReviews}
              </p>
            </Card>
            <Card variant="default" className="p-4">
              <p className="text-xs font-bold text-secondary-text uppercase">Completed</p>
              <p className="text-3xl font-extrabold text-forest-green mt-1">
                {stats.completed}
              </p>
            </Card>
            <Card variant="rose" className="p-4 col-span-2 lg:col-span-1">
              <p className="text-xs font-bold text-vibrant-red uppercase">Emergency Alerts</p>
              <p className="text-3xl font-extrabold text-vibrant-red mt-1">
                {stats.emergencies}
              </p>
            </Card>
          </div>

          <Card variant="default" title="Recent Emergency & Priority Consultations">
            {conversations.length === 0 ? (
              <p className="text-sm text-secondary-text py-3">
                No consultations recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-soft-mint text-xs uppercase text-secondary-text">
                      <th className="py-2 pr-3">Patient</th>
                      <th className="py-2 pr-3">Concern</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {conversations.slice(0, 6).map((c) => (
                      <tr key={c.id} className="border-b border-soft-mint/60">
                        <td className="py-2.5 pr-3 font-semibold">
                          {c.patientName || 'Patient'} ({c.patientId || 'AM-PT-1001'})
                        </td>
                        <td className="py-2.5 pr-3 font-telugu max-w-xs truncate">
                          {c.patientStatement}
                        </td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              c.emergencyDetected
                                ? 'bg-soft-rose text-vibrant-red'
                                : c.status === 'Completed'
                                  ? 'bg-soft-mint text-deep-green'
                                  : 'bg-mint-canvas text-forest-green border border-soft-mint'
                            }`}
                          >
                            {c.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-xs text-secondary-text">
                          {formatDate(c.createdAt, language)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* TAB: CONSULTATIONS */}
      {tab === 'consultations' && (
        <Card variant="default" title="Consultation Management">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-secondary-text absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by patient name, ID, or symptom..."
                className="input-field pl-10 text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ConversationStatus | 'ALL')}
              className="input-field sm:w-56 text-sm"
            >
              <option value="ALL">All Statuses</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Awaiting Patient Approval">Awaiting Patient Approval</option>
              <option value="Awaiting Doctor Review">Awaiting Doctor Review</option>
              <option value="Awaiting Translation Approval">Awaiting Translation Approval</option>
              <option value="Completed">Completed</option>
              <option value="Emergency">Emergency</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredConsultations.length === 0 ? (
              <p className="text-sm text-secondary-text py-4">No matching consultations.</p>
            ) : (
              filteredConsultations.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-xl border border-soft-mint bg-mint-canvas/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-main-text">
                        {c.patientName || 'Patient'} ({c.patientId || 'AM-PT-1001'})
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-soft-mint text-deep-green">
                        {c.status}
                      </span>
                      {c.isDemoData && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-soft-rose text-vibrant-red">
                          DEMO DATA
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-telugu text-secondary-text">
                      {c.patientStatement}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {!c.emergencyDetected && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate(`/summary/${c.id}`)}
                      >
                        View
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={() => navigate('/doctor')}>
                      Doctor Queue
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}

      {/* TAB: PATIENTS */}
      {tab === 'patients' && (
        <Card variant="default" title="Registered Patients">
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-secondary-text absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patients by name, ID, or phone..."
              className="input-field pl-10 text-sm"
            />
          </div>

          {filteredPatients.length === 0 ? (
            <p className="text-sm text-secondary-text py-4">
              No registered patients yet. Save a profile in My Information.
            </p>
          ) : (
            <div className="space-y-2.5">
              {filteredPatients.map((p) => (
                <div
                  key={p.patientId}
                  className="p-4 rounded-xl border border-soft-mint flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-main-text">
                      {p.name || 'Unnamed Patient'}{' '}
                      <span className="text-xs font-semibold text-deep-green ml-1">
                        ({p.patientId})
                      </span>
                    </p>
                    <p className="text-xs text-secondary-text mt-0.5">
                      Age: {p.age || 'N/A'} • Gender: {p.gender || 'N/A'} • Allergies:{' '}
                      {p.allergies || 'None'}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete patient record"
                    onClick={() => deletePatientFromDirectory(p.patientId)}
                    className="p-2 rounded-xl bg-soft-rose text-vibrant-red hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* TAB: DOCTORS & STAFF */}
      {tab === 'staff' && (
        <Card variant="default" title="Doctor & Staff Management (Demo Directory)">
          <form onSubmit={handleAddStaff} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 mb-5">
            <input
              type="text"
              value={newStaffName}
              onChange={(e) => setNewStaffName(e.target.value)}
              placeholder="Doctor / Staff Name"
              className="input-field text-sm"
            />
            <select
              value={newStaffRole}
              onChange={(e) => setNewStaffRole(e.target.value as 'Doctor' | 'Staff')}
              className="input-field text-sm"
            >
              <option value="Doctor">Doctor</option>
              <option value="Staff">Staff</option>
            </select>
            <input
              type="text"
              value={newStaffDept}
              onChange={(e) => setNewStaffDept(e.target.value)}
              placeholder="Department"
              className="input-field text-sm"
            />
            <Button type="submit" variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
              Add Member
            </Button>
          </form>

          <div className="space-y-2.5">
            {staff.map((m) => (
              <div
                key={m.id}
                className="p-4 rounded-xl border border-soft-mint flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-main-text">
                    {m.name}{' '}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-soft-mint text-deep-green ml-1">
                      {m.role}
                    </span>
                  </p>
                  <p className="text-xs text-secondary-text mt-0.5">
                    {m.department} • Languages: {m.languages}
                  </p>
                </div>
                <Button
                  variant={m.status === 'Active' ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => toggleStaffStatus(m.id)}
                >
                  {m.status}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB: SETTINGS */}
      {tab === 'settings' && (
        <Card variant="default" title="Hospital Settings">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-1">Hospital Name</label>
              <input
                type="text"
                value={hospitalSettings.hospitalName}
                onChange={(e) =>
                  updateHospitalSettings({ ...hospitalSettings, hospitalName: e.target.value })
                }
                className="input-field"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-1">Branch Code</label>
                <input
                  type="text"
                  value={hospitalSettings.branchCode}
                  onChange={(e) =>
                    updateHospitalSettings({ ...hospitalSettings, branchCode: e.target.value })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Emergency Helpline</label>
                <input
                  type="text"
                  value={hospitalSettings.emergencyHelpline}
                  onChange={(e) =>
                    updateHospitalSettings({
                      ...hospitalSettings,
                      emergencyHelpline: e.target.value,
                    })
                  }
                  className="input-field"
                />
              </div>
            </div>
            <Button
              variant="primary"
              icon={<CheckCircle2 className="w-4 h-4" />}
              onClick={() => {
                setSettingsSaved(true);
                setTimeout(() => setSettingsSaved(false), 2500);
              }}
            >
              {settingsSaved ? 'Settings Saved!' : 'Save Hospital Settings'}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
