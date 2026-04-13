import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Independent Promoter",
    location: "Miami Beach",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "I went from handing out 500 flyers a night to getting 200+ signups with one card. People actually want to tap it — they think it's cool.",
    stats: "847 signups in 3 months",
    rating: 5,
  },
  {
    name: "Sofia Rodriguez",
    role: "Venue Marketing Manager",
    location: "Ibiza, Spain",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    quote: "We equipped our entire promo team with PromoterCards. Our guest list signups tripled and we finally have data on which promoters actually perform.",
    stats: "12,000+ taps this season",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Venue Owner",
    location: "Las Vegas",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "The spin wheel feature is genius. Customers love the game element and our review count went up 400% in two months.",
    stats: "892 new Google reviews",
    rating: 5,
  },
  {
    name: "Aisha Thompson",
    role: "Festival Coordinator",
    location: "Tulum, Mexico",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    quote: "We used PromoterCards at our beach festival and the QR-free experience was so smooth. People tapped, signed up, and kept enjoying themselves. Perfect flow.",
    stats: "3,400 signups in 3 days",
    rating: 5,
  },
];

const venueTypes = [
  { name: "Clubs", color: "from-violet-500 to-purple-600" },
  { name: "Beach Clubs", color: "from-orange-500 to-amber-500" },
  { name: "Bars", color: "from-rose-500 to-pink-600" },
  { name: "Festivals", color: "from-cyan-500 to-teal-500" },
  { name: "Lounges", color: "from-indigo-500 to-blue-600" },
  { name: "Events", color: "from-emerald-500 to-green-600" },
  { name: "Rooftops", color: "from-amber-500 to-yellow-500" },
  { name: "Pool Parties", color: "from-sky-500 to-cyan-500" },
];

export default function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-200/30 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-200/30 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-500 text-sm font-semibold tracking-wider uppercase mb-4">
            Success Stories
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-slate-800">Trusted by </span>
            <span className="text-gradient-orange">Top Promoters</span>
            <span className="text-slate-800"> Worldwide</span>
          </h2>
          <p className="subheading mx-auto">
            From independent promoters to global venue chains — see why professionals worldwide are switching to PromoterCard.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.name}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-orange-100"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-orange-300 mb-4" />
              
              {/* Quote text */}
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Stats highlight */}
              <div className="inline-block px-4 py-2 rounded-full bg-orange-50 border border-orange-100 mb-6">
                <span className="text-orange-600 font-semibold text-sm">{testimonial.stats}</span>
              </div>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-orange-200"
                  />
                  <div>
                    <h4 className="font-semibold text-slate-800">{testimonial.name}</h4>
                    <p className="text-slate-500 text-sm">{testimonial.role} • {testimonial.location}</p>
                  </div>
                </div>
                
                {/* Rating */}
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Auto-scrolling venue types */}
        <div className="relative overflow-hidden py-4">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
          
          {/* Scrolling container */}
          <div className="flex animate-scroll-left">
            {/* First set */}
            {venueTypes.map((venue) => (
              <div 
                key={venue.name}
                className={`flex-shrink-0 mx-3 px-6 py-3 rounded-full bg-gradient-to-r ${venue.color} text-white font-semibold shadow-lg`}
              >
                {venue.name}
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {venueTypes.map((venue) => (
              <div 
                key={`${venue.name}-dup`}
                className={`flex-shrink-0 mx-3 px-6 py-3 rounded-full bg-gradient-to-r ${venue.color} text-white font-semibold shadow-lg`}
              >
                {venue.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
