import { useState } from "react";
import { Save, Check, AlertCircle, Settings, User } from "lucide-react";
import { useAuth } from "@/react-app/hooks/useAuth";
import { updateAccount } from "@/react-app/lib/promoterCardLocal";

export default function SettingsPage() {
  const { venue, updateVenue } = useAuth();
  const [venueName, setVenueName] = useState(venue?.name ?? "");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    if (!venue || saving) return;
    setSaving(true);
    setError(null);

    try {
      const trimmedName = venueName.trim();
      if (!trimmedName) {
        throw new Error("Venue name is required.");
      }

      updateAccount(venue.id, {
        name: trimmedName,
        ...(password.trim() ? { password: password.trim() } : {}),
      });
      updateVenue({ ...venue, name: trimmedName });
      setPassword("");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Settings</h1>
            <p className="text-slate-500 mt-1">Manage your venue profile and login details</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg ${
              saved
                ? "bg-emerald-500 text-white"
                : "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/25 hover:opacity-90"
            }`}
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-orange-500" />
            <h2 className="font-semibold text-slate-800">Venue Profile</h2>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Venue Name</label>
            <input
              type="text"
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Enter your venue name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Username</label>
            <div className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500">
              @{venue?.username}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-orange-500" />
            <h2 className="font-semibold text-slate-800">Login Security</h2>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">New Password (optional)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Leave blank to keep current password"
            />
            <p className="text-xs text-slate-400 mt-2">
              If entered, your password will be updated when you save.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
