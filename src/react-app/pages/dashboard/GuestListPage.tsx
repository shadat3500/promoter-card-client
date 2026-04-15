import { useState, useEffect, useCallback } from 'react';
import { Users, UserPlus, Download, Search, Filter, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { useAuth } from '@/react-app/hooks/useAuth';
import {
  getVenueSubmissions,
  getVenueFormFields,
  updateSubmissionStatus,
  type Submission,
  type FormFieldConfig,
} from '@/react-app/lib/promoterCardLocal';

function exportCSV(submissions: Submission[], fields: FormFieldConfig[]) {
  const activeFields = fields.filter(f => f.is_active);

  const headers = [
    'Date',
    'Promoter',
    'Prize Won',
    'Status',
    ...activeFields.map(f => f.label),
  ];

  const rows = submissions.map(s => [
    new Date(s.submitted_at).toLocaleString(),
    s.promoter_name || '',
    s.prize_name || '',
    s.status,
    ...activeFields.map(f => s.field_values?.[f.field_key] || ''),
  ]);

  const escape = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
  const csvContent = [headers, ...rows].map(row => row.map(escape).join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `leads_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function GuestListPage() {
  const { venue } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [formFields, setFormFields] = useState<FormFieldConfig[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'claimed'>('all');

  const refresh = useCallback(() => {
    if (!venue) return;
    setSubmissions(getVenueSubmissions(venue.id));
    setFormFields(getVenueFormFields(venue.id));
  }, [venue]);

  useEffect(() => { refresh(); }, [refresh]);

  const handleToggleStatus = (id: number, current: 'pending' | 'claimed') => {
    const next = current === 'pending' ? 'claimed' : 'pending';
    updateSubmissionStatus(id, next);
    refresh();
  };

  const activeFields = formFields.filter(f => f.is_active);

  const filtered = submissions.filter(s => {
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    const searchLower = searchQuery.toLowerCase();
    const nameVal = s.field_values?.['name'] || '';
    const emailVal = s.field_values?.['email'] || '';
    const matchSearch = !searchQuery ||
      nameVal.toLowerCase().includes(searchLower) ||
      emailVal.toLowerCase().includes(searchLower) ||
      s.promoter_name.toLowerCase().includes(searchLower);
    return matchStatus && matchSearch;
  });

  const totalLeads = submissions.length;
  const claimed = submissions.filter(s => s.status === 'claimed').length;
  const pending = submissions.filter(s => s.status === 'pending').length;
  const uniqueEmails = new Set(submissions.map(s => s.field_values?.['email']).filter(Boolean)).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Captured Leads</h1>
            <p className="text-slate-500 mt-1">All form submissions from your landing page</p>
          </div>
          <button
            onClick={() => exportCSV(submissions, formFields)}
            disabled={submissions.length === 0}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all font-medium disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Leads', value: totalLeads, icon: Users, color: 'from-orange-500 to-amber-500' },
            { label: 'Unique Emails', value: uniqueEmails, icon: UserPlus, color: 'from-teal-500 to-cyan-500' },
            { label: 'Claimed', value: claimed, icon: CheckCircle, color: 'from-emerald-500 to-green-500' },
            { label: 'Pending', value: pending, icon: Clock, color: 'from-violet-500 to-purple-500' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={20} className="text-white" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search by name, email or promoter…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as 'all' | 'pending' | 'claimed')}
                className="bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-8 py-2.5 text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="claimed">Claimed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty state */}
        {submissions.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-700 mb-2">No leads yet</h3>
            <p className="text-slate-400 text-sm">Leads will appear here once customers tap your NFC card and complete the form.</p>
          </div>
        )}

        {/* Table */}
        {submissions.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Date</th>
                    {activeFields.slice(0, 2).map(f => (
                      <th key={f.id} className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">{f.label}</th>
                    ))}
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Promoter</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Prize Won</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Status</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(sub => (
                    <tr key={sub.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4 text-sm text-slate-500 whitespace-nowrap">
                        {new Date(sub.submitted_at).toLocaleDateString()}<br />
                        <span className="text-xs text-slate-400">{new Date(sub.submitted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </td>
                      {activeFields.slice(0, 2).map(f => (
                        <td key={f.id} className="px-5 py-4 text-sm text-slate-700">
                          {sub.field_values?.[f.field_key] || <span className="text-slate-300">—</span>}
                        </td>
                      ))}
                      <td className="px-5 py-4 text-sm text-slate-700">{sub.promoter_name || <span className="text-slate-300">—</span>}</td>
                      <td className="px-5 py-4">
                        {sub.prize_name ? (
                          <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">{sub.prize_name}</span>
                        ) : <span className="text-slate-300 text-sm">—</span>}
                      </td>
                      <td className="px-5 py-4">
                        {sub.status === 'claimed' ? (
                          <span className="flex items-center gap-1 text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full text-xs font-medium w-fit">
                            <CheckCircle size={12} /> Claimed
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-amber-600 bg-amber-100 px-2 py-1 rounded-full text-xs font-medium w-fit">
                            <Clock size={12} /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => handleToggleStatus(sub.id, sub.status)}
                          className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                            sub.status === 'pending'
                              ? 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          {sub.status === 'pending' ? 'Mark Claimed' : 'Reset to Pending'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 bg-slate-50/30">
              <p className="text-slate-500 text-sm">
                Showing {filtered.length} of {totalLeads} lead{totalLeads !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
