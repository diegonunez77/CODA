/**
 * Gallery — Before/after showcase and lifestyle imagery.
 * Uses placeholder gradient cards that would be replaced with actual photography.
 * Masonry-style grid layout on desktop, single column on mobile.
 */

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Ferrari 488 — Full Correction & Ceramic',
    location: 'Key Biscayne',
    category: 'Paint Correction',
    gradient: 'from-[#1a1a2e] to-[#2d1b69]',
  },
  {
    id: 2,
    title: 'Range Rover Sport — Interior Restoration',
    location: 'Coral Gables',
    category: 'Interior Detail',
    gradient: 'from-[#0f2027] to-[#203a43]',
  },
  {
    id: 3,
    title: 'Porsche 911 GT3 — Signature Detail',
    location: 'Brickell',
    category: 'Full Detail',
    gradient: 'from-[#2c1810] to-[#44291a]',
  },
  {
    id: 4,
    title: 'Mercedes AMG GT — Ceramic Coating',
    location: 'South Beach',
    category: 'Ceramic Coating',
    gradient: 'from-[#1a1a1a] to-[#333333]',
  },
  {
    id: 5,
    title: 'Lamborghini Urus — PPF + Ceramic',
    location: 'Aventura',
    category: 'Paint Protection',
    gradient: 'from-[#1b1b3a] to-[#2e1065]',
  },
  {
    id: 6,
    title: '42ft Yacht — Full Marine Detail',
    location: 'Miami Beach Marina',
    category: 'Marine',
    gradient: 'from-[#0c1821] to-[#1b3a4b]',
  },
];

const BRANDS_SERVICED = [
  'Porsche', 'Ferrari', 'Lamborghini', 'Mercedes-Benz',
  'BMW', 'Audi', 'Bentley', 'Rolls-Royce',
  'McLaren', 'Aston Martin', 'Tesla', 'Range Rover',
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-linen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-champagne font-body text-sm tracking-[0.25em] uppercase mb-4">
            Our Work
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-charcoal leading-tight mb-6">
            The Results<br />
            <span className="text-champagne italic">Speak for Themselves</span>
          </h2>
          <p className="text-stone text-lg leading-relaxed">
            Every vehicle tells a story. Here are a few of ours — from daily drivers
            to million-dollar exotics.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-16">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Placeholder gradient — replace with <img> in production */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} group-hover:scale-105 transition-transform duration-500`}
              />

              {/* Placeholder content overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 6.75v11.25c0 1.242 1.008 2.25 2.25 2.25z" />
                  </svg>
                </div>
              </div>

              {/* Info overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-champagne text-xs tracking-wider uppercase font-medium mb-1">
                  {item.category}
                </span>
                <h4 className="text-white font-display text-lg font-light">
                  {item.title}
                </h4>
                <p className="text-white/50 text-xs mt-1">{item.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Brands ticker */}
        <div className="border-t border-sand pt-12">
          <p className="text-center text-stone text-xs tracking-[0.2em] uppercase mb-8">
            Trusted with the world's finest marques
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {BRANDS_SERVICED.map((brand) => (
              <span
                key={brand}
                className="text-charcoal/30 font-body text-sm font-medium tracking-wide hover:text-champagne transition-colors duration-200"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
