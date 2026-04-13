import { useState, useEffect } from "react";
import {
  Users,
  Plus,
  X,
  Edit2,
  Trash2,
  Search,
  Smartphone,
  Trophy,
  Star,
} from "lucide-react";
import { useAuth } from "@/react-app/hooks/useAuth";

interface VenuePromoter {
  id: number;
  name: string;
  nickname: string | null;
  is_active: number;
  created_at: string;
}

interface PromoterStats {
  promoter_name: string;
  total_clicks: number;
  unique_visitors: number;
}

export default function PromoterLeaderboard() {
  const { venue } = useAuth();
  const [promoters, setPromoters] = useState<VenuePromoter[]>([]);
  const [stats, setStats] = useState<PromoterStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPromoter, setEditingPromoter] = useState<VenuePromoter | null>(null);
  const [formData, setFormData] = useState({ name: "", nickname: "" });

  const fetchPromoters = async () => {
    if (!venue) return;
    try {
      const res = await fetch(`/api/venues/${venue.id}/promoters`);
      const data = await res.json();
      setPromoters(data);
    } catch (err) {
      console.error("Failed to fetch promoters:", err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/promoter-clicks");
      const data = await res.json();
      setStats(data.leaderboard || []);
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  };

  useEffect(() => {
    Promise.all([fetchPromoters(), fetchStats()]).finally(() => setLoading(false));
  }, [venue]);

  const handleAdd = async () => {
    if (!formData.name || !venue) return;
    try {
      await fetch(`/api/venues/${venue.id}/promoters`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setShowAddModal(false);
      setFormData({ name: "", nickname: "" });
      fetchPromoters();
    } catch (err) {
      console.error("Failed to add promoter:", err);
    }
  };

  const handleEdit = async () => {
    if (!formData.name || !editingPromoter || !venue) return;
    try {
      await fetch(`/api/venues/${venue.id}/promoters/${editingPromoter.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setEditingPromoter(null);
      setFormData({ name: "", nickname: "" });
      fetchPromoters();
    } catch (err) {
      console.error("Failed to update promoter:", err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!venue || !confirm("Are you sure you want to remove this promoter?")) return;
    try {
      await fetch(`/api/venues/${venue.id}/promoters/${id}`, { method: "DELETE" });
      fetchPromoters();
    } catch (err) {
      console.error("Failed to delete promoter:", err);
    }
  };

  const getStatsForPromoter = (name: string) => {
    return stats.find(s => s.promoter_name.toLowerCase() === name.toLowerCase());
  };

  const filteredPromoters = promoters.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.nickname && p.nickname.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Sort by clicks for ranking
  const rankedPromoters = [...filteredPromoters].sort((a, b) => {
    const aClicks = getStatsForPromoter(a.name)?.total_clicks || 0;
    const bClicks = getStatsForPromoter(b.name)?.total_clicks || 0;
    return bClicks - aClicks;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 space-y-8">
        {/* Add/Edit Modal */}
        {(showAddModal || editingPromoter) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md border border-slate-200 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">
                  {editingPromoter ? "Edit Promoter" : "Add New Promoter"}
                </h3>
                <button 
                  onClick={() => { setShowAddModal(false); setEditingPromoter(null); setFormData({ name: "", nickname: "" }); }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-500 mb-1 block">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g. Lucy"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-500 mb-1 block">Nickname (for review matching)</label>
                  <input
                    type="text"
                    value={formData.nickname}
                    onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g. Lou, Luce"
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    We'll scan Google reviews for mentions of this name or nickname
                  </p>
                </div>
                <button
                  onClick={editingPromoter ? handleEdit : handleAdd}
                  className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/25"
                >
                  {editingPromoter ? "Save Changes" : "Add Promoter"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">
              Promoters
            </h1>
            <p className="text-slate-500 mt-1">
              Manage your team and track their performance
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/25"
          >
            <Plus className="w-4 h-4" />
            <span>Add Promoter</span>
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-slate-500 text-sm">Total Promoters</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{promoters.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span className="text-slate-500 text-sm">Total Selections</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">
              {stats.reduce((sum, s) => sum + s.total_clicks, 0).toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shadow-lg">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-slate-500 text-sm">Top Performer</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">
              {stats[0]?.promoter_name || "—"}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search promoters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm"
          />
        </div>

        {/* Promoters list */}
        {rankedPromoters.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-slate-100 text-center">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No promoters yet</h3>
            <p className="text-slate-500 mb-6">Add your team members to track their performance</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/25"
            >
              Add Your First Promoter
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-medium text-slate-500 uppercase p-4">Rank</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase p-4">Promoter</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase p-4">Nickname</th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase p-4">Selections</th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rankedPromoters.map((promoter, index) => {
                  const promoterStats = getStatsForPromoter(promoter.name);
                  const rank = index + 1;
                  return (
                    <tr key={promoter.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center justify-center w-8">
                          {rank === 1 ? (
                            <Trophy className="w-5 h-5 text-amber-500" />
                          ) : (
                            <span className="text-slate-500 font-medium">{rank}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shadow-md ${
                            rank === 1 ? "bg-gradient-to-br from-amber-400 to-orange-500" : "bg-gradient-to-br from-teal-400 to-cyan-500"
                          }`}>
                            {promoter.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-slate-800">{promoter.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-500">
                        {promoter.nickname || "—"}
                      </td>
                      <td className="p-4 text-right font-semibold text-slate-800">
                        {promoterStats?.total_clicks?.toLocaleString() || "0"}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingPromoter(promoter);
                              setFormData({ name: promoter.name, nickname: promoter.nickname || "" });
                            }}
                            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(promoter.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Info card */}
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100">
          <h3 className="font-semibold text-teal-800 mb-2">How promoter tracking works</h3>
          <ul className="text-sm text-teal-700 space-y-2">
            <li>• When visitors land on your page, they select which promoter referred them</li>
            <li>• We track these selections to show you who's driving the most engagement</li>
            <li>• Add nicknames to help us match promoters mentioned in Google reviews</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
