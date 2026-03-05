/**
 * HowItWorks — Three-step process section explaining the booking flow.
 * Uses numbered steps with icons to convey simplicity and professionalism.
 */

const STEPS = [
  {
    number: '01',
    title: 'Book in 60 Seconds',
    description:
      'Choose your package, pick a date and time, enter your address. You\'ll receive an instant confirmation — no phone calls, no back-and-forth.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'We Come to You',
    description:
      'Your dedicated technician arrives at your home, office, or building — fully equipped with professional-grade products and tools. No water hookup needed.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Pristine Results',
    description:
      'We walk you through the finished work. Every detail inspected. If anything isn\'t perfect, we make it right on the spot. That\'s the CODA guarantee.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-midnight relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-champagne/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-champagne/[0.03] rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-champagne font-body text-sm tracking-[0.25em] uppercase mb-4">
            How It Works
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-6">
            Effortless from<br />
            <span className="text-champagne italic">Start to Finish</span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            No phone tag. No guesswork. Book online, we handle everything else.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {STEPS.map((step, idx) => (
            <div key={step.number} className="text-center relative">
              {/* Connecting line between steps (desktop only) */}
              {idx < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-champagne/30 to-transparent" />
              )}

              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-champagne/20 text-champagne mb-6">
                {step.icon}
              </div>

              <div className="text-champagne/40 font-body text-xs tracking-[0.3em] uppercase mb-2">
                Step {step.number}
              </div>

              <h3 className="font-display text-2xl font-light text-white mb-4">
                {step.title}
              </h3>

              <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-champagne hover:bg-champagne-light text-midnight px-8 py-3.5 text-sm font-semibold tracking-wider uppercase rounded transition-colors duration-200"
          >
            Book Your Detail
          </a>
        </div>
      </div>
    </section>
  );
}
