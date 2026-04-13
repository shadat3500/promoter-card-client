import { Gamepad2, Gift, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

const prizeData = [
  { name: '50% Off Table', redeemed: 45, total: 89, color: '#f97316' },
  { name: 'Free Entry', redeemed: 120, total: 234, color: '#8b5cf6' },
  { name: 'Free Drink', redeemed: 89, total: 156, color: '#14b8a6' },
  { name: 'VIP Upgrade', redeemed: 12, total: 23, color: '#ec4899' },
  { name: '10% Discount', redeemed: 78, total: 112, color: '#eab308' },
];

const gameTypeData = [
  { name: 'Dice Roll', plays: 980, color: '#f97316' },
  { name: 'Spin Wheel', plays: 710, color: '#8b5cf6' },
];

const weeklyPlays = [
  { day: 'Mon', plays: 145 },
  { day: 'Tue', plays: 212 },
  { day: 'Wed', plays: 187 },
  { day: 'Thu', plays: 256 },
  { day: 'Fri', plays: 320 },
  { day: 'Sat', plays: 380 },
  { day: 'Sun', plays: 212 },
];

const hourlyData = [
  { hour: '12PM', plays: 45 },
  { hour: '2PM', plays: 78 },
  { hour: '4PM', plays: 120 },
  { hour: '6PM', plays: 180 },
  { hour: '8PM', plays: 240 },
  { hour: '10PM', plays: 210 },
];

const stats = [
  { label: 'Total Game Plays', value: '1,690', change: '+18%', icon: Gamepad2, color: 'from-orange-500 to-amber-500' },
  { label: 'Prizes Redeemed', value: '344', change: '+15%', icon: Gift, color: 'from-violet-500 to-purple-500' },
];

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Game Performance</h1>
          <p className="text-slate-500 mt-1">Track game plays, wins, and prize redemptions</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Game Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gameTypeData.map((game) => (
            <div key={game.name} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${game.color}15` }}
                >
                  <Gamepad2 size={24} style={{ color: game.color }} />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{game.name}</p>
                  <p className="text-slate-500 text-sm">{game.plays.toLocaleString()} plays</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Plays */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Game Plays This Week</h3>
            <p className="text-sm text-slate-500 mb-6">Daily breakdown of game activity</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyPlays}>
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
                <Bar dataKey="plays" radius={[6, 6, 0, 0]} name="Plays">
                  {weeklyPlays.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.plays > 300 ? '#f97316' : '#14b8a6'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-orange-50 rounded-xl">
              <p className="text-sm text-orange-700">
                <span className="font-semibold">Best Day:</span> Saturday with 380 plays
              </p>
            </div>
          </div>

          {/* Peak Hours */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Peak Playing Hours</h3>
            <p className="text-sm text-slate-500 mb-6">When games are most popular</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="hour" stroke="#94a3b8" tickLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="plays" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Plays" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-violet-50 rounded-xl">
              <p className="text-sm text-violet-700">
                <span className="font-semibold">Peak Hour:</span> 8PM with 240 plays
              </p>
            </div>
          </div>
        </div>

        {/* Prize Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-800">Prize Distribution</h3>
          </div>
          <p className="text-sm text-slate-500 mb-6">Breakdown of prizes won and redeemed</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {prizeData.map((prize) => (
              <div key={prize.name} className="p-4 bg-gradient-to-br from-slate-50 to-amber-50/30 rounded-xl text-center">
                <div 
                  className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ backgroundColor: `${prize.color}15` }}
                >
                  <Gift size={24} style={{ color: prize.color }} />
                </div>
                <p className="font-medium text-slate-800 text-sm mb-2">{prize.name}</p>
                <p className="text-2xl font-bold text-slate-800">{prize.redeemed}</p>
                <p className="text-slate-500 text-xs mb-3">of {prize.total} won</p>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(prize.redeemed / prize.total) * 100}%`, backgroundColor: prize.color }}
                  />
                </div>
                <p className="text-slate-600 text-xs mt-2 font-medium">
                  {Math.round((prize.redeemed / prize.total) * 100)}% redeemed
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
            <p className="text-sm text-amber-700">
              <span className="font-semibold">Most Popular Prize:</span> Free Entry with 234 wins and 51% redemption rate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
