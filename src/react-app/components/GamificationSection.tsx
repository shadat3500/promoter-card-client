import { Gift, Dices, Trophy, Ticket, Star, Sparkles } from "lucide-react";

const games = [
  {
    icon: Gift,
    title: "Spin to Win",
    description: "Interactive prize wheel with customizable rewards",
    reward: "Free Gift",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Dices,
    title: "Roll the Dice",
    description: "Chance-based game with tiered prizes",
    reward: "Priority Access",
    gradient: "from-teal-500 to-cyan-500",
  },
  {
    icon: Trophy,
    title: "Unlock VIP",
    description: "Exclusive access and VIP perks",
    reward: "VIP Access",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Ticket,
    title: "Mystery Reward",
    description: "Surprise discounts and exclusive offers",
    reward: "50% Off",
    gradient: "from-pink-500 to-rose-500",
  },
];

export default function GamificationSection() {
  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-teal-50 via-cyan-50/50 to-white">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-200/30 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-200/30 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 text-teal-600 text-sm font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-4 h-4" />
            Gamified Experiences
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-slate-800">Turn Promotion Into </span>
            <span className="text-gradient-teal">Play</span>
          </h2>
          <p className="subheading mx-auto">
            Gamified experiences create 10x more engagement than handing out a flyer. 
            Give customers a reason to interact, share, and return.
          </p>
        </div>

        {/* Games grid - 2x2 on mobile, 4 cols on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {games.map((game) => (
            <div key={game.title} className="group relative">
              <div className="relative bg-white rounded-xl md:rounded-2xl p-3 md:p-6 h-full border border-slate-200 shadow-lg transition-all duration-500 hover:shadow-xl hover:border-teal-200 overflow-hidden">
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${game.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon container */}
                <div className="relative mb-2 md:mb-6">
                  <div className={`w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${game.gradient} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <game.icon className="w-5 h-5 md:w-8 md:h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-sm md:text-lg text-slate-800 mb-1 md:mb-2">
                  {game.title}
                </h3>
                <p className="text-slate-500 text-xs md:text-sm mb-2 md:mb-4 hidden md:block">
                  {game.description}
                </p>

                {/* Reward badge */}
                <div className={`inline-flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 rounded-full bg-gradient-to-r ${game.gradient} text-white text-[10px] md:text-xs font-semibold`}>
                  <Star className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  {game.reward}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive demo mockup */}
        <div className="mt-16 md:mt-20">
          <div className="text-center mb-8">
            <p className="text-slate-600 font-medium">Try it yourself — play the game right here!</p>
          </div>
          <div className="relative max-w-lg mx-auto">
            {/* Phone frame - fully interactive */}
            <div className="relative aspect-[9/16] max-h-[500px] mx-auto rounded-[2.5rem] bg-gradient-to-b from-slate-800 to-slate-900 p-2 shadow-2xl hover:shadow-orange-500/20 transition-shadow duration-300">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-10" />
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                {/* Iframe showing actual O Beach page - fully interactive */}
                <iframe 
                  src="/obeachibiza"
                  className="w-full h-full border-0"
                  title="O Beach Ibiza Dice Game Demo"
                />
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -left-8 top-1/4 bg-white rounded-xl p-3 shadow-xl border border-slate-100 animate-bounce" style={{ animationDuration: "3s" }}>
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-orange-500" />
                <span className="text-slate-700 text-sm font-medium">You won!</span>
              </div>
            </div>
            
            <div className="absolute -right-8 top-1/2 bg-white rounded-xl p-3 shadow-xl border border-slate-100 animate-bounce" style={{ animationDuration: "2.5s", animationDelay: "0.5s" }}>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-teal-500" />
                <span className="text-slate-700 text-sm font-medium">Free Entry</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
            <div className="text-3xl font-display font-bold text-gradient-orange mb-2">87%</div>
            <p className="text-slate-500 text-sm">Higher engagement rate</p>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
            <div className="text-3xl font-display font-bold text-gradient-orange mb-2">3.2x</div>
            <p className="text-slate-500 text-sm">More social shares</p>
          </div>
          <div className="text-center bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
            <div className="text-3xl font-display font-bold text-gradient-orange mb-2">94%</div>
            <p className="text-slate-500 text-sm">Play completion rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
