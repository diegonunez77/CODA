/**
 * SocialProof — Testimonial strip between major sections.
 * Displays 3 customer reviews in a horizontal layout with star ratings.
 */

const REVIEWS = [
  {
    name: 'Isabella M.',
    location: 'Coral Gables',
    vehicle: 'Range Rover Sport',
    quote:
      'We have three cars detailed every two weeks. CODA handles everything — I don\'t even think about it anymore. They\'re always on time, always thorough.',
    stars: 5,
  },
  {
    name: 'Alejandro P.',
    location: 'Key Biscayne',
    vehicle: 'Ferrari 488 GTB',
    quote:
      'I don\'t let just anyone touch this car. After one detail with CODA, I knew they understood what they were working with. The ceramic coating is flawless.',
    stars: 5,
  },
  {
    name: 'David L.',
    location: 'Brickell',
    vehicle: 'Tesla Model S Plaid',
    quote:
      'Booking takes 30 seconds, they show up exactly when they say, and the car looks showroom-new every time. This is how every service should work.',
    stars: 5,
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-champagne"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function SocialProof() {
  return (
    <section className="py-20 lg:py-24 bg-sand/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-champagne font-body text-sm tracking-[0.25em] uppercase mb-3">
            What Our Clients Say
          </p>
          <div className="flex items-center justify-center gap-2">
            <StarRating count={5} />
            <span className="text-charcoal/60 text-sm ml-2">
              5.0 from 200+ reviews
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-lg p-6 lg:p-8 shadow-sm"
            >
              <StarRating count={review.stars} />
              <p className="text-charcoal/80 text-sm leading-relaxed mt-4 mb-6 italic">
                "{review.quote}"
              </p>
              <div className="border-t border-sand pt-4">
                <div className="text-charcoal font-semibold text-sm">
                  {review.name}
                </div>
                <div className="text-stone text-xs">
                  {review.location} — {review.vehicle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
