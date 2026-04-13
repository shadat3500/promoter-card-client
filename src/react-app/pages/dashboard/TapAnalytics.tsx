import { useState, useEffect } from "react";
import {
  Smartphone,
  Users,
  RotateCcw,
  MapPin,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Trophy,
  Medal,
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
  PieChart,
  Pie,
  Cell,
} from "recharts";

const tapTrendData = [
  { date: "Jan 1", taps: 820, unique: 680 },
  { date: "Jan 2", taps: 1120, unique: 890 },
  { date: "Jan 3", taps: 1340, unique: 1020 },
  { date: "Jan 4", taps: 1680, unique: 1280 },
  { date: "Jan 5", taps: 2240, unique: 1680 },
  { date: "Jan 6", taps: 3120, unique: 2340 },
  { date: "Jan 7", taps: 2890, unique: 2180 },
];

const hourlyData = [
  { hour: "6AM", taps: 45 },
  { hour: "9AM", taps: 120 },
  { hour: "12PM", taps: 420 },
  { hour: "3PM", taps: 520 },
  { hour: "6PM", taps: 890 },
  { hour: "9PM", taps: 1420 },
  { hour: "12AM", taps: 680 },
];

const locationData = [
  { city: "Seminyak", taps: 1820, percentage: 38.6 },
  { city: "Canggu", taps: 1090, percentage: 23.2 },
  { city: "Kuta", taps: 720, percentage: 15.4 },
  { city: "Ubud", taps: 580, percentage: 12.3 },
  { city: "Uluwatu", taps: 490, percentage: 10.5 },
];

const cardData = [
  { card: "Main Entrance", taps: 1420, color: "#f97316" },
  { card: "VIP Area", taps: 880, color: "#14b8a6" },
  { card: "Pool Deck", taps: 690, color: "#8b5cf6" },
  { card: "Bar Counter", taps: 540, color: "#ec4899" },
  { card: "Beach Front", taps: 450, color: "#eab308" },
];

const COLORS = ["#f97316", "#14b8a6", "#8b5cf6", "#ec4899", "#eab308"];

interface PromoterStats {
  promoter_name: string;
  total_clicks: number;
  unique_visitors: number;
}

export default function TapAnalytics() {
  const [dateRange, setDateRange] = useState("7days");
  const [promoterStats, setPromoterStats] = useState<PromoterStats[]>([]);

  useEffect(() => {
    fetch("/api/promoter-clicks")
      .then(res => res.json())
      .then(data => setPromoterStats(data.leaderboard || []))
      .catch(err => console.error("Failed to fetch promoter stats:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">
              Interaction Analytics
            </h1>
            <p className="text-slate-500 mt-1">Track page opens and engagement patterns</p>
          </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Total Interactions",
              value: "4,700",
              change: "+18%",
              trend: "up",
              icon: Smartphone,
              color: "from-orange-500 to-amber-500",
            },
            {
              label: "Unique Visitors",
              value: "3,240",
              change: "+24%",
              trend: "up",
              icon: Users,
              color: "from-teal-500 to-cyan-500",
            },
            {
              label: "Return Visitors",
              value: "1,460",
              change: "+12%",
              trend: "up",
              icon: RotateCcw,
              color: "from-violet-500 to-purple-500",
            },
            {
              label: "Active Cards",
              value: "12",
              change: "+2",
              trend: "up",
              icon: CreditCard,
              color: "from-emerald-500 to-green-500",
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center shadow-lg`}
                >
                  <kpi.icon className="w-5 h-5 text-white" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    kpi.trend === "up" ? "text-emerald-600" : "text-red-500"
                  }`}
                >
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

        {/* Interaction Trends Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">Activity Over Time</h3>
              <p className="text-sm text-slate-500 mt-1">Track your interaction trends</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-slate-500">Total</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-teal-500" />
                <span className="text-slate-500">Unique</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tapTrendData}>
                <defs>
                  <linearGradient id="tapGradient2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="uniqueGradient2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} />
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
                  dataKey="taps"
                  stroke="#f97316"
                  strokeWidth={2}
                  fill="url(#tapGradient2)"
                  name="Total"
                />
                <Area
                  type="monotone"
                  dataKey="unique"
                  stroke="#14b8a6"
                  strokeWidth={2}
                  fill="url(#uniqueGradient2)"
                  name="Unique"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Middle row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Interactions by Hour */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Peak Activity Hours</h3>
            <p className="text-sm text-slate-500 mb-6">When your audience is most active</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                  <Bar dataKey="taps" fill="#f97316" radius={[6, 6, 0, 0]} name="Interactions" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-3 bg-orange-50 rounded-xl">
              <p className="text-sm text-orange-700">
                <span className="font-semibold">Peak Time:</span> 9PM with 1,420 interactions
              </p>
            </div>
          </div>

          {/* Interactions by Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Interactions by Card</h3>
            <p className="text-sm text-slate-500 mb-6">Performance of each NFC card</p>
            <div className="h-64 flex items-center">
              <div className="w-1/2">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={cardData}
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="taps"
                    >
                      {cardData.map((entry, index) => (
                        <Cell key={entry.card} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/2 space-y-3">
                {cardData.map((card, index) => (
                  <div key={card.card} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-sm text-slate-600">{card.card}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-800">
                      {card.taps.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Location Insights */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-teal-500" />
            <h3 className="font-semibold text-slate-800">Where Your Audience Is Most Active</h3>
          </div>
          <p className="text-sm text-slate-500 mb-6">Geographic distribution of interactions</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {locationData.map((location, index) => (
              <div key={location.city} className="p-4 bg-gradient-to-br from-slate-50 to-teal-50/50 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="font-medium text-slate-800">{location.city}</span>
                </div>
                <p className="text-2xl font-bold text-slate-800">{location.taps.toLocaleString()}</p>
                <p className="text-sm text-slate-500">{location.percentage}% of total</p>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${location.percentage}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promoter Leaderboard */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-800">Promoter Leaderboard</h3>
          </div>
          <p className="text-sm text-slate-500 mb-6">See which promoters are driving the most engagement</p>
          
          {promoterStats.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-xl">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No promoter data yet</p>
              <p className="text-sm text-slate-400 mt-1">Stats will appear once visitors select promoters on your landing pages</p>
            </div>
          ) : (
            <div className="space-y-3">
              {promoterStats.slice(0, 10).map((promoter, index) => {
                const rank = index + 1;
                const maxClicks = promoterStats[0]?.total_clicks || 1;
                const percentage = (promoter.total_clicks / maxClicks) * 100;
                
                return (
                  <div key={promoter.promoter_name} className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50 to-transparent rounded-xl hover:from-slate-100 transition-colors">
                    <div className="flex-shrink-0 w-10 flex justify-center">
                      {rank === 1 ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                          <Trophy className="w-4 h-4 text-white" />
                        </div>
                      ) : rank === 2 ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center shadow">
                          <Medal className="w-4 h-4 text-white" />
                        </div>
                      ) : rank === 3 ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow">
                          <Medal className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <span className="text-lg font-bold text-slate-400">#{rank}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-slate-800">{promoter.promoter_name}</span>
                        <span className="text-sm font-medium text-slate-600">
                          {promoter.total_clicks.toLocaleString()} selections
                        </span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${percentage}%`,
                            background: rank === 1 
                              ? "linear-gradient(90deg, #f97316, #eab308)" 
                              : rank === 2 
                              ? "linear-gradient(90deg, #94a3b8, #64748b)"
                              : rank === 3
                              ? "linear-gradient(90deg, #d97706, #b45309)"
                              : "#14b8a6"
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
