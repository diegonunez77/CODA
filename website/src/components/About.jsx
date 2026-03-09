/**
 * About — Brand story, values, and team section.
 * Split layout: narrative text on left, stats/values on right.
 * Communicates the brand's Miami roots, commitment to craft, and operational precision.
 */

const STATS = [
  { value: '500+', label: 'Vehicles Detailed' },
  { value: '5.0', label: 'Average Rating' },
  { value: '200+', label: 'Five-Star Reviews' },
  { value: '7', label: 'Days a Week' },
];

const VALUES = [
  {
    title: 'Meticulous',
    description: 'We obsess over the details others miss. Every panel, every seam, every surface.',
  },
  {
    title: 'Accountable',
    description: 'We guarantee our work. If anything isn\'t perfect, we make it right — no questions, no excuses.',
  },
  {
    title: 'Modern',
    description: "Instant confirmation, no phone tag, and proactive updates — we're built so your experience is seamless from first click to final walkthrough.",
  },
  {
    title: 'Miami-Born',
    description: 'We know this city, its climate, its cars, and its standards. CODA was built for Miami, by Miami.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-champagne font-body text-sm tracking-[0.25em] uppercase mb-4">
            About CODA
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-charcoal leading-tight mb-6">
            The Last Detailer<br />
            <span className="text-champagne italic">You'll Ever Book</span>
          </h2>
        </div>

        {/* Two-column story */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          <div>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-6">
              CODA was born from a simple frustration: in a city full of luxury cars and discerning
              owners, finding a detailer you can actually trust shouldn't be this hard.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-6">
              Too many detailers in Miami promise premium results but deliver car-wash quality.
              They don't confirm appointments. They don't communicate. They cut corners when you're
              not looking. We built CODA to be the opposite of all of that.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-6">
              Every aspect of our operation is designed with precision — from the products we source
              to the technicians we train to the systems that power our scheduling, communication,
              and quality control. When you book with CODA, you get an instant confirmation, a
              proactive update when your technician is en route, and a final walkthrough that
              ensures every surface meets our standard.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed">
              We serve Miami's most affluent neighborhoods — Brickell, Coral Gables, Coconut Grove,
              Key Biscayne, South Beach, Aventura — because that's where the standard is highest.
              And we hold ourselves to it, every single detail.
            </p>
          </div>

          {/* Stats grid */}
          <div>
            <div className="grid grid-cols-2 gap-6 mb-12">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-linen rounded-lg p-6 text-center"
                >
                  <div className="font-display text-4xl lg:text-5xl font-light text-champagne mb-2">
                    {stat.value}
                  </div>
                  <div className="text-stone text-sm tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Review quote */}
            <div className="bg-midnight rounded-lg p-8">
              <svg className="w-8 h-8 text-champagne/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-white/80 font-display text-xl font-light italic leading-relaxed mb-4">
                "I've tried every detailer in Brickell. CODA is the first one I've actually kept.
                The booking is instant, they always show up on time, and my 911 has never looked better."
              </p>
              <div>
                <div className="text-champagne text-sm font-semibold">Marco R.</div>
                <div className="text-white/40 text-xs">Brickell — Porsche 911 Turbo S</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className="p-6">
              <h4 className="font-display text-xl font-medium text-charcoal mb-3">
                {v.title}
              </h4>
              <p className="text-stone text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
