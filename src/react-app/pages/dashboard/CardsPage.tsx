import { useState } from 'react';
import { CreditCard, Plus, QrCode, Smartphone, Users, Activity, Download, Eye, Pencil, TrendingUp } from 'lucide-react';

const mockCards = [
  { 
    id: 1, 
    name: 'Beach Club - VIP', 
    type: 'NFC Card',
    status: 'active',
    taps: 540,
    lastTap: '2 hours ago',
    assignee: 'Lucy',
    color: 'from-orange-500 to-amber-500',
    design: 'Premium Orange'
  },
  { 
    id: 2, 
    name: 'Pool Bar Card', 
    type: 'NFC Card',
    status: 'active',
    taps: 390,
    lastTap: '4 hours ago',
    assignee: 'Alex',
    color: 'from-cyan-500 to-blue-500',
    design: 'Ocean Blue'
  },
  { 
    id: 3, 
    name: 'Rooftop Lounge', 
    type: 'NFC Card',
    status: 'active',
    taps: 267,
    lastTap: '1 day ago',
    assignee: 'Mia',
    color: 'from-violet-500 to-purple-500',
    design: 'Sunset Purple'
  },
  { 
    id: 4, 
    name: 'Entry QR Code', 
    type: 'QR Code',
    status: 'active',
    taps: 145,
    lastTap: '3 hours ago',
    assignee: 'Jordan',
    color: 'from-emerald-500 to-teal-500',
    design: 'Digital Only'
  },
];

const stats = [
  { label: 'Active Cards', value: '12', icon: CreditCard, color: 'from-orange-500 to-amber-500' },
  { label: 'Total Interactions', value: '4,700', icon: Smartphone, color: 'from-violet-500 to-purple-500' },
  { label: 'Team Members', value: '4', icon: Users, color: 'from-teal-500 to-cyan-500' },
  { label: 'Avg Daily', value: '67', icon: Activity, color: 'from-amber-500 to-yellow-500' },
];

export default function CardsPage() {
  const [showNewCard, setShowNewCard] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Card Management</h1>
            <p className="text-slate-500 mt-1">Manage your NFC cards and QR codes</p>
          </div>
          <button 
            onClick={() => setShowNewCard(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all font-medium"
          >
            <Plus size={18} />
            Order New Card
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
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCards.map((card) => (
            <div key={card.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all">
              {/* Card Visual */}
              <div className={`h-36 bg-gradient-to-br ${card.color} relative p-5`}>
                <div className="absolute top-4 right-4">
                  {card.type === 'NFC Card' ? (
                    <Smartphone size={24} className="text-white/60" />
                  ) : (
                    <QrCode size={24} className="text-white/60" />
                  )}
                </div>
                <div className="absolute bottom-4 left-5">
                  <p className="text-white font-bold text-lg">{card.name}</p>
                  <p className="text-white/70 text-sm">{card.design}</p>
                </div>
              </div>

              {/* Card Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    card.status === 'active' 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {card.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                  <span className="text-slate-400 text-sm">{card.type}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-slate-400 text-xs">Interactions</p>
                    <p className="text-slate-800 font-semibold">{card.taps.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Assigned To</p>
                    <p className="text-slate-800 font-semibold">{card.assignee}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-slate-400 text-xs">Last tap: {card.lastTap}</span>
                  <div className="flex gap-1">
                    <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      <Pencil size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Card */}
          <button 
            onClick={() => setShowNewCard(true)}
            className="bg-white/50 border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:border-orange-400 hover:bg-orange-50/30 transition-all min-h-[300px]"
          >
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
              <Plus size={24} className="text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">Order New Card</p>
            <p className="text-slate-400 text-sm text-center">NFC cards, QR codes, or digital links</p>
          </button>
        </div>

        {/* New Card Modal */}
        {showNewCard && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Order New Card</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-slate-600 text-sm block mb-2">Card Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g., VIP Beach Access"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="text-slate-600 text-sm block mb-2">Assign To</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Select team member...</option>
                    <option>Alex</option>
                    <option>Mia</option>
                    <option>Jordan</option>
                    <option>Lucy</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-600 text-sm block mb-2">Card Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-4 bg-orange-50 border-2 border-orange-400 rounded-xl text-center">
                      <CreditCard size={24} className="mx-auto text-orange-500 mb-2" />
                      <span className="text-slate-700 text-sm font-medium">NFC Card</span>
                    </button>
                    <button className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center hover:border-slate-300">
                      <QrCode size={24} className="mx-auto text-slate-400 mb-2" />
                      <span className="text-slate-600 text-sm">QR Code</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => setShowNewCard(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:opacity-90 transition-all shadow-lg shadow-orange-500/25">
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
