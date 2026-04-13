import { useState } from 'react';
import { Calendar, Plus, Clock, MapPin, Users, TrendingUp, MoreVertical, Play, Pause, CheckCircle } from 'lucide-react';

const mockCampaigns = [
  {
    id: 1,
    name: 'Summer Sunset Sessions',
    venue: 'Azure Beach Club',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    status: 'active',
    taps: 3420,
    signups: 456,
    prizes: 89,
    progress: 65,
  },
  {
    id: 2,
    name: 'Pool Party Weekends',
    venue: 'O Beach Ibiza',
    startDate: '2024-07-01',
    endDate: '2024-09-30',
    status: 'active',
    taps: 2180,
    signups: 312,
    prizes: 67,
    progress: 45,
  },
  {
    id: 3,
    name: 'Rooftop Friday Nights',
    venue: 'Rooftop Lounge',
    startDate: '2024-05-01',
    endDate: '2024-10-31',
    status: 'active',
    taps: 1560,
    signups: 234,
    prizes: 45,
    progress: 80,
  },
  {
    id: 4,
    name: 'Spring Festival',
    venue: 'Beach Club Festival',
    startDate: '2024-03-15',
    endDate: '2024-04-15',
    status: 'completed',
    taps: 4520,
    signups: 678,
    prizes: 156,
    progress: 100,
  },
  {
    id: 5,
    name: 'NYE Countdown',
    venue: 'All Venues',
    startDate: '2024-12-20',
    endDate: '2025-01-02',
    status: 'scheduled',
    taps: 0,
    signups: 0,
    prizes: 0,
    progress: 0,
  },
];

const upcomingEvents = [
  { id: 1, name: 'Sunset Sessions', venue: 'Azure Beach Club', date: 'Tomorrow, 6PM', attendees: 45 },
  { id: 2, name: 'Pool Party', venue: 'O Beach Ibiza', date: 'Sat, Jan 20', attendees: 120 },
  { id: 3, name: 'Friday Night', venue: 'Rooftop Lounge', date: 'Fri, Jan 19', attendees: 78 },
  { id: 4, name: 'Sunday Brunch', venue: 'Azure Beach Club', date: 'Sun, Jan 21', attendees: 34 },
];

const stats = [
  { label: 'Active Campaigns', value: '3', icon: Play, color: 'from-emerald-500 to-green-500' },
  { label: 'Scheduled', value: '2', icon: Clock, color: 'from-amber-500 to-yellow-500' },
  { label: 'Total Signups', value: '1,680', icon: Users, color: 'from-violet-500 to-purple-500' },
  { label: 'Avg. Conversion', value: '14.2%', icon: TrendingUp, color: 'from-orange-500 to-amber-500' },
];

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'events'>('campaigns');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full text-xs font-medium"><Play size={12} /> Active</span>;
      case 'scheduled':
        return <span className="flex items-center gap-1 text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full text-xs font-medium"><Clock size={12} /> Scheduled</span>;
      case 'completed':
        return <span className="flex items-center gap-1 text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full text-xs font-medium"><CheckCircle size={12} /> Completed</span>;
      case 'paused':
        return <span className="flex items-center gap-1 text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full text-xs font-medium"><Pause size={12} /> Paused</span>;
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
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Campaigns</h1>
            <p className="text-slate-500 mt-1">Manage campaigns and events</p>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all font-medium">
            <Plus size={18} />
            New Campaign
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                <stat.icon size={20} className="text-white" />
              </div>
              <p className="text-2xl font-bold text-slate-800 mt-3">{stat.value}</p>
              <p className="text-slate-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-white p-1 rounded-xl w-fit shadow-sm border border-slate-100">
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'campaigns' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Campaigns
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'events' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Upcoming Events
          </button>
        </div>

        {activeTab === 'campaigns' ? (
          /* Campaigns Table */
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Campaign</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Duration</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Status</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Interactions</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Signups</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Prizes</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4">Progress</th>
                    <th className="text-left text-slate-500 text-xs font-medium uppercase tracking-wider px-5 py-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {mockCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-slate-800 font-medium">{campaign.name}</p>
                          <p className="text-slate-400 text-sm flex items-center gap-1">
                            <MapPin size={12} /> {campaign.venue}
                          </p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-slate-600 text-sm">
                          {new Date(campaign.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(campaign.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        {getStatusBadge(campaign.status)}
                      </td>
                      <td className="px-5 py-4 text-slate-800 font-medium">{campaign.taps.toLocaleString()}</td>
                      <td className="px-5 py-4 text-slate-700">{campaign.signups.toLocaleString()}</td>
                      <td className="px-5 py-4 text-slate-700">{campaign.prizes}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                              style={{ width: `${campaign.progress}%` }}
                            />
                          </div>
                          <span className="text-slate-500 text-sm">{campaign.progress}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <button className="text-slate-400 hover:text-slate-700 p-1 rounded transition-colors">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Events Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-orange-200 transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-slate-800 font-semibold">{event.name}</h4>
                    <p className="text-slate-400 text-sm flex items-center gap-1 mt-1">
                      <MapPin size={14} /> {event.venue}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                    <Calendar size={14} />
                    <span className="text-sm">{event.date}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-orange-500" />
                    <span className="text-slate-800 font-medium">{event.attendees}</span>
                    <span className="text-slate-400 text-sm">signed up</span>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600 text-sm font-medium">
                    View Details →
                  </button>
                </div>
              </div>
            ))}

            {/* Add Event */}
            <button className="bg-white/50 border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:border-orange-400 hover:bg-orange-50/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                <Plus size={20} className="text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium">Add New Event</p>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
