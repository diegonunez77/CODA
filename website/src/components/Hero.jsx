/**
 * Hero — Full-viewport opening section with headline, subline, and dual CTAs.
 * Uses a gradient overlay on a background image placeholder for the signature
 * midnight-to-transparent feel. Subtle scroll indicator at bottom.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background — gradient simulating photo overlay. Replace bg color with actual image via CSS background-image in production */}
      <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-light to-[#1a2f4a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(200,165,90,0.08),transparent_60%)]" />

      {/* Subtle texture grain overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22noise%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20filter%3D%22url(%23noise)%22%2F%3E%3C%2Fsvg%3E')]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="animate-fade-in-up text-champagne font-body text-sm tracking-[0.25em] uppercase mb-6">
          Premium Mobile Detailing
        </p>

        <h1 className="animate-fade-in-up animation-delay-200 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[1.05] tracking-tight mb-8">
          Miami's Finest Detail,
          <br />
          <span className="text-champagne italic">Delivered.</span>
        </h1>

        <p className="animate-fade-in-up animation-delay-400 text-white/60 font-body text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
          Ceramic coating. Paint correction. Full interior restoration.
          We come to you — Brickell to Key Biscayne, seven days a week.
        </p>

        <div className="animate-fade-in-up animation-delay-600 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="bg-champagne hover:bg-champagne-light text-midnight px-8 py-3.5 text-sm font-semibold tracking-wider uppercase rounded transition-colors duration-200 w-full sm:w-auto"
          >
            Book Your Detail
          </a>
          <a
            href="#services"
            className="border border-white/20 hover:border-champagne/40 text-white/80 hover:text-champagne px-8 py-3.5 text-sm font-semibold tracking-wider uppercase rounded transition-all duration-200 w-full sm:w-auto"
          >
            View Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <div className="w-5 h-8 border-2 border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-champagne/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
