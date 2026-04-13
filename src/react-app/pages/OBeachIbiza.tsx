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
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  );
}

const REVIEW_URL = "https://www.google.com/search?sca_esv=841ce34f31181de9&sxsrf=ANbL-n4ZAwYi00CR9122hGxemqMhKsTgPw:1775231844813&si=AL3DRZFIhG6pAqfNLal55wUTwygCG0fClF3UxiOmgw9Hq7nbWXT0FXJNpCttYBWyatsmHwCaH-yVUi3VaG86i5FsEJVpZxmvRJ0yhFhe3wjzwML7mhNiicWtF-cGqX9tuqCalwFV7IYN&q=O+Beach+Ibiza+Reviews&sa=X&ved=2ahUKEwjA8YP8hdKTAxWAQ2cHHafvIyYQ0bkNegQIIxAF&biw=1797&bih=969#lrd=0x129949e7755e4263:0x2cf11014f1e5a55,3,,,,";

export default function OBeachIbiza() {
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [currentDice, setCurrentDice] = useState(3);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [step, setStep] = useState<"roll" | "form" | "review">("roll");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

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
    if (name && email) {
      setStep("review");
    }
  };

  const wonPrize = result ? prizes[result - 1] : null;

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-6 relative"
      style={{
        background: "linear-gradient(180deg, #E8A54B 0%, #D4793A 50%, #C66A35 100%)",
      }}
    >
      {/* Background Logo Overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(https://019d53dd-79dc-7003-9316-0235410f2628.mochausercontent.com/obeach-background.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        
        {step === "roll" && (
          <>
            {/* Title */}
            <h1 className="text-white text-4xl font-black mb-2 drop-shadow-lg tracking-tight" style={{ fontStyle: "italic" }}>
              O BEACH IBIZA
            </h1>
            <p className="text-white/90 text-lg mb-10 drop-shadow">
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
                  ? "bg-orange-400/50 text-white/70 cursor-not-allowed"
                  : "bg-[#D4793A] text-white hover:scale-105 hover:shadow-xl active:scale-95"
              }`}
              style={{
                boxShadow: isRolling ? "none" : "0 4px 20px rgba(0, 0, 0, 0.3)",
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
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🎉 You won: {wonPrize.prize}
            </div>
            <p className="text-gray-600 text-sm mb-5">
              Enter your details to be put on the guest list for Grand Opening Party 1st May and claim your prize
            </p>
            
            <form onSubmit={handleClaimPrize} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-lg font-bold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #E8A54B 0%, #D4793A 100%)",
                  boxShadow: "0 4px 16px rgba(212, 121, 58, 0.4)",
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
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🎉 You won: {wonPrize.prize}
            </div>
            <p className="text-gray-600 text-sm mb-5">
              Don't forget to leave a review and mention the lovely Lucy's name. Thank you and see you at O Beach!
            </p>
            
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-full text-lg font-bold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #E8A54B 0%, #D4793A 100%)",
                boxShadow: "0 4px 16px rgba(212, 121, 58, 0.4)",
              }}
            >
              <Star className="w-5 h-5 fill-white" />
              Leave Us a Review
              <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
            </a>
          </div>
        )}

        {/* Footer */}
        <p className="text-white/60 text-xs mt-8">
          Powered by PromoterCard.com
        </p>
      </div>
    </div>
  );
}
