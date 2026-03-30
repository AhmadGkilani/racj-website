'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Data ─────────────────────────────────────────────────────────────────────

const FEATURED = {
  category: 'Motorsport',
  date: 'March 15, 2026',
  title: 'Jordan Rally 2026 Registration Now Open',
  excerpt:
    'The annual Jordan Rally, a celebrated fixture in the regional motorsport calendar, opens registration for the 2026 season with an expanded route covering Wadi Rum and the Eastern Desert.',
  image: 'https://images.unsplash.com/photo-1541348263662-e068662d82af?w=1200',
};

const NEWS = [
  {
    category: 'Membership',
    date: 'February 28, 2026',
    title: 'New Platinum Membership Tier Launched',
    excerpt:
      'RACJ introduces an exclusive Platinum tier with enhanced privileges, priority facility access, and dedicated concierge services for members.',
  },
  {
    category: 'Training',
    date: 'February 10, 2026',
    title: 'Training Centre Graduates 200th Student',
    excerpt:
      'The RACJ Training Centre celebrates a milestone as its Advanced Defensive Driving programme reaches its 200th graduate this year.',
  },
  {
    category: 'Motorsport',
    date: 'January 22, 2026',
    title: 'RACJ Hosts FIA Region 1 Meeting',
    excerpt:
      'Jordan welcomed FIA Region 1 delegates to Amman for an annual governance meeting hosted by RACJ, reinforcing Jordan\'s standing in international motorsport.',
  },
  {
    category: 'The Club',
    date: 'January 5, 2026',
    title: 'Club Facilities Renovation Complete',
    excerpt:
      'A comprehensive renovation of the main clubhouse, fitness centre, and pool terrace has been completed, elevating the member experience across all facilities.',
  },
  {
    category: 'Advocacy',
    date: 'December 18, 2025',
    title: 'Road Safety Campaign Reaches 10,000 Students',
    excerpt:
      'RACJ\'s national road safety awareness programme has reached over 10,000 students across Jordanian schools, marking a significant milestone in public education.',
  },
  {
    category: 'Events',
    date: 'December 5, 2025',
    title: 'Annual Gala Dinner Recap',
    excerpt:
      'The RACJ Annual Gala Dinner brought together members, partners, and dignitaries for an evening celebrating seven decades of excellence and community.',
  },
];

const EVENTS = [
  {
    day: '18',
    month: 'APR',
    name: 'Jordan National Rally',
    location: 'Wadi Rum, Jordan',
    description: 'Multi-stage desert rally through the iconic landscapes of Wadi Rum.',
  },
  {
    day: '3',
    month: 'MAY',
    name: 'Amman City Sprint',
    location: 'Amman Motor Circuit',
    description: 'High-energy circuit sprint open to a range of car categories.',
  },
  {
    day: '12',
    month: 'JUN',
    name: 'Desert Challenge Cup',
    location: 'Eastern Desert, Jordan',
    description: 'Off-road endurance challenge testing skill and navigational precision.',
  },
  {
    day: '7',
    month: 'JUL',
    name: 'RACJ Summer Concours',
    location: 'RACJ Club Grounds, Amman',
    description: 'Annual concours d\'élégance celebrating classic and historic automobiles.',
  },
];

const NEWS_IMAGE = 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600';

// ─── Icons ────────────────────────────────────────────────────────────────────

function ArrowRight({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NewsPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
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
              News &amp; Events
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              Stay up to date with everything happening at RACJ.
            </p>
          </div>
        </section>

        {/* ── FEATURED ARTICLE ─────────────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="flex items-center gap-3 mb-10">
              <div className="h-px w-8 bg-racj-red/30" />
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase">Featured Story</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 border border-gray-200 overflow-hidden group hover:border-racj-red/30 hover:shadow-xl transition-all duration-300">

              {/* Image */}
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <img
                  src={FEATURED.image}
                  alt={FEATURED.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-racj-navy/20" />
                {/* Featured badge */}
                <div className="absolute top-5 left-5 bg-racj-red px-3 py-1 text-white text-[10px] font-bold tracking-[0.2em] uppercase">
                  Featured
                </div>
              </div>

              {/* Content */}
              <div className="p-10 lg:p-14 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-racj-red text-[10px] tracking-[0.25em] uppercase font-semibold">
                    {FEATURED.category}
                  </span>
                  <span className="text-racj-navy/20">·</span>
                  <span className="text-racj-navy/45 text-xs">{FEATURED.date}</span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl text-racj-navy font-bold leading-snug mb-5 group-hover:text-racj-red transition-colors duration-200">
                  {FEATURED.title}
                </h2>
                <p className="text-racj-navy/60 text-base leading-relaxed mb-8">
                  {FEATURED.excerpt}
                </p>
                <a
                  href="#"
                  className="self-start inline-flex items-center gap-3 px-7 py-3.5 bg-racj-red text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#b30000] active:scale-95 transition-all duration-200"
                >
                  Read More
                  <ArrowRight />
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* ── NEWS GRID ────────────────────────────────────────────────────── */}
        <section className="pb-20 pt-4 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="flex items-center justify-between gap-6 mb-12">
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-3">All Stories</p>
                <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Latest News</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {NEWS.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col bg-white border border-gray-200 hover:border-racj-red/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={NEWS_IMAGE}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-racj-red/0 group-hover:bg-racj-red/20 transition-colors duration-300" />
                    {/* Category badge */}
                    <span className="absolute bottom-4 left-4 text-[10px] tracking-[0.2em] uppercase text-racj-red font-semibold bg-white/90 px-2.5 py-1">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-racj-navy/40 text-xs tracking-wide mb-3">{item.date}</p>
                    <h3 className="font-heading text-lg text-racj-navy font-bold mb-3 leading-snug group-hover:text-racj-red transition-colors duration-200 flex-1">
                      {item.title}
                    </h3>
                    <p className="text-racj-navy/55 text-sm leading-relaxed mb-5">
                      {item.excerpt}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-200 w-fit"
                    >
                      Read More
                      <ArrowRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* ── UPCOMING EVENTS ──────────────────────────────────────────────── */}
        <section className="py-20 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="flex items-center justify-between gap-6 mb-12">
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-3">2026 Calendar</p>
                <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Upcoming Events</h2>
              </div>
              <a
                href="/motorsport"
                className="hidden sm:inline-flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase hover:gap-3 transition-all duration-200 whitespace-nowrap"
              >
                All Events <ArrowRight />
              </a>
            </div>

            {/* Horizontally scrollable row */}
            <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-6 px-6 lg:-mx-10 lg:px-10 scrollbar-hide">
              {EVENTS.map((event) => (
                <div
                  key={event.name}
                  className="flex-shrink-0 snap-start w-[280px] sm:w-[300px] bg-white border border-gray-200 hover:border-racj-red/30 hover:shadow-md transition-all duration-300 overflow-hidden group"
                >
                  {/* Date block */}
                  <div className="bg-racj-red px-6 py-5">
                    <p className="font-heading text-4xl text-white font-bold leading-none">{event.day}</p>
                    <p className="text-white/70 text-[11px] tracking-[0.3em] uppercase mt-1">{event.month} 2026</p>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-lg text-racj-navy font-bold mb-2 group-hover:text-racj-red transition-colors duration-200">
                      {event.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-racj-navy/45 text-xs mb-3">
                      <PinIcon />
                      <span>{event.location}</span>
                    </div>
                    <p className="text-racj-navy/55 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── NEWSLETTER ───────────────────────────────────────────────────── */}
        <section className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-2xl mx-auto px-6 text-center">

            <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Newsletter</p>
            <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold mb-4">
              Stay in the Loop
            </h2>
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-14 bg-racj-red/30" />
              <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
              <div className="h-px w-14 bg-racj-red/30" />
            </div>
            <p className="text-racj-navy/55 text-base mb-10">
              Subscribe to the RACJ newsletter for updates on events, motorsport and club news.
            </p>

            {subscribed ? (
              <div className="border border-gray-200 bg-[#F5F5F5] px-8 py-6 inline-flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CC0000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-racj-navy/70 text-sm tracking-wide">You&rsquo;re subscribed. Thank you!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 border border-gray-200 sm:border-r-0 px-5 py-3.5 text-sm text-racj-navy placeholder:text-racj-navy/30 focus:outline-none focus:border-racj-red transition-colors"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-racj-red text-white text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-[#b30000] transition-colors duration-200 border border-racj-red whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
