'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Icons ────────────────────────────────────────────────────────────────────

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.07 2.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function FaxIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 17 22 11 16 11" />
      <path d="M16 11V3H8v8H2v10h20V11H16z" />
      <rect x="8" y="15" width="8" height="6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ─── Contact info rows ────────────────────────────────────────────────────────

const INFO_ROWS = [
  {
    icon: PinIcon,
    label: 'Address',
    value: 'Queen Nour Street, Amman, Jordan',
  },
  {
    icon: PhoneIcon,
    label: 'Phone',
    value: '+962 6 585 0626',
    href: 'tel:+96265850626',
  },
  {
    icon: FaxIcon,
    label: 'Fax',
    value: '+962 6 581 8131',
  },
  {
    icon: MailIcon,
    label: 'Email',
    value: 'info@racj.jo',
    href: 'mailto:info@racj.jo',
  },
  {
    icon: ClockIcon,
    label: 'Opening Hours',
    value: 'Saturday – Thursday · 8:00 AM – 10:00 PM',
  },
];

const SUBJECT_OPTIONS = [
  'General Inquiry',
  'Membership',
  'Motorsport',
  'Training Center',
  'Events',
  'Other',
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-racj-navy font-body">

      <Navbar />

      <main>

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative flex flex-col justify-center items-center overflow-hidden pt-20">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 15% 50%, rgba(255,40,40,0.25) 0%, transparent 50%),
                radial-gradient(ellipse at 85% 20%, rgba(80,0,0,0.5) 0%, transparent 55%),
                linear-gradient(150deg, #CC0000 0%, #a30000 40%, #6b0000 100%)
              `,
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
              backgroundSize: '90px 90px',
            }}
          />
          <div className="relative z-10 text-center max-w-3xl mx-auto px-6 py-32">
            <p className="text-white/70 text-[11px] tracking-[0.35em] uppercase mb-5">
              Royal Automobile Club of Jordan
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl text-white font-bold leading-tight mb-6">
              Contact Us
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              We&rsquo;d love to hear from you.
            </p>
          </div>
        </section>

        {/* ── CONTACT INFO + FORM ───────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

              {/* ── LEFT: Contact Information ── */}
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-5">
                  Reach Out
                </p>
                <h2 className="font-heading text-4xl text-racj-navy font-bold mb-8">
                  Get In Touch
                </h2>
                <div className="h-px w-12 bg-racj-red/30 mb-10" />

                <div className="space-y-6 mb-10">
                  {INFO_ROWS.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-[#F5F5F5] flex items-center justify-center text-racj-red mt-0.5">
                        <Icon />
                      </div>
                      <div>
                        <p className="text-racj-navy/40 text-[10px] tracking-[0.2em] uppercase mb-1">{label}</p>
                        {href ? (
                          <a href={href} className="text-racj-navy/80 text-sm hover:text-racj-red transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-racj-navy/80 text-sm">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social media */}
                <div className="mb-8">
                  <p className="text-racj-navy/40 text-[10px] tracking-[0.2em] uppercase mb-4">Follow Us</p>
                  <div className="flex items-center gap-3">
                    <a
                      href="#"
                      className="w-10 h-10 bg-[#F5F5F5] flex items-center justify-center text-racj-red hover:bg-racj-red hover:text-white transition-all duration-200"
                      aria-label="Facebook"
                    >
                      <FacebookIcon />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-[#F5F5F5] flex items-center justify-center text-racj-red hover:bg-racj-red hover:text-white transition-all duration-200"
                      aria-label="Instagram"
                    >
                      <InstagramIcon />
                    </a>
                  </div>
                </div>

                {/* WhatsApp button */}
                <a
                  href="https://wa.me/96265850626"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#25D366] text-white font-semibold text-[12px] tracking-[0.15em] uppercase hover:bg-[#1ebe5d] active:scale-95 transition-all duration-200"
                >
                  <WhatsAppIcon size={18} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* ── RIGHT: Contact Form ── */}
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-5">
                  Send a Message
                </p>
                <h2 className="font-heading text-4xl text-racj-navy font-bold mb-8">
                  Write to Us
                </h2>
                <div className="h-px w-12 bg-racj-red/30 mb-10" />

                {submitted ? (
                  <div className="border border-gray-200 bg-[#F5F5F5] p-10 text-center">
                    <div className="w-12 h-12 bg-racj-red/10 flex items-center justify-center mx-auto mb-5">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#CC0000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-2xl text-racj-navy font-bold mb-3">Message Sent</h3>
                    <p className="text-racj-navy/60 text-sm leading-relaxed">
                      Thank you for reaching out. A member of our team will be in touch with you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Full Name */}
                    <div>
                      <label className="block text-racj-navy/60 text-[11px] tracking-[0.15em] uppercase mb-2">
                        Full Name <span className="text-racj-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors"
                      />
                    </div>

                    {/* Email + Phone row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-racj-navy/60 text-[11px] tracking-[0.15em] uppercase mb-2">
                          Email <span className="text-racj-red">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-racj-navy/60 text-[11px] tracking-[0.15em] uppercase mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+962 xx xxx xxxx"
                          className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-racj-navy/60 text-[11px] tracking-[0.15em] uppercase mb-2">
                        Subject <span className="text-racj-red">*</span>
                      </label>
                      <select
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-racj-navy focus:outline-none focus:border-racj-red transition-colors appearance-none"
                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230a1628' stroke-width='2' stroke-linecap='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                      >
                        <option value="" disabled>Select a subject</option>
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-racj-navy/60 text-[11px] tracking-[0.15em] uppercase mb-2">
                        Message <span className="text-racj-red">*</span>
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-racj-red text-white font-semibold text-[12px] tracking-[0.2em] uppercase hover:bg-[#b30000] active:scale-[0.99] transition-all duration-200"
                    >
                      Send Message
                    </button>

                  </form>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* ── MAP ──────────────────────────────────────────────────────────── */}
        <section className="bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-16 pb-4">
            <div className="text-center mb-10">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Location</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Find Us</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>
          </div>
          <div className="w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108938.54822470293!2d35.8560993!3d31.9515694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151b5fb85d7981af%3A0x631c30c0f8dc65e8!2sAmman%2C%20Jordan!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RACJ Location — Amman, Jordan"
            />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
