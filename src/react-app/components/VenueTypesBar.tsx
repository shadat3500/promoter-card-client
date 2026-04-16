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

  // Repeat the full list many times per track so total width always exceeds viewport
  // (otherwise you see empty space on the right while the strip is shorter than the screen).
  const ROW_REPEATS = 8;
  const rowItems = Array.from({ length: ROW_REPEATS }, (_, repeat) =>
    venues.map((venue, i) => ({
      ...venue,
      uid: `${repeat}-${i}`,
    }))
  ).flat();

  return (
    <div className="relative border-y border-amber-100/80 bg-gradient-to-b from-amber-50/60 via-background to-background py-8">
      {/* Matching soft shadows on both edges */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[hsl(var(--background))] via-[hsl(var(--background))]/40 to-transparent sm:w-14"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[hsl(var(--background))] via-[hsl(var(--background))]/40 to-transparent sm:w-14"
        aria-hidden
      />

      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              className="flex w-max shrink-0 items-center gap-3"
              aria-hidden={loop === 1}
            >
              {rowItems.map((venue) => (
                <span
                  key={`${loop}-${venue.uid}`}
                  className={`inline-flex shrink-0 rounded-full bg-gradient-to-r ${venue.color} px-5 py-2.5 text-sm font-semibold text-white shadow-md whitespace-nowrap ring-1 ring-white/20`}
                >
                  {venue.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
