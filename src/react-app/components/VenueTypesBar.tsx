export default function VenueTypesBar() {
  const venues = [
    { name: "Clubs", color: "from-purple-500 to-violet-600" },
    { name: "Beach Clubs", color: "from-cyan-500 to-teal-500" },
    { name: "Bars", color: "from-amber-500 to-orange-500" },
    { name: "Festivals", color: "from-pink-500 to-rose-500" },
    { name: "Lounges", color: "from-indigo-500 to-blue-600" },
    { name: "Events", color: "from-emerald-500 to-green-600" },
    { name: "Rooftops", color: "from-orange-500 to-red-500" },
    { name: "Pool Parties", color: "from-sky-500 to-blue-500" },
  ];

  return (
    <div className="py-8 overflow-hidden bg-gradient-to-b from-amber-50/50 to-background">
      <div className="flex animate-scroll-left">
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex shrink-0">
            {venues.map((venue, index) => (
              <span
                key={`${setIndex}-${index}`}
                className={`mx-2 px-5 py-2 rounded-full bg-gradient-to-r ${venue.color} text-white text-sm font-semibold shadow-lg whitespace-nowrap`}
              >
                {venue.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
