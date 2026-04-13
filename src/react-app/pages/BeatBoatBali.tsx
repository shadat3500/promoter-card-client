import { useState, useEffect } from "react";
import { Star } from "lucide-react";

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

function Dice({ value, isRolling }: { value: number; isRolling: boolean }) {
  const dots = diceDotsPositions[value] || diceDotsPositions[1];
  
  return (
    <div 
      className={`relative w-32 h-32 rounded-2xl ${isRolling ? "animate-bounce" : ""}`}
      style={{
        background: "linear-gradient(145deg, #FFFFFF 0%, #F0F0F0 100%)",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3), inset 0 2px 4px rgba(255,255,255,0.8), 0 0 0 4px rgba(255,255,255,0.5)",
        border: "3px solid #E8E8E8",
      }}
    >
      {dots.map((pos, i) => (
        <div
          key={i}
          className="absolute w-5 h-5 rounded-full"
          style={{
            top: pos.top,
            left: pos.left,
            transform: "translate(-50%, -50%)",
            background: "linear-gradient(145deg, #E879A9 0%, #D946A0 100%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  );
}

const REVIEW_URL = "https://www.google.com/search?sca_esv=37f50a5e6bfa932c&sxsrf=ANbL-n4B1WCy6fpJuQfKmabw82QCI_eZkA:1775364122687&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOXwQIdJbKDeqypylOL52dcSucFE2yvqBVIuXONHQZL1Rw_VYCihmh3WYnXww8LHe13x-5Pf0nx-CGQBJfmCXs3y8ZDP_&q=Beat+Boat+Bali+Reviews&sa=X&ved=2ahUKEwiexITf8tWTAxVIcGwGHZnpILMQ0bkNegQIPhAH&biw=1797&bih=969#lrd=0x2dd243911fa582a3:0x507746b61aa04fbb,3,,,,";

export default function BeatBoatBali() {
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [currentDice, setCurrentDice] = useState(3);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [step, setStep] = useState<"roll" | "form" | "review">("roll");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRolling) {
      interval = setInterval(() => {
        setCurrentDice(Math.floor(Math.random() * 6) + 1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRolling]);

  const rollDice = () => {
    if (isRolling || hasPlayed) return;
    
    setIsRolling(true);
    setResult(null);

    setTimeout(() => {
      const finalResult = Math.floor(Math.random() * 6) + 1;
      setResult(finalResult);
      setCurrentDice(finalResult);
      setIsRolling(false);
      setHasPlayed(true);
      
      setTimeout(() => {
        setStep("form");
      }, 800);
    }, 2000);
  };

  const handleClaimPrize = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && whatsapp) {
      setStep("review");
    }
  };

  const wonPrize = result ? prizes[result - 1] : null;

  return (
    <div 
      className="min-h-[100dvh] flex flex-col items-center justify-center p-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #5BCFCF 0%, #8B7CB3 35%, #C9A8C9 60%, #E8A8D3 100%)",
      }}
    >
      {/* Background Logo Overlay - Desktop */}
      <div 
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `url(https://019d53dd-79dc-7003-9316-0235410f2628.mochausercontent.com/Screenshot-2026-04-05-at-12.39.58-pm.png)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left top",
        }}
      />
      {/* Background Logo Overlay - Mobile - positioned at top, gradient continues below */}
      <div className="absolute inset-0 md:hidden">
        <img 
          src="https://019d53dd-79dc-7003-9316-0235410f2628.mochausercontent.com/Untitled-design-(3).png"
          alt=""
          className="w-full h-auto pointer-events-none"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 0,
          }}
        />
      </div>
      
      {/* Overlay for readability - Desktop only */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/20 to-teal-600/40 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        
        {step === "roll" && (
          <>
            {/* Event Info */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl px-6 py-4 mb-8 shadow-lg">
              <p className="text-pink-500 font-bold text-sm uppercase tracking-wider">Upcoming Event</p>
              <h2 className="text-gray-800 text-2xl font-black mt-1">
                🐰 Easter Bunny Boat Party
              </h2>
              <p className="text-teal-600 font-semibold text-lg">5th April</p>
            </div>

            {/* Title */}
            <p className="text-white text-lg mb-10 drop-shadow-lg font-medium">
              Roll the dice to win a prize!
            </p>

            {/* Dice Display */}
            <div className="mb-10">
              <Dice value={currentDice} isRolling={isRolling} />
            </div>

            {/* Roll Button */}
            <button
              onClick={rollDice}
              disabled={isRolling}
              className={`px-16 py-4 rounded-full text-xl font-bold transition-all duration-300 ${
                isRolling
                  ? "bg-pink-300/50 text-white/70 cursor-not-allowed"
                  : "bg-gradient-to-r from-pink-400 to-pink-500 text-white hover:scale-105 hover:shadow-xl active:scale-95"
              }`}
              style={{
                boxShadow: isRolling ? "none" : "0 4px 20px rgba(236, 72, 153, 0.4)",
              }}
            >
              {isRolling ? "Rolling..." : "ROLL"}
            </button>
          </>
        )}

        {step === "form" && wonPrize && (
          <div 
            className="bg-white/95 backdrop-blur-md rounded-3xl p-6 w-full animate-in fade-in zoom-in duration-500"
            style={{
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🎉 You won: {wonPrize.prize}
            </div>
            <p className="text-gray-600 text-sm mb-5">
              Enter your details to claim your prize for the Easter Bunny Boat Party on 5th April!
            </p>
            
            <form onSubmit={handleClaimPrize} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <input
                type="tel"
                placeholder="Your WhatsApp Number"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />
              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-lg font-bold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #EC4899 0%, #D946A0 100%)",
                  boxShadow: "0 4px 16px rgba(236, 72, 153, 0.4)",
                }}
              >
                Claim Prize
              </button>
            </form>
          </div>
        )}

        {step === "review" && wonPrize && (
          <div 
            className="bg-white/95 backdrop-blur-md rounded-3xl p-6 w-full animate-in fade-in zoom-in duration-500"
            style={{
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div className="text-4xl mb-3">🚤</div>
            <h3 className="text-gray-800 text-xl font-bold mb-2">See you on the boat!</h3>
            <p className="text-gray-600 text-sm mb-5">
              Ayu is playing a game too, leave us a review telling us how good she was and mention her name for her chance to win against her peers too 😜
            </p>
            
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-full text-lg font-bold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #EC4899 0%, #D946A0 100%)",
                boxShadow: "0 4px 16px rgba(236, 72, 153, 0.4)",
              }}
            >
              <Star className="w-5 h-5 fill-white" />
              Leave Us a Review
              <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
            </a>
          </div>
        )}

        {/* Footer */}
        <p className="text-white/60 text-xs mt-8 drop-shadow">
          Powered by PromoterCard.com
        </p>
      </div>
    </div>
  );
}
