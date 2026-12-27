import React, { useEffect, useState, useCallback } from 'react';
import {
  ShieldCheck,
  Search,
  LogOut,
  FileText,
  Download,
  Eye,
  Trash2,
  Phone,
  MessageCircle,
  X,
  CheckCircle2,
  Clock,
  Users,
  Award,
  AlertCircle,
  Lock,
} from 'lucide-react';

type ApplicationStatus =
  | 'Pending Review'
  | 'Shortlisted'
  | 'Validated / Interview'
  | 'Hired'
  | 'Rejected';

interface ApplicationRecord {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  experience: string;
  city: string;
  coverNote: string;
  resumeOriginalName: string;
  resumeMime: string;
  resumeSize: number;
  status: ApplicationStatus;
  hrNotes: string;
  createdAt: string;
}

interface ApplicationStats {
  total: number;
  pending: number;
  shortlistedOrValidated: number;
  hired: number;
  rejected: number;
}

const TOKEN_STORAGE_KEY = 'jd_group_admin_jwt';
const STATUS_OPTIONS: ApplicationStatus[] = [
  'Pending Review',
  'Shortlisted',
  'Validated / Interview',
  'Hired',
  'Rejected',
];

const getStatusBadgeClasses = (status: ApplicationStatus) => {
  switch (status) {
    case 'Pending Review':
      return 'bg-[#F7F6F2] text-[#B59449] border-[#D8D2C5]';
    case 'Shortlisted':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Validated / Interview':
      return 'bg-[#0F5132]/10 text-[#0F5132] border-[#0F5132]/30';
    case 'Hired':
      return 'bg-[#0F5132] text-white border-[#0F5132]';
    case 'Rejected':
      return 'bg-red-50 text-red-800 border-red-200';
  }
};

export const AdminPage: React.FC = () => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [stats, setStats] = useState<ApplicationStats>({
    total: 0,
    pending: 0,
    shortlistedOrValidated: 0,
    hired: 0,
    rejected: 0,
  });
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const [companyFilter, setCompanyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Detail & Validation Drawer
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [editStatus, setEditStatus] = useState<ApplicationStatus>('Pending Review');
  const [editNotes, setEditNotes] = useState('');
  const [savingValidation, setSavingValidation] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    if (!token) return;
    setLoadingList(true);
    setListError(null);

    try {
      const params = new URLSearchParams();
      if (companyFilter !== 'All') params.set('company', companyFilter);
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (searchQuery.trim()) params.set('q', searchQuery.trim());

      const res = await fetch(`/api/admin/applications?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken(null);
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load applications');
      setApplications(data.applications || []);
      if (data.stats) setStats(data.stats);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Unable to reach server.');
    } finally {
      setLoadingList(false);
    }
  }, [token, companyFilter, statusFilter, searchQuery]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  useEffect(() => {
    return () => {
      if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
    };
  }, [previewBlobUrl]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid credentials');
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setLoginPassword('');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setSelectedApp(null);
  };

  const openDetailDrawer = (app: ApplicationRecord) => {
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl);
      setPreviewBlobUrl(null);
    }
    setSelectedApp(app);
    setEditStatus(app.status);
    setEditNotes(app.hrNotes || '');
    setSaveNotice(null);
  };

  const handleResumeAccess = async (app: ApplicationRecord, mode: 'preview' | 'download') => {
    if (!token) return;
    try {
      const res = await fetch(
        `/api/admin/applications/${app.id}/resume${mode === 'download' ? '?download=1' : ''}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error('Unable to fetch resume file.');
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);

      if (mode === 'download') {
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = app.resumeOriginalName;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
      } else if (app.resumeOriginalName.toLowerCase().endsWith('.pdf')) {
        if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
        setPreviewBlobUrl(blobUrl);
      } else {
        window.open(blobUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Resume fetch error.');
    }
  };

  const handleSaveValidation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedApp) return;
    setSavingValidation(true);
    setSaveNotice(null);
    try {
      const res = await fetch(`/api/admin/applications/${selectedApp.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: editStatus, hrNotes: editNotes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update application');
      setSelectedApp(data.application);
      if (data.stats) setStats(data.stats);
      setApplications((prev) => prev.map((a) => (a.id === data.application.id ? data.application : a)));
      setSaveNotice('Status & HR validation remarks saved.');
    } catch (err) {
      setSaveNotice(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingValidation(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!token || !window.confirm('Delete this candidate application and resume permanently?')) return;
    try {
      const res = await fetch(`/api/admin/applications/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setApplications((prev) => prev.filter((a) => a.id !== id));
      if (data.stats) setStats(data.stats);
      if (selectedApp?.id === id) setSelectedApp(null);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Unable to delete record.');
    }
  };

  // Unauthenticated Login View
  if (!token) {
    return (
      <div className="editorial-subpage-theme min-h-[82vh] pt-32 pb-20 px-4 flex items-center justify-center bg-[#F7F6F2]">
        <div className="max-w-md w-full rounded-3xl bg-white border border-[#E2DFD7] shadow-xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0F5132] text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#B59449] font-semibold">
                JD Group Owner Portal
              </div>
              <h1 className="font-display text-2xl font-bold text-[#0D241E]">HR &amp; Admin Sign In</h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#3F4643] leading-relaxed">
            Sign in with your administrator credentials configured in <code>.env</code> to review candidate resumes
            and manage recruitment pipelines across JD Ferrocast, Lotus Engineering, and Hitech Engineering.
          </p>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs text-red-900">
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono-tech font-semibold text-[#3F4643] mb-1.5">
                ADMIN EMAIL *
              </label>
              <input
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@jdgroupindia.com"
                className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono-tech font-semibold text-[#3F4643] mb-1.5">
                PASSWORD *
              </label>
              <input
                required
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="btn-emerald w-full py-3 rounded-xl font-bold text-sm cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? 'Authenticating...' : 'Sign In to Admin Portal →'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="editorial-subpage-theme pt-28 lg:pt-36 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2DFD7] pb-6">
          <div>
            <div className="subpage-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech font-semibold uppercase mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B59449]" />
              OWNER RECRUITMENT CONSOLE
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0D241E]">
              Candidate Applications &amp; Validation
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn-emerald-outline inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold self-start cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Overview Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Applications', value: stats.total, icon: Users, accent: 'text-[#0D241E]' },
            { label: 'Pending Review', value: stats.pending, icon: Clock, accent: 'text-[#B59449]' },
            {
              label: 'Shortlisted / Validated',
              value: stats.shortlistedOrValidated,
              icon: CheckCircle2,
              accent: 'text-[#0F5132]',
            },
            { label: 'Hired', value: stats.hired, icon: Award, accent: 'text-[#0F5132]' },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="subpage-card p-5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech uppercase text-[#3F4643] font-semibold">
                    {card.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#B59449]" />
                </div>
                <div className={`font-display text-3xl font-bold mt-2 ${card.accent}`}>{card.value}</div>
              </div>
            );
          })}
        </div>

        {/* Filters & Search Bar */}
        <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] shadow-sm grid md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#3F4643] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search candidate name, role, email, or city..."
              className="subpage-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="subpage-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              <option value="All">All Companies</option>
              <option value="JD Ferrocast">JD Ferrocast</option>
              <option value="Lotus Engineering">Lotus Engineering</option>
              <option value="Hitech Engineering">Hitech Engineering</option>
            </select>
          </div>

          <div className="md:col-span-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="subpage-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {listError && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900">{listError}</div>
        )}

        {/* Applications Table */}
        <div className="bg-white rounded-3xl border border-[#E2DFD7] shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="subpage-table-head border-b border-[#E2DFD7] text-[11px] font-mono-tech uppercase tracking-wider">
                  <th className="py-3.5 px-5">Candidate Name</th>
                  <th className="py-3.5 px-5">Role &amp; Company</th>
                  <th className="py-3.5 px-5">Experience</th>
                  <th className="py-3.5 px-5">City</th>
                  <th className="py-3.5 px-5">Applied Date</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DFD7] text-sm">
                {loadingList ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#3F4643] font-mono-tech text-xs">
                      Loading candidate records...
                    </td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#3F4643]">
                      No candidate applications match your current filter.
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr key={app.id} className="hover:bg-[#F7F6F2]/70 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-display font-bold text-[#0D241E]">{app.fullName}</div>
                        <div className="text-xs text-[#3F4643]">{app.email}</div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="font-semibold text-[#0D241E] text-xs sm:text-sm">{app.role}</div>
                        <div className="text-[11px] font-mono-tech text-[#B59449] font-semibold">{app.company}</div>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#3F4643]">{app.experience || '—'}</td>
                      <td className="py-4 px-5 text-xs text-[#3F4643]">{app.city || '—'}</td>
                      <td className="py-4 px-5 text-xs font-mono-tech text-[#3F4643]">
                        {new Date(app.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full border text-[11px] font-mono-tech font-semibold whitespace-nowrap ${getStatusBadgeClasses(
                            app.status
                          )}`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openDetailDrawer(app)}
                            className="btn-emerald px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => handleResumeAccess(app, 'download')}
                            title="Download Resume"
                            className="btn-emerald-outline p-1.5 rounded-lg cursor-pointer"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Candidate Detail & Validation Modal */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 bg-[#0D241E]/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="max-w-3xl w-full rounded-3xl bg-white border border-[#E2DFD7] shadow-2xl p-6 sm:p-8 my-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2DFD7] pb-4">
              <div>
                <span className="text-[11px] font-mono-tech uppercase text-[#B59449] font-semibold">
                  APPLICATION #{selectedApp.id} • {selectedApp.company}
                </span>
                <h2 className="font-display text-2xl font-bold text-[#0D241E] mt-1">{selectedApp.fullName}</h2>
                <div className="text-sm font-semibold text-[#0F5132]">{selectedApp.role}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-full bg-[#F7F6F2] text-[#0D241E] hover:bg-[#0F5132] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Candidate Info & Quick Contact Actions */}
            <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7] space-y-1.5">
                <div className="text-[10px] font-mono-tech text-[#B59449] font-semibold">CONTACT &amp; LOCATION</div>
                <div className="text-[#0D241E] font-medium">{selectedApp.email}</div>
                <div className="text-[#3F4643]">{selectedApp.phone}</div>
                <div className="text-[#3F4643]">City: {selectedApp.city || 'Not provided'}</div>
                <div className="text-[#3F4643]">Experience: {selectedApp.experience || 'Not provided'}</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7] flex flex-col justify-between gap-3">
                <div>
                  <div className="text-[10px] font-mono-tech text-[#B59449] font-semibold">DIRECT ACTIONS</div>
                  <div className="text-xs text-[#3F4643] mt-1 truncate">
                    Resume: <strong className="text-[#0D241E]">{selectedApp.resumeOriginalName}</strong>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${selectedApp.phone.replace(/\s+/g, '')}`}
                    className="btn-emerald-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${selectedApp.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => handleResumeAccess(selectedApp, 'preview')}
                    className="btn-emerald inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Preview Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResumeAccess(selectedApp, 'download')}
                    className="btn-emerald-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            </div>

            {selectedApp.coverNote && (
              <div className="p-4 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7]">
                <div className="text-[10px] font-mono-tech text-[#B59449] font-semibold mb-1">COVER NOTE</div>
                <p className="text-xs sm:text-sm text-[#3F4643] leading-relaxed">{selectedApp.coverNote}</p>
              </div>
            )}

            {previewBlobUrl && (
              <div className="rounded-2xl border border-[#E2DFD7] overflow-hidden">
                <iframe title="Resume PDF Preview" src={previewBlobUrl} className="w-full h-80 border-0" />
              </div>
            )}

            {/* Status & Internal HR Validation Form */}
            <form onSubmit={handleSaveValidation} className="space-y-4 border-t border-[#E2DFD7] pt-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono-tech font-semibold text-[#3F4643] mb-1.5">
                    VALIDATION STATUS
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as ApplicationStatus)}
                    className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end justify-end">
                  <button
                    type="button"
                    onClick={() => handleDelete(selectedApp.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Application
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech font-semibold text-[#3F4643] mb-1.5">
                  INTERNAL HR REMARKS / INTERVIEW NOTES
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Record interview schedule, technical evaluation score, or plant head remarks..."
                  className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              {saveNotice && (
                <div className="p-3 rounded-xl bg-[#0F5132]/10 border border-[#0F5132]/30 text-xs text-[#0D241E] font-medium">
                  {saveNotice}
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="btn-emerald-outline px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={savingValidation}
                  className="btn-emerald px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {savingValidation ? 'Saving...' : 'Save Validation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
