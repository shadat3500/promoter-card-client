import { Star, MessageSquare, ThumbsUp, ExternalLink, Clock, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyReviews = [
  { day: 'Mon', clicks: 8 },
  { day: 'Tue', clicks: 12 },
  { day: 'Wed', clicks: 15 },
  { day: 'Thu', clicks: 11 },
  { day: 'Fri', clicks: 24 },
  { day: 'Sat', clicks: 32 },
  { day: 'Sun', clicks: 18 },
];

const recentClicks = [
  { 
    id: 1, 
    name: 'Marco R.', 
    venue: 'Beach Club',
    date: '2 hours ago',
    prize: '50% Off Table'
  },
  { 
    id: 2, 
    name: 'Sarah L.', 
    venue: 'Pool Bar',
    date: '5 hours ago',
    prize: 'Free Drink'
  },
  { 
    id: 3, 
    name: 'James K.', 
    venue: 'Rooftop',
    date: 'Yesterday',
    prize: 'VIP Entry'
  },
  { 
    id: 4, 
    name: 'Elena M.', 
    venue: 'Beach Club',
    date: 'Yesterday',
    prize: 'Free Drink'
  },
  { 
    id: 5, 
    name: 'David P.', 
    venue: 'Pool Bar',
    date: '2 days ago',
    prize: '10% Discount'
  },
];

const stats = [
  { label: 'Review Clicks', value: '156', change: '+18 this week', icon: ExternalLink, color: 'from-orange-500 to-amber-500' },
  { label: 'Click Rate', value: '36.4%', change: 'of participants', icon: ThumbsUp, color: 'from-teal-500 to-cyan-500' },
  { label: 'This Week', value: '120', change: '+24% vs last week', icon: MessageSquare, color: 'from-violet-500 to-purple-500' },
  { label: 'Avg Daily Clicks', value: '17', change: 'Last 7 days', icon: Star, color: 'from-amber-500 to-yellow-500' },
];

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Review Engagement</h1>
            <p className="text-slate-500 mt-1">Track customer intent to leave reviews</p>
          </div>
          <a 
            href="https://business.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            <ExternalLink size={18} />
            Google Business
          </a>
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

        {/* Important Note */}
        <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-5 border border-violet-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shadow-lg flex-shrink-0">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 mb-1">About This Data</h3>
              <p className="text-sm text-slate-600">
                This shows users who clicked the "Leave a Review" button after completing the experience. 
                Actual reviews submitted on Google are tracked separately in your Google Business dashboard.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Trend */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Review Clicks This Week</h3>
            <p className="text-sm text-slate-500 mb-6">Daily breakdown of review link clicks</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={weeklyReviews}>
                <defs>
                  <linearGradient id="reviewGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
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
                <Area type="monotone" dataKey="clicks" stroke="#f97316" fill="url(#reviewGradient)" strokeWidth={2} name="Clicks" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-orange-50 rounded-xl">
              <p className="text-sm text-orange-700">
                <span className="font-semibold">Best Day:</span> Saturday with 32 review clicks
              </p>
            </div>
          </div>

          {/* Conversion Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Review Funnel</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl">
                <p className="text-sm text-slate-500 mb-1">Total Participants</p>
                <p className="text-2xl font-bold text-slate-800">428</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-0.5 h-6 bg-slate-200"></div>
              </div>
              <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl">
                <p className="text-sm text-slate-500 mb-1">Clicked Review Link</p>
                <p className="text-2xl font-bold text-slate-800">156</p>
                <p className="text-sm text-orange-600 font-medium mt-1">36.4% click rate</p>
              </div>
            </div>
            <div className="mt-6 p-3 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-500">
                Review clicks indicate strong intent. Industry average click-to-review conversion is ~20-30%.
              </p>
            </div>
          </div>
        </div>

        {/* Recent Review Clicks */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">Recent Review Clicks</h3>
              <p className="text-sm text-slate-500 mt-1">Users who clicked to leave a review</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {recentClicks.map((click) => (
              <div key={click.id} className="p-4 bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white font-semibold shadow-md">
                    {click.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 text-sm">{click.name}</p>
                    <p className="text-xs text-slate-400">{click.venue}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-full">
                    {click.prize}
                  </span>
                  <div className="flex items-center gap-1 text-slate-400 text-xs">
                    <Clock size={12} />
                    {click.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
