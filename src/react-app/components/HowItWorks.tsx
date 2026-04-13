import { Palette, Smartphone, MousePointer, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Palette,
    title: "Design Your Card",
    description: "We create a custom premium NFC card with your logo, branding, and unique design.",
  },
  {
    number: "02", 
    icon: Smartphone,
    title: "Tap Any Phone",
    description: "Simply tap your card on any smartphone. No app needed. Works on iPhone and Android instantly with NFC technology.",
  },
  {
    number: "03",
    icon: MousePointer,
    title: "Landing Page Opens",
    description: "Your branded landing page opens instantly with guest list signup, prize games, VIP booking, ticket links, and more.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Track Everything",
    description: "See real-time analytics on taps, signups, game plays, and conversions. Know exactly what's working.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-orange-500 text-sm font-semibold tracking-wider uppercase mb-4">
            Simple Process
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-slate-800">How </span>
            <span className="text-gradient-orange">It Works</span>
          </h2>
          <p className="subheading mx-auto">
            From card to conversion in seconds. No complicated setup, 
            no apps to download, just tap and go.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-orange-400/50 to-transparent" />
              )}
              
              <div className="relative bg-white rounded-2xl p-6 lg:p-8 h-full border border-slate-200 shadow-lg shadow-slate-200/50 transition-all duration-500 hover:shadow-xl hover:shadow-orange-500/10 hover:border-orange-200 group-hover:glow-gold-sm">
                {/* Step number */}
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center font-display font-bold text-sm text-white shadow-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mb-6 group-hover:border-orange-200 transition-colors">
                  <step.icon className="w-7 h-7 text-orange-500" />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-lg text-slate-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-4 shadow-lg border border-slate-100">
            <span className="text-slate-600">Promote smarter.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            <span className="text-slate-600">Track better.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            <span className="text-orange-500 font-semibold">Convert faster.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
