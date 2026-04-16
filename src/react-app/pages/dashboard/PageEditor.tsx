import { useState, useEffect, useRef } from "react";
import { loadPublishedPage, savePublishedPage } from "@/react-app/lib/promoterCardLocal";
import { useAuth } from "@/react-app/hooks/useAuth";
import {
  Save,
  Copy,
  Upload,
  Image,
  Type,
  Link2,
  Calendar,
  MapPin,
  Gift,
  Star,
  Instagram,
  Music2,
  MessageCircle,
  Globe,
  Phone,
  Mail,
  Clock,
  LayoutGrid,
  Smartphone,
  Monitor,
  ChevronDown,
  ChevronUp,
  GripVertical,
  Plus,
  Check,
  ExternalLink,
  Users,
  X,
} from "lucide-react";

interface BlockConfig {
  id: string;
  type: string;
  label: string;
  enabled: boolean;
  expanded: boolean;
  content: Record<string, string>;
}

// Prize structure matching O Beach Ibiza
const prizes = [
  { roll: 1, prize: "Free Shot", description: "Enjoy a complimentary shot at the bar!" },
  { roll: 2, prize: "50% Off Table Minimum", description: "50% off your table minimum spend" },
  { roll: 3, prize: "Free Entry", description: "Skip the queue with free entry!" },
  { roll: 4, prize: "2-for-1 Cocktails", description: "Buy one cocktail, get one free!" },
  { roll: 5, prize: "VIP Upgrade", description: "Upgrade to VIP for your next visit!" },
  { roll: 6, prize: "Free Bottle", description: "Win a free bottle of champagne!" },
];

// Dot positions for each dice face (1-6)
const diceDotsPositions: Record<number, { top: string; left: string }[]> = {
  1: [{ top: "50%", left: "50%" }],
  2: [{ top: "25%", left: "25%" }, { top: "75%", left: "75%" }],
  3: [{ top: "25%", left: "25%" }, { top: "50%", left: "50%" }, { top: "75%", left: "75%" }],
  4: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
  5: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "50%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
  6: [{ top: "25%", left: "25%" }, { top: "25%", left: "75%" }, { top: "50%", left: "25%" }, { top: "50%", left: "75%" }, { top: "75%", left: "25%" }, { top: "75%", left: "75%" }],
};

function PreviewDice({ value, isRolling, size = "normal" }: { value: number; isRolling: boolean; size?: "normal" | "small" }) {
  const dots = diceDotsPositions[value] || diceDotsPositions[1];
  const sizeClass = size === "small" ? "w-16 h-16" : "w-20 h-20";
  const dotSize = size === "small" ? "w-3 h-3" : "w-4 h-4";
  
  return (
    <div 
      className={`relative ${sizeClass} rounded-xl ${isRolling ? "animate-bounce" : ""}`}
      style={{
        background: "linear-gradient(145deg, #E8A54B 0%, #D4793A 100%)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 0 3px #B5622E",
        border: "2px solid #C66A35",
      }}
    >
      {dots.map((pos, i) => (
        <div
          key={i}
          className={`absolute ${dotSize} bg-white rounded-full`}
          style={{
            top: pos.top,
            left: pos.left,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  );
}

const initialBlocks: BlockConfig[] = [
  {
    id: "hero",
    type: "hero",
    label: "Hero Section",
    enabled: true,
    expanded: true,
    content: {
      headline: "Sunset Rooftop Sessions",
      subheadline: "Every Saturday • Rooftop Lounge",
      heroImage: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800",
    },
  },
  {
    id: "event",
    type: "event",
    label: "Event Details",
    enabled: true,
    expanded: false,
    content: {
      venueName: "Azure Beach Club",
      date: "Every Saturday",
      time: "6PM - 2AM",
      location: "Ibiza, Spain",
    },
  },
  {
    id: "description",
    type: "description",
    label: "Description",
    enabled: true,
    expanded: false,
    content: {
      text: "Join us for an unforgettable experience with music, cocktails, and stunning views.",
    },
  },
  {
    id: "game",
    type: "game",
    label: "Prize Game",
    enabled: true,
    expanded: false,
    content: {
      reviewUrl: "https://g.page/review/yourpage",
      reviewPrompt: "Leave a review and mention your server's name!",
    },
  },
  {
    id: "social",
    type: "social",
    label: "Social Links",
    enabled: true,
    expanded: false,
    content: {
      instagram: "@azurebeachclub",
      tiktok: "@azurebeach",
      whatsapp: "+34123456789",
      website: "azurebeachclub.com",
    },
  },
  {
    id: "contact",
    type: "contact",
    label: "Contact Info",
    enabled: true,
    expanded: false,
    content: {
      phone: "+34 123 456 789",
      email: "info@azurebeachclub.com",
    },
  },
];

const blockIcons: Record<string, React.ElementType> = {
  hero: Image,
  event: Calendar,
  description: Type,
  game: Gift,
  social: Link2,
  gallery: LayoutGrid,
  contact: Phone,
};

export default function PageEditor() {
  const { venue } = useAuth();
  const [blocks, setBlocks] = useState<BlockConfig[]>(initialBlocks);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("mobile");
  const [hasChanges, setHasChanges] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [pageSlug, setPageSlug] = useState("azure-beach");
  
  // Game state for preview
  const [isRolling, setIsRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(3);
  const [gameResult, setGameResult] = useState<number | null>(null);
  const [gameStep, setGameStep] = useState<"roll" | "form" | "review">("roll");
  const [hasPlayed, setHasPlayed] = useState(false);
  
  // Promoters management
  const [promoters, setPromoters] = useState<string[]>([]);
  const [newPromoterName, setNewPromoterName] = useState("");
  
  // Image upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRolling) {
      interval = setInterval(() => {
        setDiceValue(Math.floor(Math.random() * 6) + 1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRolling]);

  useEffect(() => {
    const saved = loadPublishedPage(pageSlug);
    if (saved) {
      setBlocks(
        saved.blocks.map((b) => ({
          ...b,
          expanded: b.expanded ?? false,
          label: b.label || b.type,
        }))
      );
      setPromoters(saved.promoters ?? []);
      setHasChanges(false);
    } else {
      setBlocks(initialBlocks);
      setPromoters([]);
      setHasChanges(false);
    }
  }, [pageSlug]);

  const toggleBlock = (id: string) => {
    setBlocks(blocks.map((b) => (b.id === id ? { ...b, enabled: !b.enabled } : b)));
    setHasChanges(true);
  };

  const toggleExpanded = (id: string) => {
    setBlocks(blocks.map((b) => (b.id === id ? { ...b, expanded: !b.expanded } : b)));
  };

  const updateContent = (id: string, key: string, value: string) => {
    setBlocks(
      blocks.map((b) =>
        b.id === id ? { ...b, content: { ...b.content, [key]: value } } : b
      )
    );
    setHasChanges(true);
  };

  const handleSave = async () => {
    if (publishing) return;

    setPublishing(true);
    setSaveError(null);

    try {
      const heroBlock = blocks.find((b) => b.id === "hero");
      const title = heroBlock?.content.headline || pageSlug;
      savePublishedPage({ slug: pageSlug, title, blocks, promoters, venue_id: venue?.id });
      setSaved(true);
      setHasChanges(false);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error("Publish failed:", err);
      setSaveError("Publish failed. Please try again.");
    } finally {
      setPublishing(false);
    }
  };

  const rollDice = () => {
    if (isRolling || hasPlayed) return;
    
    setIsRolling(true);
    setGameResult(null);

    setTimeout(() => {
      const finalResult = Math.floor(Math.random() * 6) + 1;
      setGameResult(finalResult);
      setDiceValue(finalResult);
      setIsRolling(false);
      setHasPlayed(true);
      
      setTimeout(() => {
        setGameStep("form");
      }, 800);
    }, 2000);
  };

  const resetGame = () => {
    setGameStep("roll");
    setGameResult(null);
    setHasPlayed(false);
    setDiceValue(3);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        updateContent("hero", "heroImage", result);
      }
      setUploadingImage(false);
    };
    reader.onerror = () => {
      console.error("Upload failed");
      setUploadingImage(false);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const enabledBlocks = blocks.filter((b) => b.enabled);
  const gameBlock = blocks.find(b => b.id === "game");
  const wonPrize = gameResult ? { prize: gameBlock?.content[`prize${gameResult}`] || prizes[gameResult - 1].prize } : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 h-[calc(100vh-2rem)] flex flex-col">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-6">
          {saveError && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
              {saveError}
            </div>
          )}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">
                Landing Page Editor
              </h1>
              <p className="text-slate-500 mt-1">Customize your landing page content</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
                <Copy className="w-4 h-4" />
                <span className="hidden sm:inline">Duplicate</span>
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges && !publishing}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg ${
                  saved
                    ? "bg-emerald-500 text-white"
                    : hasChanges || publishing
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/25 hover:opacity-90"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                }`}
              >
                {saved ? (
                  <>
                    <Check className="w-4 h-4" />
                    Published!
                  </>
                ) : publishing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Publish
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* URL Slug Input */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Page URL
            </label>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2.5 text-sm text-slate-500">
                <Globe className="w-4 h-4 mr-2" />
                promotercard.com/
              </div>
              <input
                type="text"
                value={pageSlug}
                onChange={(e) => {
                  setPageSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                  setHasChanges(true);
                }}
                placeholder="your-page-name"
                className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <a 
                href={`/${pageSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-2.5 text-sm text-orange-500 hover:text-orange-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Preview
              </a>
            </div>
          </div>
          
          {/* Promoters Management */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-orange-500" />
              <label className="text-sm font-medium text-slate-700">
                Your Promoters
              </label>
              <span className="text-xs text-slate-400">
                (Visitors will select who referred them)
              </span>
            </div>
            
            {/* Promoter list */}
            {promoters.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {promoters.map((promoter, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-lg px-3 py-1.5"
                  >
                    <span className="text-sm text-slate-700">{promoter}</span>
                    <button
                      onClick={() => {
                        setPromoters(promoters.filter((_, i) => i !== index));
                        setHasChanges(true);
                      }}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Add new promoter */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newPromoterName}
                onChange={(e) => setNewPromoterName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newPromoterName.trim()) {
                    setPromoters([...promoters, newPromoterName.trim()]);
                    setNewPromoterName("");
                    setHasChanges(true);
                  }
                }}
                placeholder="Enter promoter name..."
                className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <button
                onClick={() => {
                  if (newPromoterName.trim()) {
                    setPromoters([...promoters, newPromoterName.trim()]);
                    setNewPromoterName("");
                    setHasChanges(true);
                  }
                }}
                disabled={!newPromoterName.trim()}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Hidden file input for image upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />

        {/* Main content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
          {/* Editor panel */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col min-h-0 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Page Blocks</h2>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-orange-500 hover:text-orange-600 transition-colors font-medium">
                <Plus className="w-4 h-4" />
                Add Block
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {blocks.map((block) => {
                const Icon = blockIcons[block.type] || Type;
                return (
                  <div
                    key={block.id}
                    className={`rounded-xl border transition-all ${
                      block.enabled
                        ? "bg-white border-slate-200 shadow-sm"
                        : "bg-slate-50 border-slate-100 opacity-60"
                    }`}
                  >
                    {/* Block header */}
                    <div className="flex items-center gap-3 p-4">
                      <GripVertical className="w-4 h-4 text-slate-300 cursor-grab" />
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          block.enabled
                            ? "bg-gradient-to-br from-orange-100 to-amber-50"
                            : "bg-slate-100"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${block.enabled ? "text-orange-500" : "text-slate-400"}`}
                        />
                      </div>
                      <span className={`flex-1 font-medium ${block.enabled ? "text-slate-800" : "text-slate-400"}`}>
                        {block.label}
                      </span>
                      <button
                        onClick={() => toggleBlock(block.id)}
                        className={`w-10 h-6 rounded-full transition-colors relative ${
                          block.enabled ? "bg-orange-500" : "bg-slate-200"
                        }`}
                      >
                        <span
                          className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                            block.enabled ? "left-5" : "left-1"
                          }`}
                        />
                      </button>
                      {block.enabled && (
                        <button
                          onClick={() => toggleExpanded(block.id)}
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          {block.expanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Block content editor */}
                    {block.enabled && block.expanded && (
                      <div className="px-4 pb-4 pt-0 space-y-3 border-t border-slate-100 mt-0 pt-4">
                        {Object.entries(block.content).map(([key, value]) => (
                          <div key={key}>
                            <label className="block text-xs font-medium text-slate-500 mb-1.5 capitalize">
                              {key.replace(/([A-Z])/g, " $1").replace(/(\d)/g, " $1").trim()}
                            </label>
                            {key === "text" || key === "promptText" || key === "reviewPrompt" ? (
                              <textarea
                                value={value}
                                onChange={(e) => updateContent(block.id, key, e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                              />
                            ) : key === "heroImage" ? (
                              <div className="space-y-2">
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={value}
                                    onChange={(e) => updateContent(block.id, key, e.target.value)}
                                    placeholder="Image URL or upload below"
                                    className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                  />
                                </div>
                                <button
                                  onClick={() => fileInputRef.current?.click()}
                                  disabled={uploadingImage}
                                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-dashed border-orange-200 rounded-lg text-orange-600 hover:border-orange-400 hover:bg-orange-100/50 transition-all"
                                >
                                  <Upload className="w-4 h-4" />
                                  {uploadingImage ? "Uploading..." : "Upload Image"}
                                </button>
                                {value && (
                                  <div className="relative w-full h-24 rounded-lg overflow-hidden">
                                    <img src={value} alt="Preview" className="w-full h-full object-cover" />
                                  </div>
                                )}
                              </div>
                            ) : (
                              <input
                                type="text"
                                value={value}
                                onChange={(e) => updateContent(block.id, key, e.target.value)}
                                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preview panel */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col min-h-0 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="font-semibold text-slate-800">Live Preview</h2>
                {hasPlayed && (
                  <button
                    onClick={resetGame}
                    className="text-xs text-orange-500 hover:text-orange-600 underline"
                  >
                    Reset Game
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode("mobile")}
                  className={`p-2 rounded-md transition-colors ${
                    previewMode === "mobile"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPreviewMode("desktop")}
                  className={`p-2 rounded-md transition-colors ${
                    previewMode === "desktop"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 flex items-start justify-center bg-gradient-to-br from-slate-100 to-slate-50">
              <div
                className={`bg-slate-900 rounded-3xl shadow-2xl transition-all duration-300 overflow-hidden ${
                  previewMode === "mobile"
                    ? "w-[320px] min-h-[600px]"
                    : "w-full max-w-2xl min-h-[500px]"
                }`}
                style={{
                  border: previewMode === "mobile" ? "8px solid #1e293b" : "none",
                }}
              >
                {/* Preview content */}
                <div className="overflow-y-auto">
                  {enabledBlocks.map((block) => (
                    <div key={block.id}>
                      {block.type === "hero" && (
                        <div className="relative">
                          <img
                            src={block.content.heroImage}
                            alt=""
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <h1 className="text-xl font-bold text-white mb-1">
                              {block.content.headline}
                            </h1>
                            <p className="text-sm text-slate-300">{block.content.subheadline}</p>
                          </div>
                        </div>
                      )}

                      {block.type === "event" && (
                        <div className="p-4 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-slate-300">
                            <MapPin className="w-4 h-4 text-orange-400" />
                            {block.content.venueName} • {block.content.location}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-300">
                            <Calendar className="w-4 h-4 text-orange-400" />
                            {block.content.date}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-300">
                            <Clock className="w-4 h-4 text-orange-400" />
                            {block.content.time}
                          </div>
                        </div>
                      )}

                      {block.type === "description" && (
                        <div className="px-4 pb-4">
                          <p className="text-sm text-slate-400 leading-relaxed">
                            {block.content.text}
                          </p>
                        </div>
                      )}

                      {block.type === "game" && (
                        <div className="px-4 pb-4">
                          <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl p-4">
                            {gameStep === "roll" && (
                              <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-4">
                                  <Gift className="w-5 h-5 text-white" />
                                  <span className="font-semibold text-white">Roll to Win!</span>
                                </div>
                                <div className="flex justify-center mb-4">
                                  <PreviewDice value={diceValue} isRolling={isRolling} size="small" />
                                </div>
                                <button
                                  onClick={rollDice}
                                  disabled={isRolling}
                                  className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all ${
                                    isRolling
                                      ? "bg-orange-300 text-white/70 cursor-not-allowed"
                                      : "bg-white text-orange-600 hover:bg-orange-50"
                                  }`}
                                >
                                  {isRolling ? "Rolling..." : "ROLL THE DICE"}
                                </button>
                              </div>
                            )}

                            {gameStep === "form" && wonPrize && (
                              <div className="bg-white rounded-lg p-4">
                                <div className="text-center mb-3">
                                  <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">
                                    🎉 You won: {wonPrize.prize}
                                  </span>
                                </div>
                                <input
                                  type="text"
                                  placeholder="Your Name"
                                  className="w-full px-3 py-2 mb-2 border border-slate-200 rounded-lg text-sm"
                                />
                                <input
                                  type="email"
                                  placeholder="Your Email"
                                  className="w-full px-3 py-2 mb-3 border border-slate-200 rounded-lg text-sm"
                                />
                                <button
                                  onClick={() => setGameStep("review")}
                                  className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg text-sm"
                                >
                                  Claim Prize
                                </button>
                              </div>
                            )}

                            {gameStep === "review" && wonPrize && (
                              <div className="bg-white rounded-lg p-4 text-center">
                                <div className="mb-3">
                                  <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">
                                    🎉 {wonPrize.prize}
                                  </span>
                                </div>
                                <p className="text-slate-600 text-xs mb-3">
                                  {block.content.reviewPrompt}
                                </p>
                                <a
                                  href={block.content.reviewUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg text-sm"
                                >
                                  <Star className="w-4 h-4 fill-white" />
                                  Leave a Review
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {block.type === "social" && (
                        <div className="px-4 pb-4">
                          <div className="grid grid-cols-4 gap-2">
                            {block.content.instagram && (
                              <button className="p-3 bg-slate-800 rounded-xl text-pink-400 hover:bg-slate-700 transition-colors">
                                <Instagram className="w-5 h-5 mx-auto" />
                              </button>
                            )}
                            {block.content.tiktok && (
                              <button className="p-3 bg-slate-800 rounded-xl text-white hover:bg-slate-700 transition-colors">
                                <Music2 className="w-5 h-5 mx-auto" />
                              </button>
                            )}
                            {block.content.whatsapp && (
                              <button className="p-3 bg-slate-800 rounded-xl text-emerald-400 hover:bg-slate-700 transition-colors">
                                <MessageCircle className="w-5 h-5 mx-auto" />
                              </button>
                            )}
                            {block.content.website && (
                              <button className="p-3 bg-slate-800 rounded-xl text-blue-400 hover:bg-slate-700 transition-colors">
                                <Globe className="w-5 h-5 mx-auto" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {block.type === "contact" && (
                        <div className="px-4 pb-4 space-y-2">
                          {block.content.phone && (
                            <div className="flex items-center gap-2 text-sm text-slate-400">
                              <Phone className="w-4 h-4" />
                              {block.content.phone}
                            </div>
                          )}
                          {block.content.email && (
                            <div className="flex items-center gap-2 text-sm text-slate-400">
                              <Mail className="w-4 h-4" />
                              {block.content.email}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
