import { Instagram, Facebook, Music2, MessageCircle, Link2, ExternalLink, TrendingUp, Eye, MousePointerClick } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const platformStats = [
  { name: 'Instagram', clicks: 840, icon: Instagram, color: '#E4405F', bgColor: 'from-pink-50 to-rose-50', borderColor: 'border-pink-200', change: '+18%' },
  { name: 'WhatsApp', clicks: 620, icon: MessageCircle, color: '#25D366', bgColor: 'from-green-50 to-emerald-50', borderColor: 'border-green-200', change: '+24%' },
  { name: 'TikTok', clicks: 456, icon: Music2, color: '#000000', bgColor: 'from-slate-50 to-slate-100', borderColor: 'border-slate-200', change: '+32%' },
  { name: 'Facebook', clicks: 290, icon: Facebook, color: '#1877F2', bgColor: 'from-blue-50 to-indigo-50', borderColor: 'border-blue-200', change: '+8%' },
];

const weeklyData = [
  { day: 'Mon', Instagram: 120, WhatsApp: 90, TikTok: 60, Facebook: 40 },
  { day: 'Tue', Instagram: 140, WhatsApp: 100, TikTok: 70, Facebook: 45 },
  { day: 'Wed', Instagram: 160, WhatsApp: 110, TikTok: 80, Facebook: 50 },
  { day: 'Thu', Instagram: 150, WhatsApp: 95, TikTok: 75, Facebook: 42 },
  { day: 'Fri', Instagram: 180, WhatsApp: 130, TikTok: 95, Facebook: 55 },
  { day: 'Sat', Instagram: 200, WhatsApp: 145, TikTok: 110, Facebook: 60 },
  { day: 'Sun', Instagram: 90, WhatsApp: 70, TikTok: 50, Facebook: 30 },
];

const pieData = [
  { name: 'Instagram', value: 840, color: '#E4405F' },
  { name: 'WhatsApp', value: 620, color: '#25D366' },
  { name: 'TikTok', value: 456, color: '#64748B' },
  { name: 'Facebook', value: 290, color: '#1877F2' },
];

const topPerformingLinks = [
  { name: '@beachclub', platform: 'Instagram', clicks: 340, page: 'Beach Club' },
  { name: 'Booking Chat', platform: 'WhatsApp', clicks: 280, page: 'Pool Bar' },
  { name: '@poolparty', platform: 'TikTok', clicks: 256, page: 'Pool Bar' },
  { name: '@rooftopvibes', platform: 'Instagram', clicks: 220, page: 'Rooftop' },
  { name: 'VIP Inquiries', platform: 'WhatsApp', clicks: 180, page: 'Beach Club' },
];

const stats = [
  { label: 'Total Clicks', value: '2,206', icon: MousePointerClick, color: 'from-orange-500 to-amber-500' },
  { label: 'Unique Visitors', value: '1,523', icon: Eye, color: 'from-violet-500 to-purple-500' },
  { label: 'Click Rate', value: '32.4%', icon: TrendingUp, color: 'from-teal-500 to-cyan-500' },
  { label: 'Active Links', value: '12', icon: Link2, color: 'from-blue-500 to-indigo-500' },
];

export default function SocialLinksPage() {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Instagram': return <Instagram size={16} className="text-pink-500" />;
      case 'WhatsApp': return <MessageCircle size={16} className="text-green-500" />;
      case 'TikTok': return <Music2 size={16} className="text-slate-600" />;
      case 'Facebook': return <Facebook size={16} className="text-blue-500" />;
      default: return <Link2 size={16} />;
    }
  };

  const totalClicks = pieData.reduce((sum, p) => sum + p.value, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Social Links</h1>
          <p className="text-slate-500 mt-1">Track clicks and engagement across social platforms</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={20} className="text-white" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {platformStats.map((platform) => (
            <div key={platform.name} className={`bg-gradient-to-br ${platform.bgColor} rounded-2xl p-5 border ${platform.borderColor}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <platform.icon size={24} style={{ color: platform.color }} />
                  <span className="text-slate-800 font-medium">{platform.name}</span>
                </div>
                <span className="text-emerald-600 text-sm font-medium">{platform.change}</span>
              </div>
              <p className="text-3xl font-bold text-slate-800">{platform.clicks.toLocaleString()}</p>
              <p className="text-slate-500 text-sm">clicks this week</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Clicks by Platform</h3>
            <p className="text-sm text-slate-500 mb-6">Weekly breakdown of social link clicks</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="Instagram" stackId="a" fill="#E4405F" radius={[0, 0, 0, 0]} />
                <Bar dataKey="WhatsApp" stackId="a" fill="#25D366" radius={[0, 0, 0, 0]} />
                <Bar dataKey="TikTok" stackId="a" fill="#64748B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Facebook" stackId="a" fill="#1877F2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Platform Distribution */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Platform Distribution</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-600 text-sm">{item.name}</span>
                  </div>
                  <span className="text-slate-800 text-sm font-medium">{((item.value / totalClicks) * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Links */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-2">Top Performing Links</h3>
          <p className="text-sm text-slate-500 mb-6">Your most clicked social links</p>
          <div className="space-y-3">
            {topPerformingLinks.map((link, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-xl hover:shadow-sm transition-all">
                <div className="flex items-center gap-4">
                  <span className="text-slate-400 font-medium w-6">{index + 1}</span>
                  {getPlatformIcon(link.platform)}
                  <div>
                    <p className="text-slate-800 font-medium">{link.name}</p>
                    <p className="text-slate-400 text-sm">{link.page}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-slate-800 font-semibold">{link.clicks.toLocaleString()} clicks</span>
                  <button className="text-slate-400 hover:text-orange-500 transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
