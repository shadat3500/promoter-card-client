import { useState } from 'react';
import { Users, UserPlus, Mail, Phone, Download, Search, Filter, MoreVertical, CheckCircle, Clock, XCircle, TrendingUp } from 'lucide-react';

const mockLeads = [
  { id: 1, name: 'Emma Johnson', email: 'emma.j@email.com', phone: '+62 812 345 6789', source: 'Beach Club', event: 'Sunset Sessions', date: '2024-01-15', status: 'confirmed', prize: 'Free Drink' },
  { id: 2, name: 'Lucas García', email: 'lucas.g@email.com', phone: '+62 823 456 7890', source: 'Pool Bar', event: 'Pool Party', date: '2024-01-15', status: 'pending', prize: '50% Off Table' },
  { id: 3, name: 'Sofia Martinez', email: 'sofia.m@email.com', phone: '+62 834 567 8901', source: 'Rooftop', event: 'Friday Night', date: '2024-01-14', status: 'confirmed', prize: 'VIP Entry' },
  { id: 4, name: 'Oliver Brown', email: 'oliver.b@email.com', phone: '+44 7911 123456', source: 'Beach Club', event: 'Sunset Sessions', date: '2024-01-14', status: 'confirmed', prize: 'Free Drink' },
  { id: 5, name: 'Isabella Wilson', email: 'bella.w@email.com', phone: '+1 555 234 5678', source: 'Pool Bar', event: 'Pool Party', date: '2024-01-13', status: 'confirmed', prize: '10% Discount' },
  { id: 6, name: 'Noah Davis', email: 'noah.d@email.com', phone: '+62 845 678 9012', source: 'Rooftop', event: 'Saturday Vibes', date: '2024-01-13', status: 'confirmed', prize: 'Free Drink' },
];

const stats = [
  { label: 'Total Participants', value: '428', change: '+47 this week', icon: Users, color: 'from-orange-500 to-amber-500' },
  { label: 'New Today', value: '23', change: '+12% vs yesterday', icon: UserPlus, color: 'from-teal-500 to-cyan-500' },
  { label: 'Email Captured', value: '412', change: '96% capture rate', icon: Mail, color: 'from-violet-500 to-purple-500' },
  { label: 'Phone Captured', value: '298', change: '70% capture rate', icon: Phone, color: 'from-blue-500 to-indigo-500' },
];

export default function GuestListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <span className="flex items-center gap-1 text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full text-xs font-medium"><CheckCircle size={12} /> Confirmed</span>;
      case 'pending':
        return <span className="flex items-center gap-1 text-amber-600 bg-amber-100 px-2 py-1 rounded-full text-xs font-medium"><Clock size={12} /> Pending</span>;
      case 'no-show':
        return <span className="flex items-center gap-1 text-red-600 bg-red-100 px-2 py-1 rounded-full text-xs font-medium"><XCircle size={12} /> No Show</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Captured Audience Data</h1>
            <p className="text-slate-500 mt-1">Manage participants and form submissions</p>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all font-medium">
            <Download size={18} />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={20} className="text-white" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-xs text-emerald-600 mt-1">{stat.change}</p>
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
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-8 py-2.5 text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="all">All Status</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Participant</th>
                  <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Contact</th>
                  <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Source</th>
                  <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Prize Won</th>
                  <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Status</th>
                  <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white font-semibold shadow-md">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{lead.name}</p>
                          <p className="text-slate-400 text-sm">{lead.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-700 text-sm">{lead.email}</p>
                      <p className="text-slate-400 text-sm">{lead.phone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-700">{lead.source}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                        {lead.prize}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {getStatusBadge(lead.status)}
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 bg-slate-50/30">
            <p className="text-slate-500 text-sm">Showing {filteredLeads.length} of 428 participants</p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 transition-colors">Previous</button>
              <button className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg text-sm shadow-md">1</button>
              <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 transition-colors">2</button>
              <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 transition-colors">3</button>
              <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 transition-colors">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
