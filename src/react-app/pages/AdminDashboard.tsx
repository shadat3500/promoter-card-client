import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Shield,
  Users,
  FileText,
  Download,
  LogOut,
  Edit2,
  Check,
  X,
  Search,
  Building2,
  CheckCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Inbox,
  Phone,
  Mail,
  UserPlus,
  MessageSquare,
  Tag,
  Plus,
  Trash2,
  GripVertical,
  Star,
  DollarSign,
  Save,
  RotateCcw,
  Menu,
} from "lucide-react";
import {
  listAccounts,
  updateAccount,
  loadPagesRecord,
  getAllSubmissions,
  getVenueFormFields,
  isAdminLoggedIn,
  adminLogout,
  adminImpersonateVenue,
  getAllEnquiries,
  updateEnquiryStatus,
  convertEnquiryToVenue,
  getPricingConfig,
  setPricingConfig,
  type LocalVenueAccount,
  type Submission,
  type Enquiry,
  type PricingTier,
} from "@/react-app/lib/promoterCardLocal";

// ─── CSV export for admin ─────────────────────────────────────────────────────

function exportAllCSV(submissions: Submission[]) {
  const headers = ['Date', 'Venue ID', 'Promoter', 'Prize', 'Status', 'Field Values'];
  const rows = submissions.map(s => [
    new Date(s.submitted_at).toLocaleString(),
    String(s.venue_id),
    s.promoter_name || '',
    s.prize_name || '',
    s.status,
    JSON.stringify(s.field_values),
  ]);
  const escape = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map(r => r.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `all_leads_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function exportVenueCSV(venueId: number, submissions: Submission[]) {
  const fields = getVenueFormFields(venueId).filter(f => f.is_active);
  const headers = ['Date', 'Promoter', 'Prize', 'Status', ...fields.map(f => f.label)];
  const rows = submissions.map(s => [
    new Date(s.submitted_at).toLocaleString(),
    s.promoter_name || '',
    s.prize_name || '',
    s.status,
    ...fields.map(f => s.field_values?.[f.field_key] || ''),
  ]);
  const escape = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map(r => r.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `venue_${venueId}_leads_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Pricing Editor ───────────────────────────────────────────────────────────

function newTier(): PricingTier {
  return {
    id: `tier_${Date.now()}`,
    name: 'New Tier',
    description: '',
    badge: '',
    setupFee: '',
    monthlyPrice: '',
    yearlyPrice: '',
    features: [],
    cta: 'Find Out More',
    highlighted: false,
  };
}

function PricingEditor() {
  const [tiers, setTiers] = useState<PricingTier[]>(() => getPricingConfig());
  const [saved, setSaved] = useState(false);
  const [activeTier, setActiveTier] = useState<string>(tiers[0]?.id ?? '');

  const tier = tiers.find(t => t.id === activeTier) ?? tiers[0];

  const update = (id: string, patch: Partial<PricingTier>) => {
    setTiers(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t));
  };

  const addFeature = () => {
    if (!tier) return;
    update(tier.id, { features: [...tier.features, ''] });
  };

  const updateFeature = (tierId: string, idx: number, val: string) => {
    const t = tiers.find(t => t.id === tierId);
    if (!t) return;
    const features = t.features.map((f, i) => i === idx ? val : f);
    update(tierId, { features });
  };

  const removeFeature = (tierId: string, idx: number) => {
    const t = tiers.find(t => t.id === tierId);
    if (!t) return;
    update(tierId, { features: t.features.filter((_, i) => i !== idx) });
  };

  const moveFeature = (tierId: string, idx: number, dir: -1 | 1) => {
    const t = tiers.find(t => t.id === tierId);
    if (!t) return;
    const features = [...t.features];
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= features.length) return;
    [features[idx], features[swapIdx]] = [features[swapIdx], features[idx]];
    update(tierId, { features });
  };

  const addTier = () => {
    const nt = newTier();
    setTiers(prev => [...prev, nt]);
    setActiveTier(nt.id);
  };

  const deleteTier = (id: string) => {
    const remaining = tiers.filter(t => t.id !== id);
    setTiers(remaining);
    setActiveTier(remaining[0]?.id ?? '');
  };

  const handleSave = () => {
    setPricingConfig(tiers);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    const reset = getPricingConfig();
    setTiers(reset);
    setActiveTier(reset[0]?.id ?? '');
  };

  if (!tier) return (
    <div className="space-y-4">
      <p className="text-slate-500 text-sm">No pricing tiers. Add one to get started.</p>
      <button onClick={addTier} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-medium hover:bg-violet-700">
        <Plus className="w-4 h-4" /> Add Tier
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-lg font-semibold text-slate-800">Pricing Editor</h2>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
              <Check className="w-4 h-4" /> Saved!
            </span>
          )}
          <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-100 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl text-sm font-semibold hover:opacity-90 shadow-lg shadow-orange-500/20 transition-all">
            <Save className="w-3.5 h-3.5" /> Save & Publish
          </button>
        </div>
      </div>

      {/* Tier tabs */}
      <div className="flex gap-2 flex-wrap items-center">
        {tiers.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTier(t.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
              activeTier === t.id
                ? 'bg-violet-600 border-violet-500 text-white shadow-md'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            {t.highlighted && <Star className="w-3.5 h-3.5 text-amber-500" />}
            {t.name}
          </button>
        ))}
        <button
          onClick={addTier}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Tier
        </button>
      </div>

      {/* Editor card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">

        {/* Name + Description */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Tier Name</label>
            <input
              type="text"
              value={tier.name}
              onChange={e => update(tier.id, { name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Description</label>
            <input
              type="text"
              value={tier.description}
              onChange={e => update(tier.id, { description: e.target.value })}
              placeholder="For clubs, bars, and promotion agencies"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white"
            />
          </div>
        </div>

        {/* Badge + CTA + Highlight */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider flex items-center gap-1">
              <Tag className="w-3 h-3" /> Badge Text
            </label>
            <input
              type="text"
              value={tier.badge}
              onChange={e => update(tier.id, { badge: e.target.value })}
              placeholder="Most Popular"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white"
            />
            <p className="text-xs text-slate-400 mt-1">Leave empty to hide badge</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Button Text</label>
            <input
              type="text"
              value={tier.cta}
              onChange={e => update(tier.id, { cta: e.target.value })}
              placeholder="Find Out More"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider flex items-center gap-1">
              <Star className="w-3 h-3" /> Highlighted
            </label>
            <button
              onClick={() => update(tier.id, { highlighted: !tier.highlighted })}
              className={`w-full py-3 rounded-xl text-sm font-medium border transition-all ${
                tier.highlighted
                  ? 'bg-amber-50 border-amber-300 text-amber-600'
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
              }`}
            >
              {tier.highlighted ? '★ Highlighted (orange border)' : '☆ Normal card'}
            </button>
          </div>
        </div>

        {/* Pricing */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-1">
            <DollarSign className="w-3 h-3" /> Pricing
          </label>
          <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-200">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Setup Fee <span className="text-slate-400">(leave empty to show "Custom Pricing")</span></label>
              <div className="flex items-center">
                <span className="px-3 py-2.5 bg-slate-100 rounded-l-lg text-slate-500 text-sm border border-r-0 border-slate-200">$</span>
                <input
                  type="text"
                  value={tier.setupFee}
                  onChange={e => update(tier.id, { setupFee: e.target.value })}
                  placeholder="e.g. 499"
                  className="flex-1 bg-white border border-slate-200 rounded-r-lg px-4 py-2.5 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
                />
              </div>
            </div>
            {tier.setupFee && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Monthly Price <span className="text-slate-400">(optional)</span></label>
                  <div className="flex items-center">
                    <span className="px-3 py-2.5 bg-slate-100 rounded-l-lg text-slate-500 text-sm border border-r-0 border-slate-200">$</span>
                    <input
                      type="text"
                      value={tier.monthlyPrice}
                      onChange={e => update(tier.id, { monthlyPrice: e.target.value })}
                      placeholder="e.g. 99"
                      className="flex-1 bg-white border border-slate-200 rounded-r-lg px-4 py-2.5 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Yearly Price <span className="text-slate-400">(optional)</span></label>
                  <div className="flex items-center">
                    <span className="px-3 py-2.5 bg-slate-100 rounded-l-lg text-slate-500 text-sm border border-r-0 border-slate-200">$</span>
                    <input
                      type="text"
                      value={tier.yearlyPrice}
                      onChange={e => update(tier.id, { yearlyPrice: e.target.value })}
                      placeholder="e.g. 990"
                      className="flex-1 bg-white border border-slate-200 rounded-r-lg px-4 py-2.5 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Features List</label>
            <button
              onClick={addFeature}
              className="flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:text-slate-800 rounded-lg text-xs font-medium transition-colors hover:bg-slate-50"
            >
              <Plus className="w-3.5 h-3.5" /> Add Feature
            </button>
          </div>
          {tier.features.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No features yet. Click "Add Feature" to add one.
            </p>
          ) : (
            <div className="space-y-2">
              {tier.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="flex flex-col gap-0.5 shrink-0">
                    <button
                      onClick={() => moveFeature(tier.id, idx, -1)}
                      disabled={idx === 0}
                      className="p-0.5 text-slate-300 hover:text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => moveFeature(tier.id, idx, 1)}
                      disabled={idx === tier.features.length - 1}
                      className="p-0.5 text-slate-300 hover:text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                  <GripVertical className="w-4 h-4 text-slate-300 shrink-0" />
                  <input
                    type="text"
                    value={feature}
                    onChange={e => updateFeature(tier.id, idx, e.target.value)}
                    placeholder="Feature description…"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white"
                  />
                  <button
                    onClick={() => removeFeature(tier.id, idx)}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Danger zone */}
        {tiers.length > 1 && (
          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => deleteTier(tier.id)}
              className="flex items-center gap-1.5 px-3 py-2 bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 rounded-xl text-sm font-medium transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete This Tier
            </button>
          </div>
        )}
      </div>

      {/* Live preview hint */}
      <p className="text-xs text-slate-400 text-center">
        Changes are saved to storage when you click "Save & Publish" and will instantly appear on the public pricing section.
      </p>
    </div>
  );
}

// ─── Enquiry row ─────────────────────────────────────────────────────────────

const STATUS_LABELS: Record<Enquiry['status'], string> = {
  new: 'New',
  contacted: 'Contacted',
  converted: 'Converted',
};

const STATUS_COLORS: Record<Enquiry['status'], string> = {
  new: 'bg-blue-50 text-blue-600 border border-blue-200',
  contacted: 'bg-amber-50 text-amber-600 border border-amber-200',
  converted: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
};

function EnquiryRow({ enquiry, onRefresh }: { enquiry: Enquiry; onRefresh: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState(enquiry.notes || '');
  const [convertUsername, setConvertUsername] = useState('');
  const [convertPassword, setConvertPassword] = useState('');
  const [convertError, setConvertError] = useState('');
  const [convertSuccess, setConvertSuccess] = useState('');
  const [showConvert, setShowConvert] = useState(false);

  const handleStatusChange = (status: Enquiry['status']) => {
    updateEnquiryStatus(enquiry.id, status, notes);
    onRefresh();
  };

  const handleSaveNotes = () => {
    updateEnquiryStatus(enquiry.id, enquiry.status, notes);
    onRefresh();
  };

  const handleConvert = () => {
    setConvertError('');
    setConvertSuccess('');
    if (!convertUsername.trim() || !convertPassword.trim()) {
      setConvertError('Username and password are required.');
      return;
    }
    try {
      const account = convertEnquiryToVenue(enquiry.id, convertUsername.trim(), convertPassword.trim());
      setConvertSuccess(`Converted! New venue: @${account.username} (ID: ${account.id})`);
      setShowConvert(false);
      onRefresh();
    } catch (err: unknown) {
      if (err instanceof Error && err.message === 'USERNAME_TAKEN') {
        setConvertError('Username is already taken. Choose another.');
      } else {
        setConvertError('Failed to convert. Please try again.');
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-start gap-4 p-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold shadow-md flex-shrink-0 mt-0.5">
          {enquiry.business_name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <p className="font-semibold text-slate-800">{enquiry.business_name}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[enquiry.status]}`}>
              {STATUS_LABELS[enquiry.status]}
            </span>
          </div>
          <p className="text-sm text-slate-500">{enquiry.name} · {enquiry.card_quantity}</p>
          <div className="flex items-center gap-4 mt-1 flex-wrap">
            <a href={`mailto:${enquiry.email}`} className="flex items-center gap-1 text-xs text-slate-400 hover:text-orange-500 transition-colors">
              <Mail className="w-3 h-3" />{enquiry.email}
            </a>
            <a href={`tel:${enquiry.phone}`} className="flex items-center gap-1 text-xs text-slate-400 hover:text-orange-500 transition-colors">
              <Phone className="w-3 h-3" />{enquiry.phone}
            </a>
          </div>
          <p className="text-xs text-slate-400 mt-1">{new Date(enquiry.submitted_at).toLocaleString()}</p>
          {convertSuccess && <p className="text-xs text-emerald-600 mt-1">{convertSuccess}</p>}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 p-5 space-y-4 bg-slate-50/70">
          {/* Status controls */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">Update Status</p>
            <div className="flex gap-2 flex-wrap">
              {(['new', 'contacted', 'converted'] as Enquiry['status'][]).map(s => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                    enquiry.status === s
                      ? STATUS_COLORS[s]
                      : 'border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {STATUS_LABELS[s]}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider flex items-center gap-1">
              <MessageSquare className="w-3 h-3" /> Notes
            </p>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={2}
              placeholder="Add notes about this enquiry…"
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
            />
            <button
              onClick={handleSaveNotes}
              className="mt-2 px-3 py-1.5 bg-violet-600 text-white rounded-lg text-xs font-medium hover:bg-violet-700 transition-colors"
            >
              Save Notes
            </button>
          </div>

          {/* Convert to venue */}
          {enquiry.status !== 'converted' && (
            <div>
              <button
                onClick={() => setShowConvert(!showConvert)}
                className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Convert to Venue Account
              </button>
              {showConvert && (
                <div className="mt-3 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Username</label>
                      <input
                        type="text"
                        value={convertUsername}
                        onChange={e => setConvertUsername(e.target.value)}
                        placeholder="e.g. azurebeach"
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Password</label>
                      <input
                        type="text"
                        value={convertPassword}
                        onChange={e => setConvertPassword(e.target.value)}
                        placeholder="Set password"
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      />
                    </div>
                  </div>
                  {convertError && <p className="text-xs text-red-500">{convertError}</p>}
                  <div className="flex gap-2">
                    <button
                      onClick={handleConvert}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" /> Create Account
                    </button>
                    <button
                      onClick={() => { setShowConvert(false); setConvertError(''); }}
                      className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
              {enquiry.converted_venue_id && (
                <p className="text-xs text-emerald-600 mt-2">Converted to venue ID: {enquiry.converted_venue_id}</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Venue row ────────────────────────────────────────────────────────────────

function VenueRow({ account, allSubmissions }: { account: LocalVenueAccount; allSubmissions: Submission[] }) {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(account.name);
  const [editPassword, setEditPassword] = useState('');
  const [saved, setSaved] = useState(false);
  const [searchSub, setSearchSub] = useState('');

  const handleManageVenue = () => {
    adminImpersonateVenue(account);
    navigate('/dashboard');
  };

  const venueSubmissions = allSubmissions.filter(s => s.venue_id === account.id);
  const pages = Object.values(loadPagesRecord()).filter(p => p.venue_id === account.id);

  const handleSaveEdit = () => {
    const updates: Partial<Pick<LocalVenueAccount, 'name' | 'password'>> = {};
    if (editName.trim() && editName.trim() !== account.name) updates.name = editName.trim();
    if (editPassword.trim()) updates.password = editPassword.trim();
    if (Object.keys(updates).length) updateAccount(account.id, updates);
    setSaved(true);
    setEditing(false);
    setEditPassword('');
    setTimeout(() => setSaved(false), 2000);
  };

  const filteredSubs = venueSubmissions.filter(s => {
    const q = searchSub.toLowerCase();
    return !q || s.promoter_name.toLowerCase().includes(q) || s.prize_name?.toLowerCase().includes(q) || JSON.stringify(s.field_values).toLowerCase().includes(q);
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header row */}
      <div className="flex items-center gap-4 p-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md flex-shrink-0">
          {account.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 truncate">{account.name}</p>
          <p className="text-sm text-slate-500">@{account.username} · {venueSubmissions.length} leads · {pages.length} page{pages.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {saved && <span className="text-xs text-emerald-500 font-medium flex items-center gap-1"><Check className="w-3 h-3" /> Saved</span>}
          {/* Manage Venue — navigates into venue dashboard as admin */}
          <button
            onClick={handleManageVenue}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-all shadow-md shadow-violet-500/20"
            title="Open venue dashboard as admin"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Manage Venue
          </button>
          <button
            onClick={() => { setEditing(!editing); setEditName(account.name); setEditPassword(''); }}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            title="Edit account details"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Edit form */}
      {editing && (
        <div className="px-5 pb-5 border-t border-slate-100 pt-4 bg-slate-50/50 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Venue Name</label>
              <input
                type="text"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">New Password (leave blank to keep)</label>
              <input
                type="text"
                value={editPassword}
                onChange={e => setEditPassword(e.target.value)}
                placeholder="Enter new password…"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSaveEdit} className="flex items-center gap-1.5 px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700">
              <Check className="w-3.5 h-3.5" /> Save Changes
            </button>
            <button onClick={() => setEditing(false)} className="flex items-center gap-1.5 px-4 py-2 bg-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-300">
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Expanded leads */}
      {expanded && (
        <div className="border-t border-slate-100">
          <div className="p-4 flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search leads…"
                value={searchSub}
                onChange={e => setSearchSub(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <button
              onClick={() => exportVenueCSV(account.id, venueSubmissions)}
              disabled={venueSubmissions.length === 0}
              className="flex items-center gap-1.5 px-3 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>

          {filteredSubs.length === 0 ? (
            <div className="px-5 pb-5 text-center text-slate-400 text-sm py-4">No leads found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-left">
                    <th className="px-5 py-3 text-xs font-medium text-slate-400 uppercase">Date</th>
                    <th className="px-5 py-3 text-xs font-medium text-slate-400 uppercase">Name</th>
                    <th className="px-5 py-3 text-xs font-medium text-slate-400 uppercase">Promoter</th>
                    <th className="px-5 py-3 text-xs font-medium text-slate-400 uppercase">Prize</th>
                    <th className="px-5 py-3 text-xs font-medium text-slate-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubs.slice(0, 20).map(s => (
                    <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                      <td className="px-5 py-3 text-slate-500">{new Date(s.submitted_at).toLocaleDateString()}</td>
                      <td className="px-5 py-3 text-slate-700">{s.field_values?.['name'] || '—'}</td>
                      <td className="px-5 py-3 text-slate-700">{s.promoter_name || '—'}</td>
                      <td className="px-5 py-3">
                        {s.prize_name ? <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-xs font-medium">{s.prize_name}</span> : '—'}
                      </td>
                      <td className="px-5 py-3">
                        {s.status === 'claimed'
                          ? <span className="flex items-center gap-1 text-emerald-600 text-xs font-medium"><CheckCircle className="w-3 h-3" /> Claimed</span>
                          : <span className="flex items-center gap-1 text-amber-600 text-xs font-medium"><Clock className="w-3 h-3" /> Pending</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredSubs.length > 20 && (
                <p className="text-center text-xs text-slate-400 py-3">Showing 20 of {filteredSubs.length}. Export CSV to see all.</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main Admin Dashboard ─────────────────────────────────────────────────────

type Tab = 'venues' | 'all_leads' | 'enquiries' | 'pricing';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('venues');
  const [accounts, setAccounts] = useState<LocalVenueAccount[]>([]);
  const [allSubmissions, setAllSubmissions] = useState<Submission[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState('');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryFilter, setEnquiryFilter] = useState<Enquiry['status'] | 'all'>('all');

  useEffect(() => {
    if (!isAdminLoggedIn()) { navigate('/admin'); return; }
    setAccounts(listAccounts());
    setAllSubmissions(getAllSubmissions());
    setEnquiries(getAllEnquiries());
  }, [navigate]);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin');
  };

  const refreshData = () => {
    setAccounts(listAccounts());
    setAllSubmissions(getAllSubmissions());
    setEnquiries(getAllEnquiries());
  };

  const totalLeads = allSubmissions.length;
  const totalVenues = accounts.length;
  const pendingLeads = allSubmissions.filter(s => s.status === 'pending').length;
  const claimedLeads = allSubmissions.filter(s => s.status === 'claimed').length;

  const filteredSubs = allSubmissions.filter(s => {
    const q = search.toLowerCase();
    return !q || s.promoter_name?.toLowerCase().includes(q) || s.prize_name?.toLowerCase().includes(q) || JSON.stringify(s.field_values).toLowerCase().includes(q);
  });

  const filteredEnquiries = enquiries.filter(e => {
    const matchStatus = enquiryFilter === 'all' || e.status === enquiryFilter;
    const q = enquirySearch.toLowerCase();
    const matchSearch = !q || e.business_name.toLowerCase().includes(q) || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const newEnquiryCount = enquiries.filter(e => e.status === 'new').length;

  const navItems: { key: Tab; label: string; icon: React.ElementType; badge?: number }[] = [
    { key: 'venues',    label: 'All Venues', icon: Building2 },
    { key: 'all_leads', label: 'All Leads',  icon: FileText },
    { key: 'enquiries', label: 'Enquiries',  icon: Inbox, badge: newEnquiryCount || undefined },
    { key: 'pricing',   label: 'Pricing',    icon: Tag },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1 min-h-0">

        {/* ── Sidebar ── */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 shadow-xl lg:shadow-none flex flex-col transform transition-transform duration-300 lg:transform-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>

          {/* Logo */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-display text-lg font-bold text-slate-800">PromoterCard</span>
                  <div className="text-xs text-violet-600 font-medium">Admin Panel</div>
                </div>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map(item => (
              <button
                key={item.key}
                onClick={() => { setTab(item.key); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  tab === item.key
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-500/25'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge ? (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>

          {/* Sign out */}
          <div className="p-4 border-t border-slate-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-red-500 hover:bg-red-50 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Sign out
            </button>
          </div>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* Top bar */}
          <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-500 hover:text-slate-700">
                <Menu className="w-6 h-6" />
              </button>
              <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2.5 w-64 lg:w-80 border border-slate-200">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search…"
                  value={tab === 'all_leads' ? search : tab === 'enquiries' ? enquirySearch : ''}
                  onChange={e => tab === 'all_leads' ? setSearch(e.target.value) : setEnquirySearch(e.target.value)}
                  className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none w-full"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs bg-violet-100 text-violet-700 border border-violet-200 px-3 py-1 rounded-full font-medium">Admin</span>
              <button onClick={handleLogout} className="hidden md:flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors">
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-auto p-6 lg:p-8 space-y-8">

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Total Venues',  value: totalVenues,      icon: Building2,   color: 'from-violet-600 to-purple-600' },
                { label: 'Total Leads',   value: totalLeads,       icon: Users,       color: 'from-orange-500 to-amber-500' },
                { label: 'Pending',       value: pendingLeads,     icon: Clock,       color: 'from-amber-500 to-yellow-500' },
                { label: 'Claimed',       value: claimedLeads,     icon: CheckCircle, color: 'from-emerald-500 to-green-500' },
                { label: 'Enquiries',     value: enquiries.length, icon: Inbox,       color: 'from-blue-500 to-cyan-500' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* ── Venues ── */}
            {tab === 'venues' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-800">Venues ({accounts.length})</h2>
                  <button onClick={refreshData} className="text-sm text-slate-500 hover:text-slate-800 transition-colors">Refresh</button>
                </div>
                {accounts.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400">No venues registered yet.</div>
                ) : (
                  accounts.map(account => (
                    <VenueRow key={account.id} account={account} allSubmissions={allSubmissions} />
                  ))
                )}
              </div>
            )}

            {/* ── All Leads ── */}
            {tab === 'all_leads' && (
              <div className="space-y-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <h2 className="text-lg font-semibold text-slate-800 flex-1">All Leads ({filteredSubs.length})</h2>
                  <button
                    onClick={() => exportAllCSV(allSubmissions)}
                    disabled={allSubmissions.length === 0}
                    className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-xl text-sm font-medium hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
                </div>
                {allSubmissions.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400">No leads submitted yet across any venue.</div>
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-left">
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Date</th>
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Venue</th>
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Name</th>
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Email</th>
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Promoter</th>
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Prize</th>
                            <th className="px-5 py-4 text-xs font-medium text-slate-500 uppercase">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredSubs.slice(0, 50).map(s => {
                            const venue = accounts.find(a => a.id === s.venue_id);
                            return (
                              <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                <td className="px-5 py-3 text-slate-500">{new Date(s.submitted_at).toLocaleDateString()}</td>
                                <td className="px-5 py-3 text-slate-600">{venue?.name || `Venue ${s.venue_id}`}</td>
                                <td className="px-5 py-3 text-slate-800 font-medium">{s.field_values?.['name'] || '—'}</td>
                                <td className="px-5 py-3 text-slate-600">{s.field_values?.['email'] || '—'}</td>
                                <td className="px-5 py-3 text-slate-600">{s.promoter_name || '—'}</td>
                                <td className="px-5 py-3">
                                  {s.prize_name ? <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-xs font-medium">{s.prize_name}</span> : '—'}
                                </td>
                                <td className="px-5 py-3">
                                  {s.status === 'claimed'
                                    ? <span className="text-emerald-600 text-xs font-medium">Claimed</span>
                                    : <span className="text-amber-600 text-xs font-medium">Pending</span>}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {filteredSubs.length > 50 && (
                        <p className="text-center text-xs text-slate-400 py-4">Showing 50 of {filteredSubs.length}. Export CSV to see all.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── Enquiries ── */}
            {tab === 'enquiries' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <h2 className="text-lg font-semibold text-slate-800">Enquiries ({filteredEnquiries.length})</h2>
                  <button onClick={refreshData} className="text-sm text-slate-500 hover:text-slate-800 transition-colors">Refresh</button>
                </div>
                <div className="flex gap-1 bg-slate-100 border border-slate-200 rounded-xl p-1 w-fit">
                  {(['all', 'new', 'contacted', 'converted'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setEnquiryFilter(f)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                        enquiryFilter === f ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {f === 'all' ? 'All' : STATUS_LABELS[f as Enquiry['status']]}
                    </button>
                  ))}
                </div>
                {filteredEnquiries.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400">
                    {enquiries.length === 0 ? 'No enquiries yet. They appear here when visitors submit the Get Started form.' : 'No enquiries match your filter.'}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEnquiries.map(enquiry => (
                      <EnquiryRow key={enquiry.id} enquiry={enquiry} onRefresh={refreshData} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── Pricing ── */}
            {tab === 'pricing' && <PricingEditor />}

          </main>
        </div>
      </div>
    </div>
  );
}
