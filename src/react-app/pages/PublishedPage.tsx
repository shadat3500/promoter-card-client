import { useState, useEffect } from "react";
import { useParams } from "react-router";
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
} from "lucide-react";

interface BlockConfig {
  id: string;
  type: string;
  label: string;
  enabled: boolean;
  content: Record<string, string>;
}

interface PageData {
  slug: string;
  title: string;
  blocks: BlockConfig[];
  promoters: string[];
}

// Dot positions for each dice face (1-6)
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
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 0 4px #B5622E",
        border: "3px solid #C66A35",
      }}
    >
      {dots.map((pos, i) => (
        <div
          key={i}
          className="absolute w-5 h-5 bg-white rounded-full"
          style={{
            top: pos.top,
            left: pos.left,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  );
}

export default function PublishedPage() {
  const { slug } = useParams<{ slug: string }>();
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Game state
  const [isRolling, setIsRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(3);
  const [gameResult, setGameResult] = useState<number | null>(null);
  const [gameStep, setGameStep] = useState<"promoter" | "roll" | "form" | "review">("promoter");
  const [hasPlayed, setHasPlayed] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [selectedPromoter, setSelectedPromoter] = useState("");

  useEffect(() => {
    async function fetchPage() {
      try {
        const res = await fetch(`/api/pages/${slug}`);
        if (!res.ok) {
          setError("Page not found");
          return;
        }
        const data = await res.json();
        setPageData(data);
        
        // Auto-skip promoter step if no promoters configured
        if (!data.promoters || data.promoters.length === 0) {
          setGameStep("roll");
        }
      } catch {
        setError("Failed to load page");
      } finally {
        setLoading(false);
      }
    }
    
    if (slug) {
      fetchPage();
    }
  }, [slug]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRolling) {
      interval = setInterval(() => {
        setDiceValue(Math.floor(Math.random() * 6) + 1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRolling]);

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

  const enabledBlocks = pageData.blocks.filter((b) => b.enabled);
  const gameBlock = enabledBlocks.find(b => b.type === "game");
  const wonPrize = gameResult && gameBlock ? { 
    prize: gameBlock.content[`prize${gameResult}`] || `Prize ${gameResult}` 
  } : null;

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-lg mx-auto">
        {enabledBlocks.map((block) => (
          <div key={block.id}>
            {block.type === "hero" && (
              <div className="relative">
                <img
                  src={block.content.heroImage}
                  alt=""
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h1 className="text-3xl font-bold text-white mb-2">
                    {block.content.headline}
                  </h1>
                  <p className="text-lg text-slate-300">{block.content.subheadline}</p>
                </div>
              </div>
            )}

            {block.type === "event" && (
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

            {block.type === "description" && (
              <div className="px-6 pb-6">
                <p className="text-slate-400 leading-relaxed">
                  {block.content.text}
                </p>
              </div>
            )}

            {block.type === "game" && (
              <div className="px-6 pb-6">
                <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-6">
                  {gameStep === "promoter" && pageData.promoters && pageData.promoters.length > 0 && (
                    <div className="bg-white rounded-xl p-6">
                      <p className="text-slate-700 font-medium text-center mb-4">
                        Who sent you here?
                      </p>
                      <select
                        value={selectedPromoter}
                        onChange={(e) => setSelectedPromoter(e.target.value)}
                        className="w-full px-4 py-3 mb-4 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                      >
                        <option value="">Select a promoter...</option>
                        {pageData.promoters.map((promoter) => (
                          <option key={promoter} value={promoter}>{promoter}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => {
                          if (selectedPromoter) {
                            // Track the promoter selection
                            fetch("/api/promoter-clicks", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                landing_page_slug: slug,
                                promoter_name: selectedPromoter,
                              }),
                            });
                          }
                          setGameStep("roll");
                        }}
                        className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl shadow-lg"
                      >
                        {selectedPromoter ? "Continue" : "Skip"}
                      </button>
                    </div>
                  )}



                  {gameStep === "roll" && (
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-6">
                        <Gift className="w-6 h-6 text-white" />
                        <span className="text-xl font-bold text-white">Roll to Win a Prize!</span>
                      </div>
                      <div className="flex justify-center mb-6">
                        <Dice value={diceValue} isRolling={isRolling} />
                      </div>
                      <button
                        onClick={rollDice}
                        disabled={isRolling}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                          isRolling
                            ? "bg-orange-300 text-white/70 cursor-not-allowed"
                            : "bg-white text-orange-600 hover:bg-orange-50 shadow-lg"
                        }`}
                      >
                        {isRolling ? "Rolling..." : "🎲 ROLL THE DICE"}
                      </button>
                    </div>
                  )}

                  {gameStep === "form" && wonPrize && (
                    <div className="bg-white rounded-xl p-6">
                      <div className="text-center mb-4">
                        <span className="inline-block bg-orange-100 text-orange-600 text-sm font-bold px-4 py-2 rounded-full">
                          🎉 You won: {wonPrize.prize}!
                        </span>
                      </div>
                      <p className="text-slate-600 text-center mb-4">Enter your details to claim your prize</p>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 mb-3 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 mb-4 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <button
                        onClick={() => {
                          // Update promoter click with form data if promoter was selected
                          if (selectedPromoter && wonPrize) {
                            fetch("/api/promoter-clicks", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                landing_page_slug: slug,
                                promoter_name: selectedPromoter,
                                visitor_name: formData.name,
                                visitor_email: formData.email,
                                prize_won: wonPrize.prize,
                              }),
                            });
                          }
                          setGameStep("review");
                        }}
                        className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl shadow-lg"
                      >
                        Claim My Prize
                      </button>
                    </div>
                  )}

                  {gameStep === "review" && wonPrize && (
                    <div className="bg-white rounded-xl p-6 text-center">
                      <div className="mb-4">
                        <span className="inline-block bg-green-100 text-green-600 text-sm font-bold px-4 py-2 rounded-full">
                          ✓ Prize Claimed: {wonPrize.prize}
                        </span>
                      </div>
                      <p className="text-slate-600 mb-4">
                        {block.content.reviewPrompt || "Leave us a review to help others discover us!"}
                      </p>
                      <a
                        href={block.content.reviewUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl shadow-lg"
                      >
                        <Star className="w-5 h-5 fill-white" />
                        Leave a Review
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {block.type === "social" && (
              <div className="px-6 pb-6">
                <div className="grid grid-cols-4 gap-3">
                  {block.content.instagram && (
                    <a href={`https://instagram.com/${block.content.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-pink-400 hover:bg-slate-700 transition-colors flex items-center justify-center">
                      <Instagram className="w-6 h-6" />
                    </a>
                  )}
                  {block.content.tiktok && (
                    <a href={`https://tiktok.com/${block.content.tiktok.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-white hover:bg-slate-700 transition-colors flex items-center justify-center">
                      <Music2 className="w-6 h-6" />
                    </a>
                  )}
                  {block.content.whatsapp && (
                    <a href={`https://wa.me/${block.content.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-emerald-400 hover:bg-slate-700 transition-colors flex items-center justify-center">
                      <MessageCircle className="w-6 h-6" />
                    </a>
                  )}
                  {block.content.website && (
                    <a href={`https://${block.content.website.replace(/^https?:\/\//, "")}`} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-xl text-blue-400 hover:bg-slate-700 transition-colors flex items-center justify-center">
                      <Globe className="w-6 h-6" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {block.type === "contact" && (
              <div className="px-6 pb-6 space-y-3">
                {block.content.phone && (
                  <a href={`tel:${block.content.phone}`} className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                    {block.content.phone}
                  </a>
                )}
                {block.content.email && (
                  <a href={`mailto:${block.content.email}`} className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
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
