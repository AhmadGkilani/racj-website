'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Data ─────────────────────────────────────────────────────────────────────

const INDIVIDUAL_BENEFITS = [
  'Full access to all club facilities',
  'Gym & fitness centre access',
  'Swimming pool access',
  'Member discounts at all RACJ restaurants',
  'Priority access to motorsport events',
  'International Driving Permit (IDP) services',
  'Guest pass allocation (2 per month)',
  'Priority event booking',
];

const FAMILY_BENEFITS = [
  'Covers member, spouse & dependent children',
  'All Individual membership benefits',
  'Family activity programmes',
  'Kids\u2019 facilities & supervised play areas',
  'Additional guest passes (4 per month)',
  'Family priority event booking',
  'Children\u2019s sports coaching access',
  'Dedicated family lounge access',
];

const BENEFIT_TILES = [
  {
    title: 'Pool & Fitness',
    description: 'Full access to our Olympic-size pool, gym, and fitness facilities seven days a week.',
    icon: PoolIcon,
  },
  {
    title: 'Fine Dining',
    description: 'Exclusive member discounts across all RACJ restaurants and caf\u00e9s.',
    icon: DiningIcon,
  },
  {
    title: 'Motorsport Events',
    description: 'Priority access and member rates for all RACJ-sanctioned motorsport events.',
    icon: MotorsportIcon,
  },
  {
    title: 'Guest Passes',
    description: 'Bring friends and family as guests with monthly complimentary passes.',
    icon: GuestIcon,
  },
  {
    title: 'IDP Services',
    description: 'Convenient on-site International Driving Permit processing for members.',
    icon: IdpIcon,
  },
  {
    title: 'Priority Booking',
    description: 'First access to club events, court reservations, and special occasions.',
    icon: BookingIcon,
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Submit Your Inquiry',
    description: 'Fill out the membership inquiry form and tell us about yourself.',
  },
  {
    number: '02',
    title: 'Meet Our Team',
    description: 'A member of our team will reach out to walk you through the process.',
  },
  {
    number: '03',
    title: 'Welcome to RACJ',
    description: 'Complete your registration and begin enjoying all club privileges.',
  },
];

const FAQS = [
  {
    question: 'Can I bring guests to the club?',
    answer: 'Yes. Individual members receive 2 complimentary guest passes per month, and Family members receive 4. Additional guest passes can be purchased at the front desk.',
  },
  {
    question: 'Is there an age limit for membership?',
    answer: 'Membership is open to applicants aged 18 and above. Family memberships cover dependent children up to the age of 18, with student extensions available upon request.',
  },
  {
    question: 'What facilities are included in membership?',
    answer: 'All memberships include access to the gym, swimming pools, sports courts, restaurants, lounges, and club events. Certain premium programmes and coaching sessions may carry an additional fee.',
  },
  {
    question: 'How long does the application process take?',
    answer: 'The typical process takes 5\u20137 business days from inquiry submission to membership confirmation. Our team will keep you updated at each step.',
  },
];

// ─── Icons ────────────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function PoolIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h20" />
      <path d="M2 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
      <circle cx="12" cy="6" r="2" />
      <path d="M12 8v4" />
    </svg>
  );
}

function DiningIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1" />
      <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}

function MotorsportIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3a2 2 0 01-2-2v-4a2 2 0 012-2h3.5L9 7h6l2.5 2H21a2 2 0 012 2v4a2 2 0 01-2 2h-2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function GuestIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function IdpIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}

function BookingIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg
      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MembershipPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', type: '', message: '',
  });

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // placeholder — wire up to backend/email service
  }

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
              Become a Member
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              Join Jordan's most distinguished club and experience<br className="hidden sm:block" /> a lifestyle unlike any other.
            </p>
          </div>
        </section>

        {/* ── MEMBERSHIP TIERS ─────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Choose Your Plan</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Membership Tiers</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Individual */}
              <div className="border border-gray-200 bg-white p-8 flex flex-col">
                <p className="text-racj-red text-[10px] tracking-[0.3em] uppercase font-semibold mb-3">Individual</p>
                <h3 className="font-heading text-3xl text-racj-navy font-bold mb-2">Individual Membership</h3>
                <p className="text-racj-navy/55 text-sm mb-8">Single-person membership with full access to all RACJ facilities and services.</p>
                <ul className="space-y-3 mb-10 flex-1">
                  {INDIVIDUAL_BENEFITS.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-racj-navy/75">
                      <span className="text-racj-red mt-0.5 flex-shrink-0"><CheckIcon /></span>
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="#inquiry"
                  className="block text-center px-6 py-3.5 border border-racj-red text-racj-red text-[12px] tracking-[0.2em] uppercase hover:bg-racj-red hover:text-white transition-all duration-200"
                >
                  Enquire Now
                </a>
              </div>

              {/* Family — highlighted */}
              <div className="relative border-2 border-racj-red bg-white p-8 flex flex-col shadow-lg">
                {/* Recommended badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-racj-red text-white text-[10px] tracking-[0.25em] uppercase px-5 py-1.5 font-semibold">
                  Recommended
                </div>
                <p className="text-racj-red text-[10px] tracking-[0.3em] uppercase font-semibold mb-3">Family</p>
                <h3 className="font-heading text-3xl text-racj-navy font-bold mb-2">Family Membership</h3>
                <p className="text-racj-navy/55 text-sm mb-8">Covers member, spouse, and dependent children — the full club experience for the whole family.</p>
                <ul className="space-y-3 mb-10 flex-1">
                  {FAMILY_BENEFITS.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-racj-navy/75">
                      <span className="text-racj-red mt-0.5 flex-shrink-0"><CheckIcon /></span>
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="#inquiry"
                  className="block text-center px-6 py-3.5 bg-racj-red text-white text-[12px] tracking-[0.2em] uppercase hover:bg-racj-red/90 transition-all duration-200"
                >
                  Enquire Now
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* ── BENEFITS GRID ────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Member Privileges</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">What Membership Includes</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BENEFIT_TILES.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="group bg-white border border-gray-200 hover:border-racj-red/40 hover:shadow-md p-8 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <div className="text-racj-red mb-5 group-hover:scale-110 transition-transform duration-300 w-fit">
                    <Icon />
                  </div>
                  <h3 className="font-heading text-xl text-racj-navy font-bold mb-2">{title}</h3>
                  <p className="text-racj-navy/60 text-sm leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW TO JOIN ──────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">The Process</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">How to Join</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              {STEPS.map((step, i) => (
                <div key={step.number} className="relative flex flex-col items-center text-center px-8">
                  {/* Connector line */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-gray-200" />
                  )}
                  {/* Number circle */}
                  <div className="relative z-10 w-16 h-16 rounded-full border-2 border-racj-red flex items-center justify-center mb-6 bg-white">
                    <span className="font-heading text-racj-red text-lg font-bold">{step.number}</span>
                  </div>
                  <h3 className="font-heading text-xl text-racj-navy font-bold mb-3">{step.title}</h3>
                  <p className="text-racj-navy/60 text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INQUIRY FORM ─────────────────────────────────────────────────── */}
        <section id="inquiry" className="py-24 bg-[#F5F5F5]">
          <div className="max-w-[620px] mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Get in Touch</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Membership Inquiry</h2>
              <p className="text-racj-navy/55 text-sm mt-4 leading-relaxed">
                Fill out the form below and a member of our team will be in touch within 2 business days.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-racj-navy/60 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full border border-gray-200 bg-white px-4 py-3.5 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-racj-navy/60 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full border border-gray-200 bg-white px-4 py-3.5 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-racj-navy/60 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+962 xx xxx xxxx"
                  className="w-full border border-gray-200 bg-white px-4 py-3.5 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-racj-navy/60 mb-2">
                  Membership Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 bg-white px-4 py-3.5 text-sm text-racj-navy focus:outline-none focus:border-racj-red transition-colors duration-200 appearance-none"
                >
                  <option value="" disabled>Select a membership type</option>
                  <option value="individual">Individual</option>
                  <option value="family">Family</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-racj-navy/60 mb-2">
                  Message <span className="normal-case tracking-normal text-racj-navy/35">(optional)</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Any questions or additional information..."
                  className="w-full border border-gray-200 bg-white px-4 py-3.5 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-racj-red text-white py-4 text-[12px] tracking-[0.25em] uppercase font-semibold hover:bg-racj-red/90 active:scale-[0.99] transition-all duration-200"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-2xl mx-auto px-6">
            <div className="text-center mb-14">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Got Questions?</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-gray-100">
              {FAQS.map((faq, i) => (
                <div key={i}>
                  <button
                    className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-heading text-lg text-racj-navy font-semibold group-hover:text-racj-red transition-colors duration-200">
                      {faq.question}
                    </span>
                    <span className="text-racj-red flex-shrink-0">
                      <ChevronIcon open={openFaq === i} />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openFaq === i ? 'max-h-48 pb-5' : 'max-h-0'
                    }`}
                  >
                    <p className="text-racj-navy/65 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
