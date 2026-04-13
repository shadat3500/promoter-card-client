import { useState } from "react";
import { 
  Sparkles, 
  Users, 
  TrendingUp, 
  Award, 
  Smartphone, 
  Heart,
  Star,
  Shield,
  ChevronDown
} from "lucide-react";

const promoterBenefits = [
  {
    icon: Sparkles,
    title: "Stand Out",
    description: "Be the promoter everyone remembers. A premium NFC card sets you apart from every other promoter still handing out paper.",
  },
  {
    icon: Users,
    title: "Build Your Audience",
    description: "Collect guest list signups, social followers, and contact details with every tap. Grow your database effortlessly.",
  },
  {
    icon: Award,
    title: "Look Professional",
    description: "A custom branded card shows you mean business. Venues and customers will take you more seriously.",
  },
  {
    icon: Smartphone,
    title: "Memorable Interactions",
    description: "Give customers an experience they'll talk about. Prize games and instant rewards create lasting impressions.",
  },
  {
    icon: Star,
    title: "Generate Reviews",
    description: "Prompt customers to leave reviews that strengthen your credibility and build trust with new venues.",
  },
  {
    icon: TrendingUp,
    title: "Track Results",
    description: "Know exactly how many taps, signups, and conversions you generate. Prove your value with data.",
  },
];

const venueBenefits = [
  {
    icon: TrendingUp,
    title: "Higher Quality Promotion",
    description: "Equip your promoters with modern tools that actually convert. Digital engagement beats paper every time.",
  },
  {
    icon: Users,
    title: "More Guest List Data",
    description: "Capture customer details automatically. Build your database for future marketing and repeat visits.",
  },
  {
    icon: Heart,
    title: "Better Engagement",
    description: "Interactive prize games and instant rewards create memorable brand experiences that drive return visits.",
  },
  {
    icon: Star,
    title: "More Reviews",
    description: "Built-in review prompts help generate more customer reviews, boosting your online presence and credibility.",
  },
  {
    icon: Shield,
    title: "Stronger Local Presence",
    description: "More reviews and engagement improve your visibility in local search results and recommendations.",
  },
  {
    icon: Award,
    title: "Premium Brand Image",
    description: "Custom NFC cards position your venue as innovative and upscale. Show customers you're ahead of the curve.",
  },
];

export default function BenefitsSections() {
  const [showPromoterBenefits, setShowPromoterBenefits] = useState(false);
  const [showVenueBenefits, setShowVenueBenefits] = useState(false);

  const visiblePromoterBenefits = showPromoterBenefits ? promoterBenefits : promoterBenefits.slice(0, 3);
  const visibleVenueBenefits = showVenueBenefits ? venueBenefits : venueBenefits.slice(0, 3);

  return (
    <>
      {/* Benefits for Promoters */}
      <section className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.08),transparent_50%)]" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Content */}
            <div>
              <span className="inline-block text-orange-500 text-sm font-semibold tracking-wider uppercase mb-4">
                For Promoters
              </span>
              <h2 className="heading-lg mb-6">
                <span className="text-slate-800">Level Up Your </span>
                <span className="text-gradient-orange">Promotion Game</span>
              </h2>
              <p className="subheading mb-10">
                Stand out, build your brand, and turn every interaction into measurable results.
              </p>

              {/* Mobile: show limited benefits */}
              <div className="md:hidden space-y-5">
                {visiblePromoterBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center shrink-0">
                      <benefit.icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{benefit.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
                {!showPromoterBenefits && (
                  <button
                    onClick={() => setShowPromoterBenefits(true)}
                    className="inline-flex items-center gap-2 text-orange-600 font-medium text-sm hover:text-orange-700"
                  >
                    Show {promoterBenefits.length - 3} More Benefits
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Desktop: show all benefits */}
              <div className="hidden md:grid sm:grid-cols-2 gap-6">
                {promoterBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center shrink-0">
                      <benefit.icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{benefit.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-300/30 to-transparent rounded-3xl blur-3xl" />
                
                {/* Card visual */}
                <div className="relative bg-white rounded-3xl p-8 max-w-sm shadow-2xl shadow-orange-500/10 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                      <span className="font-display font-bold text-2xl text-white">JC</span>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-slate-800">Jay Carter</h4>
                      <p className="text-orange-500 text-sm">Elite Promoter</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-display font-bold text-slate-800">2.4K</div>
                      <div className="text-slate-400 text-xs">Taps</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-display font-bold text-gradient-orange">847</div>
                      <div className="text-slate-400 text-xs">Signups</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-display font-bold text-slate-800">155</div>
                      <div className="text-slate-400 text-xs">Reviews</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-display font-bold text-slate-800">35%</div>
                      <div className="text-slate-400 text-xs">Convert</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-emerald-500 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+127% vs last month</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Clubs/Venues */}
      <section className="section-padding relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-[150px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Visual */}
            <div className="relative flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-300/30 to-transparent rounded-3xl blur-3xl" />
                
                {/* Venue dashboard preview */}
                <div className="relative bg-white rounded-3xl p-6 max-w-md shadow-2xl shadow-slate-200 border border-slate-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                        <span className="font-display font-bold text-lg text-white">SB</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">Summit Events</h4>
                        <p className="text-slate-400 text-xs">This Week</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-600 text-xs font-medium">Live</span>
                  </div>

                  {/* Stats bars */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Card Taps</span>
                        <span className="text-slate-800 font-medium">12,847</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-orange-500 to-amber-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Guest Signups</span>
                        <span className="text-slate-800 font-medium">4,231</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Reviews Generated</span>
                        <span className="text-slate-800 font-medium">892</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-full w-[45%] rounded-full bg-gradient-to-r from-violet-500 to-purple-500" />
                      </div>
                    </div>
                  </div>

                  {/* ROI highlight */}
                  <div className="rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 text-sm">ROI vs Flyers</span>
                      <span className="text-2xl font-display font-bold text-gradient-orange">8.4x</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="order-1 lg:order-2">
              <span className="inline-block text-teal-600 text-sm font-semibold tracking-wider uppercase mb-4">
                For Businesses & Venues
              </span>
              <h2 className="heading-lg mb-6">
                <span className="text-slate-800">Smarter Promotion, </span>
                <span className="text-gradient-teal">Better Results</span>
              </h2>
              <p className="subheading mb-10">
                Equip your team with modern tools that capture data, drive engagement, and deliver measurable ROI.
              </p>

              {/* Mobile: show limited benefits */}
              <div className="md:hidden space-y-5">
                {visibleVenueBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 border border-teal-200 flex items-center justify-center shrink-0">
                      <benefit.icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{benefit.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
                {!showVenueBenefits && (
                  <button
                    onClick={() => setShowVenueBenefits(true)}
                    className="inline-flex items-center gap-2 text-teal-600 font-medium text-sm hover:text-teal-700"
                  >
                    Show {venueBenefits.length - 3} More Benefits
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Desktop: show all benefits */}
              <div className="hidden md:grid sm:grid-cols-2 gap-6">
                {venueBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 border border-teal-200 flex items-center justify-center shrink-0">
                      <benefit.icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{benefit.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
