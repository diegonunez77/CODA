/**
 * Footer — Minimal brand footer with copyright, nav links, and social icons.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="text-champagne font-display text-2xl font-light tracking-wide">
              CODA
            </span>
            <span className="text-white/30 font-body text-[9px] tracking-[0.3em] uppercase mt-0.5">
              Miami
            </span>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {['Services', 'How It Works', 'Gallery', 'About', 'Contact'].map(
              (label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase().replace(/ /g, '-')}`}
                  className="text-white/40 hover:text-champagne text-xs tracking-wider uppercase transition-colors duration-200"
                >
                  {label}
                </a>
              )
            )}
          </nav>

          {/* Copyright */}
          <p className="text-white/20 text-xs tracking-wide">
            &copy; {currentYear} CODA Miami. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
