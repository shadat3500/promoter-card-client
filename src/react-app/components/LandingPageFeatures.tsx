import { useState } from "react";
import { 
  Calendar, 
  Building2, 
  Ticket, 
  ClipboardList, 
  Crown, 
  MessageCircle, 
  Gift, 
  Dices,
  Percent,
  Beer,
  Star,
  User,
  BarChart3,
  Instagram,
  Trophy,
  ChevronDown
} from "lucide-react";

const features = [
  { icon: Calendar, label: "Event Details", description: "Date, time, dress code, location" },
  { icon: Building2, label: "Venue Branding", description: "Logo, colors, custom design" },
  { icon: Ticket, label: "Ticket Links", description: "Direct purchase integration" },
  { icon: ClipboardList, label: "Guest List Signup", description: "Capture names and contacts" },
  { icon: Crown, label: "VIP Booking", description: "Table reservations and enquiries" },
  { icon: MessageCircle, label: "WhatsApp Link", description: "Instant messaging connection" },
  { icon: Gift, label: "Spin Wheel Prizes", description: "Interactive reward games" },
  { icon: Dices, label: "Roll Dice Games", description: "Chance-based engagement" },
  { icon: Percent, label: "Discount Rewards", description: "Exclusive offer codes" },
  { icon: Beer, label: "Free Drink Offers", description: "Complimentary welcome drinks" },
  { icon: Star, label: "Review Requests", description: "Boost ratings and visibility" },
  { icon: User, label: "Promoter Profile", description: "Personal brand showcase" },
  { icon: BarChart3, label: "Analytics Tracking", description: "Measure every interaction" },
  { icon: Instagram, label: "Social Links", description: "Instagram, TikTok, and more" },
  { icon: Trophy, label: "Promoter Leaderboard", description: "Track top performers" },
];

export default function LandingPageFeatures() {
  const [showAll, setShowAll] = useState(false);
  const visibleFeatures = showAll ? features : features.slice(0, 6);

  return (
    <section id="features" className="section-padding relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 via-transparent to-slate-50/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-orange-500 text-sm font-semibold tracking-wider uppercase mb-4">
            Customizable Landing Pages
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-slate-800">Everything Your </span>
            <span className="text-gradient-orange">Landing Page</span>
            <span className="text-slate-800"> Needs</span>
          </h2>
          <p className="subheading mx-auto">
            Each PromoterCard opens a fully branded landing page that can include 
            any combination of these powerful features.
          </p>
        </div>

        {/* Features grid - shows 6 on mobile, all on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {/* Mobile: show limited, Desktop: show all */}
          <div className="contents md:hidden">
            {visibleFeatures.map((feature) => (
              <div 
                key={feature.label}
                className="group relative bg-white rounded-2xl p-4 text-center border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-orange-200"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:border-orange-200 group-hover:bg-orange-50 transition-all">
                  <feature.icon className="w-6 h-6 text-slate-500 group-hover:text-orange-500 transition-colors" />
                </div>
                <h4 className="font-semibold text-slate-700 text-sm mb-1">{feature.label}</h4>
              </div>
            ))}
          </div>
          
          {/* Desktop: always show all */}
          <div className="hidden md:contents">
            {features.map((feature) => (
              <div 
                key={feature.label}
                className="group relative bg-white rounded-2xl p-4 lg:p-5 text-center border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-orange-200"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:border-orange-200 group-hover:bg-orange-50 transition-all">
                  <feature.icon className="w-6 h-6 text-slate-500 group-hover:text-orange-500 transition-colors" />
                </div>
                <h4 className="font-semibold text-slate-700 text-sm mb-1">{feature.label}</h4>
                <p className="text-slate-400 text-xs hidden sm:block">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Show More button - mobile only */}
        {!showAll && (
          <div className="md:hidden text-center mt-6">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-50 text-orange-600 font-medium text-sm border border-orange-200 hover:bg-orange-100 transition-colors"
            >
              Show {features.length - 6} More Features
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bottom highlight */}
        <div className="mt-8 md:mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 md:gap-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl px-5 md:px-8 py-4 md:py-6 border border-orange-100">
            <div className="text-center">
              <p className="text-slate-800 font-semibold mb-1">Fully Customizable</p>
              <p className="text-slate-500 text-sm">Choose the features that fit your promotion style</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
