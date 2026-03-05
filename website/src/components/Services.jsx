/**
 * Services — Full menu of detailing packages with pricing tiers.
 * Three-column card layout on desktop, stacked on mobile.
 * Each card highlights package name, starting price, inclusions, and CTA.
 */

const PACKAGES = [
  {
    name: 'The Essential',
    tagline: 'A thorough clean that goes far beyond a car wash.',
    price: 175,
    priceNote: 'Starting from',
    features: [
      'Hand wash & dry with pH-neutral products',
      'Wheel & tire cleaning and dressing',
      'Interior vacuum & wipe-down',
      'Dashboard & console conditioning',
      'Streak-free glass (interior & exterior)',
      'Door jamb cleaning',
    ],
    accent: false,
  },
  {
    name: 'The Signature',
    tagline: 'Our most popular package. The detail your car deserves.',
    price: 395,
    priceNote: 'Starting from',
    features: [
      'Everything in The Essential',
      'Clay bar decontamination',
      'Single-stage machine polish',
      'Spray ceramic sealant (3-month protection)',
      'Leather cleaning & conditioning',
      'Engine bay cleaning',
      'Headlight restoration',
    ],
    accent: true,
  },
  {
    name: 'The Pinnacle',
    tagline: 'The ultimate transformation. Concours-level results.',
    price: 795,
    priceNote: 'Starting from',
    features: [
      'Everything in The Signature',
      'Two-stage paint correction',
      'Professional ceramic coating (2-year)',
      'Interior deep extraction cleaning',
      'Ozone odor treatment',
      'Trim restoration & protection',
      'Exhaust tip polishing',
    ],
    accent: false,
  },
];

const SPECIALTY = [
  {
    name: 'Ceramic Coating Pro',
    description: '5-year professional-grade ceramic coating with multi-stage paint correction. The ultimate paint protection for Miami\'s harsh conditions.',
    price: 'From $1,200',
  },
  {
    name: 'Paint Protection Film',
    description: 'Self-healing PPF applied to high-impact zones. Full front, partial, or complete vehicle coverage available.',
    price: 'From $2,800',
  },
  {
    name: 'Marine Detailing',
    description: 'Full yacht and boat detailing — hull polishing, gel-coat restoration, teak maintenance, and interior deep clean.',
    price: 'From $45/ft',
  },
  {
    name: 'Fleet & Recurring',
    description: 'Bi-weekly or monthly maintenance plans for individuals and businesses. Consistent care, priority scheduling.',
    price: 'Custom',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-linen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-champagne font-body text-sm tracking-[0.25em] uppercase mb-4">
            Services & Pricing
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-charcoal leading-tight mb-6">
            Your Car Deserves Better<br />
            <span className="text-champagne italic">Than a Car Wash</span>
          </h2>
          <p className="text-stone text-lg leading-relaxed">
            Three tiers of meticulous care. Every package includes our satisfaction guarantee
            and is performed by trained, insured technicians at your location.
          </p>
        </div>

        {/* Package cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-24">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-lg p-8 lg:p-10 transition-shadow duration-300 hover:shadow-xl ${
                pkg.accent
                  ? 'bg-midnight text-white ring-2 ring-champagne/30 relative'
                  : 'bg-white text-charcoal shadow-sm'
              }`}
            >
              {pkg.accent && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-champagne text-midnight text-xs font-semibold tracking-wider uppercase px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3
                className={`font-display text-2xl lg:text-3xl font-light mb-2 ${
                  pkg.accent ? 'text-champagne' : 'text-charcoal'
                }`}
              >
                {pkg.name}
              </h3>
              <p
                className={`text-sm mb-6 ${
                  pkg.accent ? 'text-white/60' : 'text-stone'
                }`}
              >
                {pkg.tagline}
              </p>

              <div className="mb-8">
                <span
                  className={`text-xs tracking-wider uppercase ${
                    pkg.accent ? 'text-white/40' : 'text-stone'
                  }`}
                >
                  {pkg.priceNote}
                </span>
                <div
                  className={`font-display text-5xl font-light ${
                    pkg.accent ? 'text-white' : 'text-charcoal'
                  }`}
                >
                  ${pkg.price}
                </div>
              </div>

              <ul className="space-y-3 mb-10">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <svg
                      className="w-4 h-4 mt-0.5 shrink-0 text-champagne"
                      aria-hidden="true"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={pkg.accent ? 'text-white/80' : 'text-charcoal/80'}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center px-6 py-3 text-sm font-semibold tracking-wider uppercase rounded transition-colors duration-200 ${
                  pkg.accent
                    ? 'bg-champagne hover:bg-champagne-light text-midnight'
                    : 'border-2 border-charcoal/20 hover:border-champagne hover:text-champagne text-charcoal'
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        {/* Specialty services */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-display text-3xl lg:text-4xl font-light text-charcoal text-center mb-12">
            Specialty <span className="text-champagne italic">Services</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {SPECIALTY.map((s) => (
              <div
                key={s.name}
                className="bg-white rounded-lg p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-display text-xl font-medium text-charcoal">
                    {s.name}
                  </h4>
                  <span className="text-champagne font-body text-sm font-semibold whitespace-nowrap ml-4">
                    {s.price}
                  </span>
                </div>
                <p className="text-stone text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
