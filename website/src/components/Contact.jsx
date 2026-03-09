/**
 * Contact — Customer-facing booking and contact section.
 * Submits to WashAI public booking-request endpoint when VITE_WASHAI_API_URL is set.
 * All booking logic (validation, conflict check, confirmations) lives in WashAI.
 */
import { useState } from 'react';

const WASHAI_API_URL = import.meta.env.VITE_WASHAI_API_URL || '';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  return (
    <section id="contact" className="py-24 lg:py-32 bg-midnight relative overflow-hidden">
      {/* Radial glow accents */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-champagne/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-champagne/[0.03] rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-champagne font-body text-sm tracking-[0.25em] uppercase mb-4">
            Book Your Detail
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-6">
            Ready for<br />
            <span className="text-champagne italic">Pristine?</span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            Request a booking below, call, or send a message. You'll get an instant
            confirmation and we'll be in touch within 15 minutes if we need anything else.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact form */}
          <div>
            {submitted ? (
              <div className="bg-white/5 border border-champagne/20 rounded-lg p-8 text-center">
                <p className="text-champagne font-display text-xl font-light mb-2">
                  Request received.
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  We'll confirm your booking shortly by text or email. If you'd like to
                  add details or ask a question, just call or reply to the confirmation.
                </p>
              </div>
            ) : (
            <form
              className="space-y-6"
              onSubmit={async (e) => {
                e.preventDefault();
                setSubmitError(null);
                const form = e.target;
                const get = (name) => (form.querySelector(`[name="${name}"]`)?.value || '').trim();
                const first = get('first_name');
                const last = get('last_name');
                const payload = {
                  first_name: first || 'Customer',
                  last_name: last || 'Guest',
                  email: get('email') || null,
                  phone: get('phone'),
                  address: get('address') || null,
                  service_interest: get('service'),
                  vehicle_info: get('details') || null,
                  preferred_date: get('preferred_date') || null,
                  preferred_time: get('preferred_time') || null,
                  notes: null,
                  lead_source: 'coda_website',
                };

                if (WASHAI_API_URL) {
                  setSubmitting(true);
                  try {
                    const res = await fetch(`${WASHAI_API_URL}/api/public/booking-request`, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(payload),
                    });
                    const data = await res.json().catch(() => ({}));
                    if (!res.ok) {
                      let msg = res.statusText;
                      if (data.detail) {
                        if (Array.isArray(data.detail)) {
                          msg = data.detail.map((e) => e.msg || e.loc?.join('.')).filter(Boolean).join('; ') || msg;
                        } else if (typeof data.detail === 'string') {
                          msg = data.detail;
                        } else {
                          msg = JSON.stringify(data.detail);
                        }
                      }
                      setSubmitError(msg);
                      return;
                    }
                    setSubmitted(true);
                  } catch (err) {
                    setSubmitError(err.message || 'Something went wrong. Please try again or call us.');
                  } finally {
                    setSubmitting(false);
                  }
                } else {
                  setSubmitted(true);
                }
              }}
            >
              {submitError && (
                <div className="bg-coral/10 border border-coral/30 rounded px-4 py-3 text-white/90 text-sm">
                  {submitError}
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-first-name" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    First name
                  </label>
                  <input
                    id="contact-first-name"
                    name="first_name"
                    type="text"
                    required
                    placeholder="First name"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-last-name" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Last name
                  </label>
                  <input
                    id="contact-last-name"
                    name="last_name"
                    type="text"
                    required
                    placeholder="Last name"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(305) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-address" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Address (where we'll come to you)
                </label>
                <input
                  id="contact-address"
                  name="address"
                  type="text"
                  placeholder="Street, city, ZIP"
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Service interested in
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white/60 focus:outline-none focus:border-champagne/50 transition-colors appearance-none"
                >
                  <option value="">Select a service</option>
                  <option value="essential">The Essential — from $175</option>
                  <option value="signature">The Signature — from $395</option>
                  <option value="pinnacle">The Pinnacle — from $795</option>
                  <option value="ceramic">Ceramic Coating Pro — from $1,200</option>
                  <option value="ppf">Paint Protection Film — from $2,800</option>
                  <option value="marine">Marine Detailing</option>
                  <option value="fleet">Fleet / Recurring Plan</option>
                  <option value="other">Other / Custom Quote</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-preferred-date" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Preferred date
                  </label>
                  <input
                    id="contact-preferred-date"
                    name="preferred_date"
                    type="date"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-preferred-time" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Preferred time
                  </label>
                  <input
                    id="contact-preferred-time"
                    name="preferred_time"
                    type="time"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-details" className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Vehicle & location notes
                </label>
                <textarea
                  id="contact-details"
                  name="details"
                  rows={3}
                  placeholder="e.g. 2022 Porsche 911, dark blue. Gate code, parking instructions..."
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-champagne/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-champagne hover:bg-champagne-light text-midnight py-3.5 text-sm font-semibold tracking-wider uppercase rounded transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending…' : 'Request Booking'}
              </button>
            </form>
            )}

            {/* Direct contact */}
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white/40 text-xs tracking-wider uppercase mb-2">Call Us</h4>
                <a href="tel:+13050000000" className="text-white text-lg font-display font-light hover:text-champagne transition-colors">
                  (305) 000-0000
                </a>
              </div>
              <div>
                <h4 className="text-white/40 text-xs tracking-wider uppercase mb-2">Email</h4>
                <a href="mailto:hello@codamiami.com" className="text-white text-lg font-display font-light hover:text-champagne transition-colors">
                  hello@codamiami.com
                </a>
              </div>
              <div>
                <h4 className="text-white/40 text-xs tracking-wider uppercase mb-2">Hours</h4>
                <p className="text-white/70 text-sm">7 days a week, 7am – 7pm</p>
              </div>
              <div>
                <h4 className="text-white/40 text-xs tracking-wider uppercase mb-2">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="https://instagram.com/codamiami" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="text-white/50 hover:text-champagne transition-colors">
                    <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                  <a href="https://facebook.com/codamiami" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="text-white/50 hover:text-champagne transition-colors">
                    <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map + service area */}
          <div>
            <div className="rounded-lg overflow-hidden mb-6" style={{ height: '360px' }}>
              <iframe
                title="CODA Miami Service Area"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114964.14774546774!2d-80.29949920258533!3d25.782390855498674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b0a20ec8c111%3A0xff96f271ddad4f65!2sMiami%2C%20FL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-white/5 rounded-lg p-6">
              <h4 className="text-white font-display text-xl font-light mb-4">Service Area</h4>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                We serve all of Miami-Dade County with a focus on these neighborhoods:
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                {[
                  'Brickell',
                  'Coral Gables',
                  'Coconut Grove',
                  'Key Biscayne',
                  'South Beach',
                  'Miami Beach',
                  'Aventura',
                  'Edgewater',
                  'Midtown',
                  'Pinecrest',
                  'Fisher Island',
                  'Bal Harbour',
                ].map((area) => (
                  <span key={area} className="text-white/60 text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-champagne rounded-full" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
