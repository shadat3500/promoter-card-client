import { Zap, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-beach">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-orange-400/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-10 w-48 h-48 bg-gradient-to-br from-teal-400/20 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-orange-200 shadow-lg shadow-orange-500/10 mb-8 text-sm">
              <Zap className="w-4 h-4 text-orange-500" />
              <span className="text-slate-700 font-medium">The Future of Promotion</span>
            </div>

            {/* Headline */}
            <h1 className="heading-xl mb-6">
              <span className="text-slate-800">The Premium</span>
              <br />
              <span className="text-gradient-orange">Alternative to Flyers</span>
            </h1>

            {/* Subheadline */}
            <p className="subheading mb-10 mx-auto lg:mx-0">
              Custom NFC promoter cards that instantly open branded landing pages, 
              drive guest list signups, reward customers, grow your social media followers, 
              and generate Google reviews to rank higher on Maps.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-display font-bold text-gradient-orange">10x</div>
                <div className="text-sm text-slate-500">More Engagement</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-display font-bold text-gradient-orange">50+</div>
                <div className="text-sm text-slate-500">Countries</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-display font-bold text-gradient-orange">1M+</div>
                <div className="text-sm text-slate-500">Taps Delivered</div>
              </div>
            </div>
          </div>

          {/* Right visual - Featured Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute -inset-4 bg-gradient-to-br from-orange-400/30 via-amber-300/20 to-teal-400/20 rounded-[2.5rem] blur-2xl" />
              
              {/* Main image container */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-orange-500/20 border-4 border-white">
                <img 
                  src="https://019d53dd-79dc-7003-9316-0235410f2628.mochausercontent.com/openart-image_1775227228583_9a02a09e_1775227229036_a7511b1e.png"
                  alt="PromoterCard NFC tap demonstration - hand tapping card to phone showing O Beach Ibiza landing page"
                  className="w-full max-w-md h-auto object-cover"
                />
              </div>

              {/* Floating badge - top right */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl shadow-black/10 p-4 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Instant</div>
                    <div className="font-semibold text-slate-800">Tap & Go</div>
                  </div>
                </div>
              </div>

              {/* Floating badge - bottom left */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl shadow-black/10 p-4 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Boost</div>
                    <div className="font-semibold text-slate-800">Google Reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
