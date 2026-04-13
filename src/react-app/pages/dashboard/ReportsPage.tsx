import { useState } from 'react';
import { FileText, Download, Calendar, Users, Smartphone, Gift, ChevronDown, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const monthlyData = [
  { month: 'Jul', interactions: 620, participants: 98, reviews: 45 },
  { month: 'Aug', interactions: 780, participants: 124, reviews: 58 },
  { month: 'Sep', interactions: 690, participants: 110, reviews: 52 },
  { month: 'Oct', interactions: 850, participants: 138, reviews: 68 },
  { month: 'Nov', interactions: 920, participants: 152, reviews: 74 },
  { month: 'Dec', interactions: 1040, participants: 166, reviews: 82 },
];

const reportTemplates = [
  { 
    id: 'monthly', 
    name: 'Monthly Performance Report', 
    description: 'Complete overview of all metrics for the month',
    icon: Calendar,
    color: 'from-orange-500 to-amber-500'
  },
  { 
    id: 'audience', 
    name: 'Audience Data Export', 
    description: 'All captured participant information',
    icon: Users,
    color: 'from-teal-500 to-cyan-500'
  },
  { 
    id: 'engagement', 
    name: 'Engagement Report', 
    description: 'Interaction rates and conversion data',
    icon: Smartphone,
    color: 'from-violet-500 to-purple-500'
  },
  { 
    id: 'gamification', 
    name: 'Game Performance Report', 
    description: 'Prize wins and redemptions breakdown',
    icon: Gift,
    color: 'from-amber-500 to-yellow-500'
  },
];

const recentReports = [
  { name: 'December 2024 Report', date: 'Jan 1, 2025', format: 'PDF', size: '1.4 MB' },
  { name: 'Q4 2024 Summary', date: 'Jan 1, 2025', format: 'PDF', size: '2.8 MB' },
  { name: 'Audience Export - December', date: 'Dec 31, 2024', format: 'CSV', size: '856 KB' },
  { name: 'November 2024 Report', date: 'Dec 1, 2024', format: 'PDF', size: '1.2 MB' },
];

const summaryStats = [
  { label: 'Total Interactions', value: '4,900', change: '+24%' },
  { label: 'Total Participants', value: '788', change: '+18%' },
  { label: 'Review Clicks', value: '379', change: '+32%' },
  { label: 'Conversion Rate', value: '16.1%', change: '+2.1%' },
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('6months');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Reports & Exports</h1>
            <p className="text-slate-500 mt-1">Generate and download performance reports</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm"
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            </div>
            <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all font-medium">
              <Download size={18} />
              Export All
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <p className="text-slate-500 text-sm mb-2">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Overview Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">6-Month Trend Overview</h3>
              <p className="text-sm text-slate-500 mt-1">Track your growth over time</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-slate-500 text-sm">Interactions</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-500" />
                <span className="text-slate-500 text-sm">Participants</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="interactionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="participantGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area type="monotone" dataKey="interactions" stroke="#f97316" fill="url(#interactionGradient)" strokeWidth={2} name="Interactions" />
              <Area type="monotone" dataKey="participants" stroke="#14b8a6" fill="url(#participantGradient)" strokeWidth={2} name="Participants" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Report Templates */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Generate Report</h3>
            <div className="space-y-3">
              {reportTemplates.map((template) => (
                <div key={template.id} className="flex items-center justify-between p-4 bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-xl hover:shadow-sm transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center shadow-lg`}>
                      <template.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-slate-800 font-medium">{template.name}</p>
                      <p className="text-slate-400 text-sm">{template.description}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-orange-600 hover:text-orange-500 text-sm font-medium px-3 py-1.5 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                    <Download size={16} />
                    Generate
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Reports */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Recent Reports</h3>
            <div className="space-y-3">
              {recentReports.map((report, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                      <FileText size={20} className="text-slate-500" />
                    </div>
                    <div>
                      <p className="text-slate-800 font-medium text-sm">{report.name}</p>
                      <p className="text-slate-400 text-xs">{report.date} • {report.format} • {report.size}</p>
                    </div>
                  </div>
                  <button className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors">
                    <Download size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Export */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-4">Quick Data Export</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-xl">
              <h4 className="text-slate-800 font-medium mb-2">Audience Data</h4>
              <p className="text-slate-500 text-sm mb-4">Export all participants with contact details</p>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-sm">CSV</button>
                <button className="flex-1 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-sm">Excel</button>
              </div>
            </div>
            <div className="p-5 bg-gradient-to-br from-slate-50 to-orange-50/30 rounded-xl">
              <h4 className="text-slate-800 font-medium mb-2">Interaction Data</h4>
              <p className="text-slate-500 text-sm mb-4">Export all interactions with timestamps</p>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-sm">CSV</button>
                <button className="flex-1 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-sm">JSON</button>
              </div>
            </div>
            <div className="p-5 bg-gradient-to-br from-slate-50 to-violet-50/30 rounded-xl">
              <h4 className="text-slate-800 font-medium mb-2">Game Data</h4>
              <p className="text-slate-500 text-sm mb-4">Export prize wins and redemptions</p>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-sm">CSV</button>
                <button className="flex-1 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-sm">PDF</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
