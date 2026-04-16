import { useState, useEffect, useRef } from 'react';
import { Gamepad2, Gift, Save, Check, Upload, X, Dice1, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '@/react-app/hooks/useAuth';
import {
  getVenuePrizes,
  setVenuePrizes,
  getVenueGameConfig,
  setVenueGameConfig,
  selectWeightedPrize,
  type PrizeConfig,
  type GameConfig,
} from '@/react-app/lib/promoterCardLocal';

const SEGMENT_COLORS = ['#f97316', '#8b5cf6', '#14b8a6', '#ec4899', '#eab308', '#3b82f6'];
const MAX_IMAGE_BYTES = 200 * 1024; // 200 KB max per prize image

interface DemoWheelSegment {
  prize: PrizeConfig;
  startAngle: number;
  endAngle: number;
  color: string;
}

function buildDemoWheelSegments(prizes: PrizeConfig[]): DemoWheelSegment[] {
  const eligible = prizes.filter(p => p.is_active && (p.max_wins === 0 || p.current_wins < p.max_wins));
  const total = eligible.reduce((sum, prize) => sum + prize.probability_weight, 0);
  let cumulative = 0;
  return eligible.map((prize, index) => {
    const angle = total > 0 ? (prize.probability_weight / total) * 360 : 360 / eligible.length;
    const segment: DemoWheelSegment = {
      prize,
      startAngle: cumulative,
      endAngle: cumulative + angle,
      color: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
    };
    cumulative += angle;
    return segment;
  });
}

function calculateDemoSpinRotation(segments: DemoWheelSegment[], winningPrizeId: number): number {
  const segment = segments.find(s => s.prize.id === winningPrizeId);
  if (!segment) return 360 * 5;
  const center = (segment.startAngle + segment.endAngle) / 2;
  return 360 * 5 + center;
}

function PrizeCard({
  prize,
  index,
  onChange,
}: {
  prize: PrizeConfig;
  index: number;
  onChange: (updates: Partial<PrizeConfig>) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [expanded, setExpanded] = useState(index === 0);
  const [uploading, setUploading] = useState(false);
  const color = SEGMENT_COLORS[index % SEGMENT_COLORS.length];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      alert('Image too large. Please use an image under 200 KB.');
      e.target.value = '';
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      onChange({ image_url: reader.result as string });
      setUploading(false);
    };
    reader.onerror = () => setUploading(false);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={`rounded-2xl border transition-all ${prize.is_active ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
      {/* Card header */}
      <div className="flex items-center gap-3 p-4">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md" style={{ background: color }}>
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-semibold truncate ${prize.is_active ? 'text-slate-800' : 'text-slate-400'}`}>
            {prize.name || `Prize ${index + 1}`}
          </p>
          <p className="text-xs text-slate-400">Weight: {prize.probability_weight} · Max wins: {prize.max_wins === 0 ? '∞' : prize.max_wins}</p>
        </div>
        <button
          onClick={() => onChange({ is_active: !prize.is_active })}
          className={`w-11 h-6 rounded-full relative transition-colors flex-shrink-0 ${prize.is_active ? 'bg-orange-500' : 'bg-slate-200'}`}
        >
          <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${prize.is_active ? 'left-6' : 'left-1'}`} />
        </button>
        <button onClick={() => setExpanded(!expanded)} className="p-1 text-slate-400 hover:text-slate-600">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded editor */}
      {expanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-slate-100 pt-4">
          {/* Image upload */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-2">Prize Image (max 200 KB)</label>
            <div className="flex gap-3 items-start">
              {prize.image_url ? (
                <div className="relative w-20 h-20 flex-shrink-0">
                  <img src={prize.image_url} alt="" className="w-20 h-20 rounded-xl object-cover border border-slate-200" />
                  <button
                    onClick={() => onChange({ image_url: null })}
                    className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center shadow"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-1 text-slate-400 hover:border-orange-300 hover:text-orange-400 transition-colors flex-shrink-0"
                >
                  {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                  <span className="text-xs">{uploading ? 'Uploading' : 'Upload'}</span>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleImageUpload} />
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={prize.name}
                  onChange={e => onChange({ name: e.target.value })}
                  placeholder="Prize name"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  value={prize.description}
                  onChange={e => onChange({ description: e.target.value })}
                  placeholder="Short description"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Probability weight */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-slate-500">Win Probability Weight</label>
              <span className="text-xs font-bold text-orange-500">{prize.probability_weight}</span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              value={prize.probability_weight}
              onChange={e => onChange({ probability_weight: Number(e.target.value) })}
              className="w-full accent-orange-500"
            />
            <p className="text-xs text-slate-400 mt-1">Higher = more likely to be selected (relative to other prizes)</p>
          </div>

          {/* Max wins */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Max Wins (0 = unlimited)</label>
            <input
              type="number"
              min={0}
              value={prize.max_wins}
              onChange={e => onChange({ max_wins: Math.max(0, Number(e.target.value)) })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {prize.max_wins > 0 && (
              <p className="text-xs text-slate-400 mt-1">Current wins: {prize.current_wins} / {prize.max_wins}</p>
            )}
          </div>

          {/* Reset wins */}
          {prize.current_wins > 0 && (
            <button
              onClick={() => onChange({ current_wins: 0 })}
              className="text-xs text-orange-500 hover:text-orange-600 underline"
            >
              Reset win count to 0
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function GamesPage() {
  const { venue } = useAuth();
  const [prizes, setPrizes] = useState<PrizeConfig[]>([]);
  const [gameConfig, setGameConfigState] = useState<GameConfig>({ game_type: 'dice' });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [demoError, setDemoError] = useState<string | null>(null);

  // Demo states (customer experience preview)
  const [demoDiceValue, setDemoDiceValue] = useState(3);
  const [demoDiceRolling, setDemoDiceRolling] = useState(false);
  const [demoDicePrize, setDemoDicePrize] = useState<PrizeConfig | null>(null);
  const [demoSpinRotation, setDemoSpinRotation] = useState(0);
  const [demoSpinSpinning, setDemoSpinSpinning] = useState(false);
  const [demoSpinPrize, setDemoSpinPrize] = useState<PrizeConfig | null>(null);

  useEffect(() => {
    if (!venue) return;
    setPrizes(getVenuePrizes(venue.id));
    setGameConfigState(getVenueGameConfig(venue.id));
  }, [venue]);

  const updatePrize = (id: number, updates: Partial<PrizeConfig>) => {
    setPrizes(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const handleSave = () => {
    if (!venue || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      setVenuePrizes(venue.id, prizes);
      setVenueGameConfig(venue.id, gameConfig);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error("Save failed:", err);
      setSaveError("Could not save game settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Compute total weight for percentage display
  const activePrizes = prizes.filter(p => p.is_active);
  const totalWeight = activePrizes.reduce((s, p) => s + p.probability_weight, 0);
  const demoSegments = buildDemoWheelSegments(prizes);

  const runDiceDemo = () => {
    if (demoDiceRolling || !prizes.length) return;
    setDemoError(null);
    const selectedPrize = selectWeightedPrize(prizes);
    if (!selectedPrize) {
      setDemoError('No active prizes available. Enable at least one prize to run the demo.');
      return;
    }

    setDemoDiceRolling(true);
    setDemoDicePrize(null);

    const rollInterval = setInterval(() => {
      setDemoDiceValue(Math.floor(Math.random() * 6) + 1);
    }, 120);

    setTimeout(() => {
      clearInterval(rollInterval);
      const eligible = prizes.filter(p => p.is_active && (p.max_wins === 0 || p.current_wins < p.max_wins));
      const faceIndex = Math.min(eligible.findIndex(p => p.id === selectedPrize.id), 5);
      const finalFace = faceIndex >= 0 ? faceIndex + 1 : Math.floor(Math.random() * 6) + 1;
      setDemoDiceValue(finalFace);
      setDemoDicePrize(selectedPrize);
      setDemoDiceRolling(false);
    }, 2000);
  };

  const runSpinDemo = () => {
    if (demoSpinSpinning || !prizes.length) return;
    setDemoError(null);
    const selectedPrize = selectWeightedPrize(prizes);
    if (!selectedPrize) {
      setDemoError('No active prizes available. Enable at least one prize to run the demo.');
      return;
    }
    if (!demoSegments.length) {
      setDemoError('Spin Wheel demo needs active prizes.');
      return;
    }

    setDemoSpinSpinning(true);
    setDemoSpinPrize(null);
    const rotation = calculateDemoSpinRotation(demoSegments, selectedPrize.id);
    setDemoSpinRotation(rotation);

    setTimeout(() => {
      setDemoSpinSpinning(false);
      setDemoSpinPrize(selectedPrize);
    }, 4300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        {saveError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {saveError}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Games & Prizes</h1>
            <p className="text-slate-500 mt-1">Configure your game type and up to 6 prizes</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg ${
              saved
                ? 'bg-emerald-500 text-white'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/25 hover:opacity-90'
            }`}
          >
            {saved ? <Check className="w-4 h-4" /> : saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saved ? 'Saved!' : saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          <div className="xl:col-span-2 space-y-6">
            {/* Game type selector */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="font-semibold text-slate-800 mb-1">Game Type</h2>
              <p className="text-sm text-slate-500 mb-4">Choose how customers play to reveal their prize</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setGameConfigState({ game_type: 'dice' })}
                  className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all ${
                    gameConfig.game_type === 'dice'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${gameConfig.game_type === 'dice' ? 'bg-orange-500' : 'bg-slate-100'}`}>
                    <Dice1 className={`w-6 h-6 ${gameConfig.game_type === 'dice' ? 'text-white' : 'text-slate-500'}`} />
                  </div>
                  <div className="text-center">
                    <p className={`font-semibold ${gameConfig.game_type === 'dice' ? 'text-orange-600' : 'text-slate-700'}`}>Dice Roll</p>
                    <p className="text-xs text-slate-500 mt-0.5">Roll a dice to win a prize</p>
                  </div>
                </button>

                <button
                  onClick={() => setGameConfigState({ game_type: 'spin_wheel' })}
                  className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all ${
                    gameConfig.game_type === 'spin_wheel'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${gameConfig.game_type === 'spin_wheel' ? 'bg-orange-500' : 'bg-slate-100'}`}>
                    <Gamepad2 className={`w-6 h-6 ${gameConfig.game_type === 'spin_wheel' ? 'text-white' : 'text-slate-500'}`} />
                  </div>
                  <div className="text-center">
                    <p className={`font-semibold ${gameConfig.game_type === 'spin_wheel' ? 'text-orange-600' : 'text-slate-700'}`}>Spin Wheel</p>
                    <p className="text-xs text-slate-500 mt-0.5">Spin the wheel to win a prize</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Prize overview bar */}
            {activePrizes.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Gift className="w-4 h-4 text-amber-500" />
                  <h2 className="font-semibold text-slate-800">Prize Probability Preview</h2>
                  <span className="ml-auto text-xs text-slate-400">{activePrizes.length} active prize{activePrizes.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex h-6 rounded-full overflow-hidden gap-0.5">
                  {activePrizes.map((p) => (
                    <div
                      key={p.id}
                      className="h-full transition-all"
                      style={{
                        width: `${totalWeight > 0 ? (p.probability_weight / totalWeight) * 100 : 100 / activePrizes.length}%`,
                        backgroundColor: SEGMENT_COLORS[prizes.findIndex(pr => pr.id === p.id) % SEGMENT_COLORS.length],
                        minWidth: '4px',
                      }}
                      title={`${p.name}: ${totalWeight > 0 ? Math.round((p.probability_weight / totalWeight) * 100) : Math.round(100 / activePrizes.length)}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-3">
                  {activePrizes.map((p) => {
                    const idx = prizes.findIndex(pr => pr.id === p.id);
                    const pct = totalWeight > 0 ? Math.round((p.probability_weight / totalWeight) * 100) : Math.round(100 / activePrizes.length);
                    return (
                      <div key={p.id} className="flex items-center gap-1.5 text-xs text-slate-600">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SEGMENT_COLORS[idx % SEGMENT_COLORS.length] }} />
                        <span>{p.name}</span>
                        <span className="text-slate-400">~{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Prize cards */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="font-semibold text-slate-800">Configure Prizes</h2>
                <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Up to 6 prizes</span>
              </div>
              <div className="space-y-3">
                {prizes.map((prize, index) => (
                  <PrizeCard
                    key={prize.id}
                    prize={prize}
                    index={index}
                    onChange={(updates) => updatePrize(prize.id, updates)}
                  />
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <h3 className="font-semibold text-amber-800 mb-2">How prize probability works</h3>
              <ul className="space-y-1 text-sm text-amber-700">
                <li>• Each prize has a <strong>weight</strong> — higher weight = more likely to be won</li>
                <li>• Weights are relative: weight 30 is 3× more likely than weight 10</li>
                <li>• <strong>Max wins</strong> limits how many times a prize can be claimed (0 = unlimited)</li>
                <li>• When a prize reaches its max wins limit, it is automatically skipped</li>
                <li>• Inactive prizes never appear in the game</li>
              </ul>
            </div>
          </div>

          {/* Right layout demo panel */}
          <div className="xl:sticky xl:top-6">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-2">
                <Gamepad2 className="w-5 h-5 text-orange-500" />
                <h2 className="font-semibold text-slate-800">Customer Demo Play</h2>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                Preview for selected game type: <span className="font-semibold text-slate-700">{gameConfig.game_type === 'dice' ? 'Dice Roll' : 'Spin Wheel'}</span>
              </p>
              {demoError && (
                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {demoError}
                </div>
              )}

              {gameConfig.game_type === 'dice' ? (
                <div className="rounded-xl border border-slate-200 p-4 bg-gradient-to-br from-orange-50 to-amber-50">
                  <div className="flex items-center gap-2 mb-3">
                    <Dice1 className="w-4 h-4 text-orange-500" />
                    <h3 className="font-semibold text-slate-800">Dice Roll Demo</h3>
                  </div>
                  <div className="flex items-center justify-center mb-4">
                    <div className={`relative w-20 h-20 rounded-xl ${demoDiceRolling ? 'animate-bounce' : ''}`} style={{ background: 'linear-gradient(145deg, #E8A54B 0%, #D4793A 100%)', border: '2px solid #C66A35' }}>
                      {Array.from({ length: demoDiceValue }).map((_, i) => (
                        <div key={i} className="absolute w-3.5 h-3.5 bg-white rounded-full" style={{ top: `${20 + (i % 3) * 30}%`, left: `${20 + (Math.floor(i / 3) % 3) * 30}%`, transform: 'translate(-50%, -50%)' }} />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={runDiceDemo}
                    disabled={demoDiceRolling}
                    className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all ${
                      demoDiceRolling
                        ? 'bg-orange-200 text-orange-700 cursor-not-allowed'
                        : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:opacity-90'
                    }`}
                  >
                    {demoDiceRolling ? 'Rolling...' : 'Run Dice Demo'}
                  </button>
                  {demoDicePrize && (
                    <p className="text-sm text-slate-700 mt-3">
                      Demo result: <span className="font-semibold text-orange-600">{demoDicePrize.name}</span>
                    </p>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 p-4 bg-gradient-to-br from-violet-50 to-cyan-50">
                  <div className="flex items-center gap-2 mb-3">
                    <Gamepad2 className="w-4 h-4 text-violet-500" />
                    <h3 className="font-semibold text-slate-800">Spin Wheel Demo</h3>
                  </div>
                  <div className="flex justify-center mb-4">
                    <div className="relative w-44 h-44 flex items-center justify-center">
                      <div className="absolute top-1 left-1/2 -translate-x-1/2 z-20" style={{ width: 0, height: 0, borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: '18px solid #ffffff' }} />
                      <div
                        className="w-44 h-44 rounded-full border-4 border-white shadow-xl"
                        style={{
                          background: demoSegments.length
                            ? `conic-gradient(${demoSegments.map(s => `${s.color} ${s.startAngle}deg ${s.endAngle}deg`).join(', ')})`
                            : 'conic-gradient(#f97316 0deg 360deg)',
                          transform: `rotate(${demoSpinRotation}deg)`,
                          transition: demoSpinSpinning ? 'transform 4s cubic-bezier(0.05, 0.8, 0.3, 1)' : 'none',
                        }}
                      />
                      <div className="absolute w-6 h-6 rounded-full bg-white border-2 border-slate-100 shadow" />
                    </div>
                  </div>
                  <button
                    onClick={runSpinDemo}
                    disabled={demoSpinSpinning}
                    className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all ${
                      demoSpinSpinning
                        ? 'bg-violet-200 text-violet-700 cursor-not-allowed'
                        : 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:opacity-90'
                    }`}
                  >
                    {demoSpinSpinning ? 'Spinning...' : 'Run Spin Demo'}
                  </button>
                  {demoSpinPrize && (
                    <p className="text-sm text-slate-700 mt-3">
                      Demo result: <span className="font-semibold text-violet-600">{demoSpinPrize.name}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
