import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router";
import {
  loadPublishedPage,
  getVenuePrizes,
  getVenueFormFields,
  getVenueGameConfig,
  getVenuePromoters,
  selectWeightedPrize,
  incrementPrizeWin,
  saveSubmission,
  type PrizeConfig,
  type FormFieldConfig,
} from "@/react-app/lib/promoterCardLocal";
import {
  MapPin,
  Calendar,
  Clock,
  Gift,
  Star,
  Instagram,
  Music2,
  MessageCircle,
  Globe,
  Phone,
  Mail,
  Trophy,
} from "lucide-react";

// ─── Dice component ──────────────────────────────────────────────────────────

const diceDotsPositions: Record<number, { top: string; left: string }[]> = {
  1: [{ top: "50%", left: "50%" }],
  2: [{ top: "25%", left: "25%" }, { top: "75%", left: "75%" }],
  3: [{ top: "25%", left: "25%" }, { top: "50%", left: "50%" }, { top: "75%", left: "75%" }],
  4: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
  5: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "50%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
  6: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "25%" }, { top: "50%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
};

function Dice({ value, isRolling }: { value: number; isRolling: boolean }) {
  const dots = diceDotsPositions[value] || diceDotsPositions[1];
  return (
    <div
      className={`relative w-24 h-24 rounded-xl ${isRolling ? "animate-bounce" : ""}`}
      style={{
        background: "linear-gradient(145deg, #E8A54B 0%, #D4793A 100%)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 0 4px #B5622E",
        border: "3px solid #C66A35",
      }}
    >
      {dots.map((pos, i) => (
        <div
          key={i}
          className="absolute w-5 h-5 bg-white rounded-full"
          style={{ top: pos.top, left: pos.left, transform: "translate(-50%,-50%)", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }}
        />
      ))}
    </div>
  );
}

// ─── Spin Wheel component ─────────────────────────────────────────────────────

const WHEEL_COLORS = ['#f97316', '#8b5cf6', '#14b8a6', '#ec4899', '#eab308', '#3b82f6'];

interface WheelSegment {
  prize: PrizeConfig;
  startAngle: number;
  endAngle: number;
  color: string;
}

function buildWheelSegments(prizes: PrizeConfig[]): WheelSegment[] {
  const eligible = prizes.filter(p => p.is_active && (p.max_wins === 0 || p.current_wins < p.max_wins));
  const total = eligible.reduce((s, p) => s + p.probability_weight, 0);
  let cum = 0;
  return eligible.map((prize, i) => {
    const angle = total > 0 ? (prize.probability_weight / total) * 360 : 360 / eligible.length;
    const seg: WheelSegment = { prize, startAngle: cum, endAngle: cum + angle, color: WHEEL_COLORS[i % WHEEL_COLORS.length] };
    cum += angle;
    return seg;
  });
}

function calcSpinRotation(segments: WheelSegment[], winningId: number): number {
  const seg = segments.find(s => s.prize.id === winningId);
  if (!seg) return 360 * 5;
  const center = (seg.startAngle + seg.endAngle) / 2;
  return 360 * 5 + center;
}

function SpinWheel({ prizes, targetRotation, isSpinning }: { prizes: PrizeConfig[]; targetRotation: number; isSpinning: boolean }) {
  const segments = buildWheelSegments(prizes);
  const gradient = segments.length
    ? `conic-gradient(${segments.map(s => `${s.color} ${s.startAngle}deg ${s.endAngle}deg`).join(', ')})`
    : 'conic-gradient(#f97316 0deg 360deg)';

  return (
    <div className="relative w-52 h-52 mx-auto flex items-center justify-center">
      {/* Pointer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20" style={{ marginTop: '-14px' }}>
        <div style={{ width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: '22px solid white', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
      </div>
      {/* Wheel */}
      <div
        className="w-52 h-52 rounded-full shadow-2xl border-4 border-white/20"
        style={{
          background: gradient,
          transform: `rotate(${targetRotation}deg)`,
          transition: isSpinning ? 'transform 4s cubic-bezier(0.05, 0.8, 0.3, 1)' : 'none',
        }}
      />
      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full shadow-lg z-10 border-2 border-slate-100" />
    </div>
  );
}

// ─── Dynamic form field renderer ──────────────────────────────────────────────

function renderFormField(field: FormFieldConfig, value: string, onChange: (v: string) => void) {
  const base = "w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white";

  if (field.field_type === 'textarea') {
    return (
      <textarea
        placeholder={field.placeholder || field.label}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        className={`${base} resize-none`}
      />
    );
  }
  if (field.field_type === 'dropdown') {
    return (
      <select value={value} onChange={e => onChange(e.target.value)} className={base}>
        <option value="">Select {field.label}…</option>
        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    );
  }
  if (field.field_type === 'radio') {
    return (
      <div className="space-y-2">
        {field.options.map(opt => (
          <label key={opt} className="flex items-center gap-3 cursor-pointer">
            <input type="radio" value={opt} checked={value === opt} onChange={() => onChange(opt)} className="accent-orange-500" />
            <span className="text-slate-700 text-sm">{opt}</span>
          </label>
        ))}
      </div>
    );
  }
  if (field.field_type === 'checkbox') {
    return (
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={value === 'true'} onChange={e => onChange(e.target.checked ? 'true' : '')} className="w-5 h-5 accent-orange-500" />
        <span className="text-slate-700 text-sm">{field.label}</span>
      </label>
    );
  }
  const typeMap: Record<string, string> = { email: 'email', phone: 'tel', date: 'date', text: 'text' };
  return (
    <input
      type={typeMap[field.field_type] || 'text'}
      placeholder={field.placeholder || field.label}
      value={value}
      onChange={e => onChange(e.target.value)}
      className={base}
    />
  );
}

// ─── Main published page ──────────────────────────────────────────────────────

interface BlockConfig {
  id: string;
  type: string;
  enabled: boolean;
  content: Record<string, string>;
}

interface PageData {
  slug: string;
  title: string;
  blocks: BlockConfig[];
  promoters: string[];
  venue_id?: number;
}

type GameStep = 'roll' | 'form' | 'review';

export default function PublishedPage() {
  const { slug } = useParams<{ slug: string }>();
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gameError, setGameError] = useState<string | null>(null);

  // Prize & game state
  const [venuePrizes, setVenuePrizes] = useState<PrizeConfig[]>([]);
  const [venueFormFields, setVenueFormFields] = useState<FormFieldConfig[]>([]);
  const [gameType, setGameType] = useState<'dice' | 'spin_wheel'>('dice');
  const [wonPrize, setWonPrize] = useState<PrizeConfig | null>(null);

  // Dice state
  const [diceValue, setDiceValue] = useState(3);
  const [isRolling, setIsRolling] = useState(false);

  // Spin wheel state
  const [spinRotation, setSpinRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  // Flow state
  const [gameStep, setGameStep] = useState<GameStep>('roll');
  const [hasPlayed, setHasPlayed] = useState(false);
  const [selectedPromoter, setSelectedPromoter] = useState('');
  const [availablePromoters, setAvailablePromoters] = useState<string[]>([]);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const rollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!slug) { setLoading(false); return; }
    setLoading(true);
    setError(null);

    const data = loadPublishedPage(slug);
    if (!data) {
      setError('Page not found');
      setLoading(false);
      return;
    }

    setPageData(data);

    const venueId = data.venue_id ?? 1;
    const prizes = getVenuePrizes(venueId);
    const fields = getVenueFormFields(venueId);
    const config = getVenueGameConfig(venueId);
    const promoterRows = getVenuePromoters(venueId);
    const promoterNames = promoterRows
      .filter(p => p.is_active === 1)
      .map(p => p.name.trim())
      .filter(Boolean);
    setVenuePrizes(prizes);
    setVenueFormFields(fields);
    setGameType(config.game_type);
    setAvailablePromoters(promoterNames.length ? promoterNames : (data.promoters ?? []).filter(Boolean));

    // Init form data
    const init: Record<string, string> = {};
    fields.filter(f => f.is_active).forEach(f => { init[f.field_key] = ''; });
    setFormData(init);

    setGameStep('roll');
    setHasPlayed(false);
    setWonPrize(null);
    setGameError(null);
    setDiceValue(3);
    setSpinRotation(0);
    setSelectedPromoter('');
    setLoading(false);
  }, [slug]);

  // Dice animation interval
  useEffect(() => {
    if (isRolling) {
      rollIntervalRef.current = setInterval(() => {
        setDiceValue(Math.floor(Math.random() * 6) + 1);
      }, 100);
    } else {
      if (rollIntervalRef.current) clearInterval(rollIntervalRef.current);
    }
    return () => { if (rollIntervalRef.current) clearInterval(rollIntervalRef.current); };
  }, [isRolling]);

  const playGame = () => {
    if (hasPlayed) return;
    setGameError(null);
    const prize = selectWeightedPrize(venuePrizes);
    if (!prize) {
      setGameError("No active prizes are available right now. Please ask staff for help.");
      return;
    }
    setWonPrize(prize);
    setHasPlayed(true);

    if (gameType === 'dice') {
      const eligible = venuePrizes.filter(p => p.is_active && (p.max_wins === 0 || p.current_wins < p.max_wins));
      const faceIndex = Math.min(eligible.findIndex(p => p.id === prize.id), 5);
      const face = faceIndex >= 0 ? faceIndex + 1 : Math.floor(Math.random() * 6) + 1;
      setIsRolling(true);
      setTimeout(() => {
        setDiceValue(face);
        setIsRolling(false);
        setTimeout(() => setGameStep('form'), 800);
      }, 2000);
    } else {
      const segments = buildWheelSegments(venuePrizes);
      const rotation = calcSpinRotation(segments, prize.id);
      setSpinRotation(rotation);
      setIsSpinning(true);
      setTimeout(() => {
        setIsSpinning(false);
        setTimeout(() => setGameStep('form'), 500);
      }, 4300);
    }
  };

  const isFormValid = () => {
    const requiredFieldsComplete = venueFormFields
      .filter(f => f.is_active && f.is_required)
      .every(f => formData[f.field_key]?.trim());
    return requiredFieldsComplete && !!selectedPromoter.trim();
  };

  const handleClaim = () => {
    if (!isFormValid() || !selectedPromoter.trim()) return;
    const venueId = pageData?.venue_id ?? 1;
    if (wonPrize) incrementPrizeWin(venueId, wonPrize.id);
    saveSubmission({
      venue_id: venueId,
      landing_page_slug: slug || '',
      promoter_name: selectedPromoter,
      prize_name: wonPrize?.name ?? null,
      prize_id: wonPrize?.id ?? null,
      status: 'pending',
      field_values: formData,
    });
    setGameStep('review');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !pageData) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Page Not Found</h1>
          <p className="text-slate-400">This page doesn't exist or hasn't been published yet.</p>
        </div>
      </div>
    );
  }

  const enabledBlocks = pageData.blocks.filter(b => b.enabled);
  const gameBlock = enabledBlocks.find(b => b.type === 'game');
  const socialBlock = enabledBlocks.find(b => b.type === 'social');
  const activeFormFields = venueFormFields.filter(f => f.is_active);

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-lg mx-auto">
        {enabledBlocks.map(block => (
          <div key={block.id}>

            {/* ── Hero ── */}
            {block.type === 'hero' && (
              <div className="relative">
                <img src={block.content.heroImage} alt="" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h1 className="text-3xl font-bold text-white mb-2">{block.content.headline}</h1>
                  <p className="text-lg text-slate-300">{block.content.subheadline}</p>
                </div>
              </div>
            )}

            {/* ── Event details ── */}
            {block.type === 'event' && (
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  <span>{block.content.venueName} • {block.content.location}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Calendar className="w-5 h-5 text-orange-400" />
                  <span>{block.content.date}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Clock className="w-5 h-5 text-orange-400" />
                  <span>{block.content.time}</span>
                </div>
              </div>
            )}

            {/* ── Description ── */}
            {block.type === 'description' && (
              <div className="px-6 pb-6">
                <p className="text-slate-400 leading-relaxed">{block.content.text}</p>
              </div>
            )}

            {/* ── Game block ── */}
            {block.type === 'game' && (
              <div className="px-6 pb-6">
                <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-6">

                  {/* STEP 1a: Dice roll */}
                  {gameStep === 'roll' && gameType === 'dice' && (
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-6">
                        <Gift className="w-6 h-6 text-white" />
                        <span className="text-xl font-bold text-white">Roll to Win a Prize!</span>
                      </div>
                      <div className="flex justify-center mb-6">
                        <Dice value={diceValue} isRolling={isRolling} />
                      </div>
                      <button
                        onClick={playGame}
                        disabled={isRolling || hasPlayed}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                          isRolling || hasPlayed
                            ? 'bg-orange-300 text-white/70 cursor-not-allowed'
                            : 'bg-white text-orange-600 hover:bg-orange-50 shadow-lg'
                        }`}
                      >
                        {isRolling ? 'Rolling…' : '🎲 ROLL THE DICE'}
                      </button>
                      {gameError && <p className="text-white/90 text-sm mt-3">{gameError}</p>}
                    </div>
                  )}

                  {/* STEP 1b: Spin wheel */}
                  {gameStep === 'roll' && gameType === 'spin_wheel' && (
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Gift className="w-6 h-6 text-white" />
                        <span className="text-xl font-bold text-white">Spin to Win a Prize!</span>
                      </div>
                      <div className="mb-4">
                        <SpinWheel prizes={venuePrizes} targetRotation={spinRotation} isSpinning={isSpinning} />
                      </div>
                      {/* Legend */}
                      <div className="bg-white/10 rounded-xl p-3 mb-4">
                        <div className="flex flex-wrap gap-2 justify-center">
                          {buildWheelSegments(venuePrizes).map((seg, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-xs text-white">
                              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: seg.color }} />
                              <span>{seg.prize.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={playGame}
                        disabled={isSpinning || hasPlayed}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                          isSpinning || hasPlayed
                            ? 'bg-orange-300 text-white/70 cursor-not-allowed'
                            : 'bg-white text-orange-600 hover:bg-orange-50 shadow-lg'
                        }`}
                      >
                        {isSpinning ? 'Spinning…' : '🎡 SPIN THE WHEEL'}
                      </button>
                      {gameError && <p className="text-white/90 text-sm mt-3">{gameError}</p>}
                    </div>
                  )}

                  {/* STEP 2: Dynamic form + required promoter selection */}
                  {gameStep === 'form' && wonPrize && (
                    <div className="bg-white rounded-xl p-6">
                      <div className="text-center mb-4">
                        <span className="inline-block bg-orange-100 text-orange-600 text-sm font-bold px-4 py-2 rounded-full">
                          🎉 You won: {wonPrize.name}!
                        </span>
                      </div>
                      <p className="text-slate-600 text-center text-sm mb-4">
                        Enter your details to claim your prize
                      </p>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">
                            Select Promoter <span className="text-red-400 ml-1">*</span>
                          </label>
                          <select
                            value={selectedPromoter}
                            onChange={e => setSelectedPromoter(e.target.value)}
                            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                          >
                            <option value="">Select a promoter...</option>
                            {availablePromoters.map(p => <option key={p} value={p}>{p}</option>)}
                          </select>
                          {availablePromoters.length === 0 && (
                            <p className="text-xs text-red-500 mt-2">
                              No promoters are configured yet. Please ask venue staff to add promoters before claiming.
                            </p>
                          )}
                        </div>
                        {activeFormFields.map(field => (
                          <div key={field.id}>
                            <label className="block text-xs font-medium text-slate-500 mb-1">
                              {field.label}{field.is_required && <span className="text-red-400 ml-1">*</span>}
                            </label>
                            {renderFormField(field, formData[field.field_key] ?? '', v =>
                              setFormData(prev => ({ ...prev, [field.field_key]: v }))
                            )}
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={handleClaim}
                        disabled={!isFormValid() || availablePromoters.length === 0}
                        className={`w-full mt-4 py-4 font-bold rounded-xl transition-all ${
                          isFormValid() && availablePromoters.length > 0
                            ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Claim My Prize
                      </button>
                    </div>
                  )}

                  {/* STEP 3: Prize reveal */}
                  {gameStep === 'review' && wonPrize && (
                    <div className="bg-white rounded-xl p-6 text-center">
                      {/* Prize image */}
                      {wonPrize.image_url && (
                        <img
                          src={wonPrize.image_url}
                          alt={wonPrize.name}
                          className="w-24 h-24 rounded-2xl object-cover mx-auto mb-4 shadow-lg"
                        />
                      )}
                      {!wonPrize.image_url && (
                        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                          <Trophy className="w-8 h-8 text-orange-500" />
                        </div>
                      )}
                      <div className="mb-2">
                        <span className="inline-block bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full">
                          ✓ Prize Claimed!
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-slate-800 mt-3 mb-1">{wonPrize.name}</h2>
                      {wonPrize.description && (
                        <p className="text-slate-500 text-sm mb-4">{wonPrize.description}</p>
                      )}
                      <p className="text-slate-600 text-sm mb-4">
                        {gameBlock?.content.reviewPrompt || 'Show this to a staff member to claim your prize.'}
                      </p>

                      {/* CTA: Google review */}
                      {gameBlock?.content.reviewUrl && (
                        <a
                          href={gameBlock.content.reviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-3 mb-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl shadow-lg"
                        >
                          <Star className="w-5 h-5 fill-white" />
                          Leave a Review
                        </a>
                      )}

                      {/* CTA: Social quick links */}
                      {socialBlock && (
                        <div className="flex gap-2 mt-2 justify-center">
                          {socialBlock.content.instagram && (
                            <a
                              href={`https://instagram.com/${socialBlock.content.instagram.replace('@', '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-3 bg-slate-100 rounded-xl text-pink-500 hover:bg-pink-50"
                            >
                              <Instagram className="w-5 h-5" />
                            </a>
                          )}
                          {socialBlock.content.whatsapp && (
                            <a
                              href={`https://wa.me/${socialBlock.content.whatsapp.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-3 bg-slate-100 rounded-xl text-emerald-500 hover:bg-emerald-50"
                            >
                              <MessageCircle className="w-5 h-5" />
                            </a>
                          )}
                          {socialBlock.content.website && (
                            <a
                              href={`https://${socialBlock.content.website.replace(/^https?:\/\//, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-3 bg-slate-100 rounded-xl text-blue-500 hover:bg-blue-50"
                            >
                              <Globe className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* ── Social links ── */}
            {block.type === 'social' && (
              <div className="px-6 pb-6">
                <div className="grid grid-cols-4 gap-3">
                  {block.content.instagram && (
                    <a href={`https://instagram.com/${block.content.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-pink-400 hover:bg-slate-700 flex items-center justify-center">
                      <Instagram className="w-6 h-6" />
                    </a>
                  )}
                  {block.content.tiktok && (
                    <a href={`https://tiktok.com/${block.content.tiktok.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-white hover:bg-slate-700 flex items-center justify-center">
                      <Music2 className="w-6 h-6" />
                    </a>
                  )}
                  {block.content.whatsapp && (
                    <a href={`https://wa.me/${block.content.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-emerald-400 hover:bg-slate-700 flex items-center justify-center">
                      <MessageCircle className="w-6 h-6" />
                    </a>
                  )}
                  {block.content.website && (
                    <a href={`https://${block.content.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-blue-400 hover:bg-slate-700 flex items-center justify-center">
                      <Globe className="w-6 h-6" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* ── Contact ── */}
            {block.type === 'contact' && (
              <div className="px-6 pb-6 space-y-3">
                {block.content.phone && (
                  <a href={`tel:${block.content.phone}`} className="flex items-center gap-3 text-slate-400 hover:text-white">
                    <Phone className="w-5 h-5" />
                    {block.content.phone}
                  </a>
                )}
                {block.content.email && (
                  <a href={`mailto:${block.content.email}`} className="flex items-center gap-3 text-slate-400 hover:text-white">
                    <Mail className="w-5 h-5" />
                    {block.content.email}
                  </a>
                )}
              </div>
            )}

          </div>
        ))}

        {/* Footer */}
        <div className="p-6 text-center border-t border-slate-800">
          <p className="text-slate-500 text-sm">
            Powered by <span className="text-orange-400 font-medium">PromoterCard</span>
          </p>
        </div>
      </div>
    </div>
  );
}
