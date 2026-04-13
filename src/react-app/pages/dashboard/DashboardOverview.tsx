import { useState } from "react";
import {
  Smartphone,
  Users,
  Gamepad2,
  Trophy,
  Star,
  TrendingUp,
  TrendingDown,
  Clock,
  Calendar,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
} from "recharts";

// Real trackable metrics only
const kpiData = [
  { label: "Total Interactions", value: "2,847", change: "+12%", trend: "up", icon: Smartphone, color: "from-orange-500 to-amber-500" },
  { label: "Total Participants", value: "1,892", change: "+18%", trend: "up", icon: Users, color: "from-teal-500 to-cyan-500" },
  { label: "Total Game Plays", value: "1,264", change: "+24%", trend: "up", icon: Gamepad2, color: "from-blue-500 to-indigo-500" },
  { label: "Sign Ups", value: "428", change: "+18%", trend: "up", icon: Users, color: "from-amber-500 to-yellow-500" },
  { label: "Google Reviews", value: "156", change: "+32%", trend: "up", icon: Star, color: "from-violet-500 to-purple-500" },
];

// Activity by hour
const hourlyData = [
  { hour: "6AM", interactions: 12 },
  { hour: "8AM", interactions: 45 },
  { hour: "10AM", interactions: 89 },
  { hour: "12PM", interactions: 156 },
  { hour: "2PM", interactions: 234 },
  { hour: "4PM", interactions: 312 },
  { hour: "6PM", interactions: 287 },
  { hour: "8PM", interactions: 198 },
  { hour: "10PM", interactions: 134 },
  { hour: "12AM", interactions: 67 },
];

// Activity by day
const dailyData = [
  { day: "Mon", interactions: 312, participants: 48 },
  { day: "Tue", interactions: 287, participants: 42 },
  { day: "Wed", interactions: 356, participants: 56 },
  { day: "Thu", interactions: 423, participants: 67 },
  { day: "Fri", interactions: 534, participants: 89 },
  { day: "Sat", interactions: 612, participants: 94 },
  { day: "Sun", interactions: 323, participants: 52 },
];

// Recent participant entries
const recentParticipants = [
  { name: "James Wilson", email: "james.w@gmail.com", time: "3 min ago" },
  { name: "Sarah Mitchell", email: "sarah.m@outlook.com", time: "8 min ago" },
  { name: "Mike Peters", email: "mike.peters@yahoo.com", time: "15 min ago" },
  { name: "Emma Kelly", email: "emmak92@gmail.com", time: "22 min ago" },
  { name: "Alex Thompson", email: "alex.t@icloud.com", time: "28 min ago" },
];

// Promoter leaderboard data
const promoterLeaderboard = [
  { rank: 1, name: "Andy", interactions: 892, signUps: 156, reviews: 58, color: "from-amber-400 to-yellow-500" },
  { rank: 2, name: "Lucy", interactions: 734, signUps: 112, reviews: 42, color: "from-slate-300 to-slate-400" },
  { rank: 3, name: "Marcus", interactions: 687, signUps: 94, reviews: 34, color: "from-amber-600 to-orange-700" },
  { rank: 4, name: "Sophie", interactions: 534, signUps: 66, reviews: 22, color: "from-teal-400 to-cyan-500" },
];

// Game performance data
const prizeDistribution = [
  { prize: "Free Drink", count: 312, percentage: 35 },
  { prize: "50% Off Table", count: 178, percentage: 20 },
  { prize: "VIP Entry", count: 156, percentage: 17.5 },
  { prize: "10% Discount", count: 134, percentage: 15 },
  { prize: "Play Again", count: 112, percentage: 12.5 },
];

export default function DashboardOverview() {
  const [dateRange, setDateRange] = useState("7days");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">
              Performance Overview
            </h1>
            <p className="text-slate-500 mt-1">Track your real engagement data</p>
          </div>

          {/* Date range filter */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-1 shadow-sm border border-slate-200">
            {[
              { value: "today", label: "Today" },
              { value: "7days", label: "7 Days" },
              { value: "30days", label: "30 Days" },
              { value: "custom", label: "Custom" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setDateRange(option.value)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  dateRange === option.value
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {kpiData.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center shadow-lg`}>
                  <kpi.icon className="w-5 h-5 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  kpi.trend === "up" ? "text-emerald-600" : "text-red-500"
                }`}>
                  {kpi.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {kpi.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">{kpi.value}</p>
              <p className="text-sm text-slate-500">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Promoter Leaderboard */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h3 className="font-semibold text-slate-800">Promoter Leaderboard</h3>
              </div>
              <p className="text-sm text-slate-500">Performance breakdown by promoter</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {promoterLeaderboard.map((promoter) => (
              <div
                key={promoter.name}
                className={`relative p-5 rounded-2xl border-2 transition-all hover:shadow-lg ${
                  promoter.rank === 1 
                    ? "bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-300" 
                    : "bg-slate-50 border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Rank Badge */}
                <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br ${promoter.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-white text-sm font-bold">#{promoter.rank}</span>
                </div>
                
                {/* Crown for #1 */}
                {promoter.rank === 1 && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                    <span className="text-2xl">👑</span>
                  </div>
                )}
                
                {/* Name */}
                <div className="flex items-center gap-3 mb-4 mt-2">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${promoter.color} flex items-center justify-center shadow-md`}>
                    <span className="text-white text-lg font-bold">{promoter.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-lg">{promoter.name}</p>
                    <p className="text-xs text-slate-500">{promoter.rank === 1 ? "Top Performer" : `Rank #${promoter.rank}`}</p>
                  </div>
                </div>
                
                {/* Stats */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-white/80 rounded-lg">
                    <span className="text-xs text-slate-500">Interactions</span>
                    <span className="font-semibold text-slate-800">{promoter.interactions.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/80 rounded-lg">
                    <span className="text-xs text-slate-500">Sign Ups</span>
                    <span className="font-semibold text-teal-600">{promoter.signUps}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/80 rounded-lg">
                    <span className="text-xs text-slate-500">Reviews</span>
                    <span className="font-semibold text-violet-600">{promoter.reviews}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity by Hour */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-teal-500" />
              <h3 className="font-semibold text-slate-800">Most Active Promotion Times</h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">Interactions by hour of day</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    labelStyle={{ color: "#334155", fontWeight: 600 }}
                  />
                  <Bar dataKey="interactions" radius={[6, 6, 0, 0]} name="Interactions">
                    {hourlyData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.interactions > 250 ? "#f97316" : "#14b8a6"} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-3 bg-teal-50 rounded-xl">
              <p className="text-sm text-teal-700">
                <span className="font-semibold">Peak Time:</span> 4PM - 6PM with 312 interactions
              </p>
            </div>
          </div>

          {/* Activity by Day */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold text-slate-800">Weekly Activity Pattern</h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">Interactions and participants by day</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailyData}>
                  <defs>
                    <linearGradient id="interactionGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="participantGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="interactions"
                    stroke="#f97316"
                    strokeWidth={2}
                    fill="url(#interactionGradient)"
                    name="Interactions"
                  />
                  <Area
                    type="monotone"
                    dataKey="participants"
                    stroke="#14b8a6"
                    strokeWidth={2}
                    fill="url(#participantGradient)"
                    name="Participants"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-3 bg-orange-50 rounded-xl">
              <p className="text-sm text-orange-700">
                <span className="font-semibold">Best Day:</span> Saturday with 612 interactions
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Game Performance */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold text-slate-800">Game Performance</h3>
            </div>
            <p className="text-sm text-slate-500 mb-4">Prize distribution breakdown</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <p className="text-2xl font-bold text-slate-800">428</p>
                <p className="text-xs text-slate-500">Sign Ups</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl">
                <p className="text-2xl font-bold text-slate-800">156</p>
                <p className="text-xs text-slate-500">Google Reviews</p>
              </div>
            </div>

            <div className="space-y-3">
              {prizeDistribution.map((item) => (
                <div key={item.prize}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-slate-600">{item.prize}</span>
                    <span className="font-medium text-slate-800">{item.count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-amber-50 rounded-xl">
              <p className="text-sm text-amber-700">
                <span className="font-semibold">Most Won:</span> Free Drink (312 times)
              </p>
            </div>
          </div>

          {/* Recent Participants */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-5 h-5 text-teal-500" />
                  <h3 className="font-semibold text-slate-800">Captured Audience Data</h3>
                </div>
                <p className="text-sm text-slate-500">Recent form submissions</p>
              </div>
              <button className="text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors">
                Export CSV
              </button>
            </div>
            
            <div className="p-3 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl mb-4">
              <p className="text-2xl font-bold text-slate-800">428</p>
              <p className="text-xs text-slate-500">Total Participants</p>
            </div>

            <div className="space-y-3">
              {recentParticipants.map((participant, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white text-sm font-medium">
                      {participant.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">{participant.name}</p>
                      <p className="text-xs text-slate-500">{participant.email}</p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">
                    {participant.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Review Engagement & Insights */}
          <div className="space-y-6">
            {/* Review Engagement */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-violet-500" />
                <h3 className="font-semibold text-slate-800">Review Engagement</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">Customer intent to leave a review</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl">
                  <p className="text-2xl font-bold text-slate-800">156</p>
                  <p className="text-xs text-slate-500">Review Clicks</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl">
                  <p className="text-2xl font-bold text-slate-800">36.4%</p>
                  <p className="text-xs text-slate-500">Click Rate</p>
                </div>
              </div>
              
              <p className="text-xs text-slate-400 mt-3">
                Based on participants who clicked the review link
              </p>
            </div>

            {/* Key Insights */}
            <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-6 shadow-lg">
              <h3 className="font-semibold text-white mb-4">Key Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-white/20 backdrop-blur rounded-xl">
                  <p className="text-sm text-white">Peak engagement between <span className="font-semibold">4PM - 6PM</span></p>
                </div>
                <div className="p-3 bg-white/20 backdrop-blur rounded-xl">
                  <p className="text-sm text-white">Best performing day: <span className="font-semibold">Saturday</span></p>
                </div>
                <div className="p-3 bg-white/20 backdrop-blur rounded-xl">
                  <p className="text-sm text-white">Most popular prize: <span className="font-semibold">Free Drink</span></p>
                </div>
                <div className="p-3 bg-white/20 backdrop-blur rounded-xl">
                  <p className="text-sm text-white">Strong participation rate: <span className="font-semibold">15% conversion</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
