import { useState } from "react";
import { X, Check, FileText, Smartphone, ChevronDown } from "lucide-react";

const flyerProblems = [
  "Get thrown away instantly",
  "No tracking or analytics",
  "No customer engagement",
  "No data capture",
  "Static and forgettable",
  "No remarketing opportunity",
  "Environmentally wasteful",
  "One-time use only",
];

const promoterCardBenefits = [
  "Instant digital experience",
  "Full analytics dashboard",
  "Interactive and memorable",
  "Captures leads automatically",
  "Dynamic and updateable",
  "Built-in remarketing tools",
  "Sustainable and premium",
  "Unlimited reuse forever",
];

export default function WhyFlyersAreDead() {
  const [flyersExpanded, setFlyersExpanded] = useState(false);
  const [cardExpanded, setCardExpanded] = useState(false);

  return (
    <section className="section-padding relative overflow-hidden bg-white">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 via-transparent to-teal-50/30" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-orange-500 text-sm font-semibold tracking-wider uppercase mb-4">
            The Truth About Promotion
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-slate-800">Why </span>
            <span className="text-gradient-orange">Flyers Are Dead</span>
          </h2>
          <p className="subheading mx-auto">
            Traditional flyers are outdated, wasteful, and impossible to track. 
            PromoterCard delivers what paper never could.
          </p>
        </div>

        {/* Comparison cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Flyers - The old way */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
            <div className="relative bg-white rounded-3xl p-6 md:p-10 h-full border border-red-200 shadow-xl shadow-red-500/5">
              {/* Header - clickable on mobile */}
              <button 
                className="w-full flex items-center justify-between gap-4 mb-0 md:mb-8 pb-4 md:pb-6 border-b border-slate-100 cursor-pointer md:cursor-default"
                onClick={() => setFlyersExpanded(!flyersExpanded)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-red-100 flex items-center justify-center">
                    <FileText className="w-6 h-6 md:w-7 md:h-7 text-red-500" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-display font-bold text-lg md:text-xl text-slate-800">Paper Flyers</h3>
                    <p className="text-red-500 text-sm">The Old Way</p>
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-400 md:hidden transition-transform ${flyersExpanded ? 'rotate-180' : ''}`} />
              </button>

              {/* Problems list - collapsible on mobile */}
              <div className={`overflow-hidden transition-all duration-300 md:!max-h-none md:!opacity-100 md:!mt-8 ${flyersExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}>
                <ul className="space-y-3 md:space-y-4">
                  {flyerProblems.map((problem) => (
                    <li key={problem} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-4 h-4 text-red-500" />
                      </div>
                      <span className="text-slate-600 text-sm md:text-base">{problem}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom verdict */}
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-slate-100">
                  <p className="text-red-500 text-sm font-medium">
                    ❌ Outdated. Wasteful. Unmeasurable.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PromoterCard - The new way */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-amber-400/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
            <div className="relative bg-white rounded-3xl p-6 md:p-10 h-full border border-orange-200 shadow-xl shadow-orange-500/10 glow-gold-sm">
              {/* Header - clickable on mobile */}
              <button 
                className="w-full flex items-center justify-between gap-4 mb-0 md:mb-8 pb-4 md:pb-6 border-b border-slate-100 cursor-pointer md:cursor-default"
                onClick={() => setCardExpanded(!cardExpanded)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 md:w-7 md:h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-display font-bold text-lg md:text-xl text-slate-800">PromoterCard</h3>
                    <p className="text-orange-500 text-sm">The Future</p>
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-400 md:hidden transition-transform ${cardExpanded ? 'rotate-180' : ''}`} />
              </button>

              {/* Benefits list - collapsible on mobile */}
              <div className={`overflow-hidden transition-all duration-300 md:!max-h-none md:!opacity-100 md:!mt-8 ${cardExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}>
                <ul className="space-y-3 md:space-y-4">
                  {promoterCardBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-700 text-sm md:text-base">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom verdict */}
                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-slate-100">
                  <p className="text-orange-500 text-sm font-medium">
                    ✓ Modern. Premium. Measurable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-slate-500 text-lg mb-6">
            Ready to upgrade your promotion game?
          </p>
          <a href="#pricing" className="btn-primary">
            Replace Flyers Forever
          </a>
        </div>
      </div>
    </section>
  );
}
