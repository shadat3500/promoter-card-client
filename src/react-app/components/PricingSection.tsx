import { Check, Sparkles } from "lucide-react";

const pricingTiers = [
  {
    name: "Venue / Agency",
    description: "For clubs, bars, and promotion agencies",
    setupFee: null,
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Up to 200 Custom NFC Cards",
      "Link Up to 200 Promoters to Dashboard",
      "Update Events via Your Own Dashboard",
      "Track Reviews & Signups per Promoter",
      "Multiple Landing Pages",
      "Unlimited Changes & Hosting",
      "Full Game Suite",
      "Google Maps Optimization",
      "Lead Export & CRM",
    ],
    cta: "Find Out More",
    highlighted: true,
    badge: "Most Popular",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-white">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-200/20 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-orange-500 text-sm font-semibold tracking-wider uppercase mb-4">
            Premium Pricing
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-slate-800">Invest in </span>
            <span className="text-gradient-orange">Modern Promotion</span>
          </h2>
          <p className="subheading mx-auto">
            Setup once, then we handle everything. We monitor stats, send reports, 
            update your events, respond to reviews, and optimize your presence.
          </p>
        </div>

        {/* Pricing card - single centered */}
        <div className="max-w-md mx-auto">
          {pricingTiers.map((tier) => (
            <div 
              key={tier.name}
              className={`relative group ${tier.highlighted ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                    {tier.badge}
                  </div>
                </div>
              )}

              <div className={`relative h-full rounded-3xl p-8 transition-all duration-500 ${
                tier.highlighted 
                  ? "bg-white border-2 border-orange-300 shadow-2xl shadow-orange-500/20" 
                  : "bg-white border border-slate-200 shadow-lg hover:shadow-xl hover:border-orange-200"
              }`}>
                {/* Header */}
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl text-slate-800 mb-2">{tier.name}</h3>
                  <p className="text-slate-500 text-sm">{tier.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  {tier.setupFee ? (
                    <>
                      <div className="flex items-baseline gap-1 mb-1">
                        <span className="text-slate-400 text-lg">$</span>
                        <span className={`text-4xl font-display font-bold ${tier.highlighted ? "text-gradient-orange" : "text-slate-800"}`}>
                          {tier.setupFee}
                        </span>
                        <span className="text-slate-400 text-sm ml-1">setup</span>
                      </div>
                      <div className="text-slate-500 text-sm">
                        + <span className="font-semibold text-slate-700">${tier.monthlyPrice}/mo</span> or <span className="font-semibold text-slate-700">${tier.yearlyPrice}/yr</span> +GST
                      </div>
                    </>
                  ) : (
                    <div className={`text-3xl font-display font-bold ${tier.highlighted ? "text-gradient-orange" : "text-slate-800"}`}>
                      Custom Pricing
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        tier.highlighted 
                          ? "bg-gradient-to-br from-orange-500 to-amber-500" 
                          : "bg-slate-100"
                      }`}>
                        <Check className={`w-3 h-3 ${tier.highlighted ? "text-white" : "text-slate-500"}`} />
                      </div>
                      <span className="text-slate-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a 
                  href="#contact"
                  className={`block w-full text-center py-4 rounded-xl font-semibold transition-all duration-300 ${
                    tier.highlighted
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-400 hover:to-amber-400 shadow-lg hover:shadow-xl"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
