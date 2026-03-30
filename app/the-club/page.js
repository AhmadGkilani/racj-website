import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Data ─────────────────────────────────────────────────────────────────────

const FACILITIES = [
  {
    title: 'Swimming Pools',
    description:
      'Multiple outdoor pools including an Olympic-size lap pool and a leisure pool, open year-round for members and their families.',
    icon: PoolIcon,
  },
  {
    title: 'Fitness Centre',
    description:
      'State-of-the-art gym equipment, daily group fitness classes, and certified personal training services tailored to your goals.',
    icon: FitnessIcon,
  },
  {
    title: 'Restaurants & Dining',
    description:
      'Multiple dining outlets ranging from relaxed terrace dining to refined à la carte experiences — all crafted for discerning palates.',
    icon: DiningIcon,
  },
  {
    title: 'Sports Courts',
    description:
      'Tennis, squash, football, and basketball courts available for member booking, with coaching programmes for all skill levels.',
    icon: SportsIcon,
  },
  {
    title: 'Kids & Family Zone',
    description:
      'Dedicated play areas, supervised activities, and curated family programming designed to keep younger members engaged and active.',
    icon: FamilyIcon,
  },
  {
    title: 'Event Spaces',
    description:
      'Elegant ballrooms and flexible meeting rooms available for private events, weddings, and corporate gatherings of all scales.',
    icon: EventIcon,
  },
];

const DINING = [
  {
    title: 'The Terrace',
    description:
      'Casual open-air dining set against lush club grounds. Perfect for relaxed lunches, evening gatherings, and weekend brunches.',
    hours: 'Daily · 8:00 AM – 11:00 PM',
  },
  {
    title: 'The Main Restaurant',
    description:
      'An elegant setting offering both buffet and à la carte menus — international cuisine curated by our in-house culinary team.',
    hours: 'Daily · 12:00 PM – 10:30 PM',
  },
  {
    title: 'The Poolside Café',
    description:
      'Light bites, fresh juices, and refreshing drinks served steps from the pool — ideal for a casual break between swims.',
    hours: 'Daily · 10:00 AM – 8:00 PM',
  },
];

// ─── Icons ────────────────────────────────────────────────────────────────────

function PoolIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h20" />
      <path d="M2 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
      <circle cx="12" cy="6" r="2" />
      <path d="M12 8v4" />
    </svg>
  );
}

function FitnessIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4v16M18 4v16M3 8h3M18 8h3M3 16h3M18 16h3M6 12h12" />
    </svg>
  );
}

function DiningIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1" />
      <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}

function SportsIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      <path d="M2 12h20" />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function EventIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TheClubPage() {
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
              The Club
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              A sanctuary of leisure, sport, and fine living<br className="hidden sm:block" /> in the heart of Amman.
            </p>
          </div>
        </section>

        {/* ── INTRO ────────────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-5">
              Since 1953
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold mb-8">
              Amman's Most Distinguished Members' Club
            </h2>
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="h-px w-14 bg-racj-red/30" />
              <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
              <div className="h-px w-14 bg-racj-red/30" />
            </div>
            <p className="text-racj-navy/65 text-lg leading-relaxed">
              The Royal Automobile Club of Jordan is Amman's premier destination for those who value excellence in leisure, sport, and lifestyle. Set within a beautifully maintained estate in the heart of the city, RACJ offers its members world-class facilities spanning fitness, aquatics, dining, sports, and private event hosting — all under one distinguished roof. More than a club, it is a community built on shared standards and a deep appreciation for the finer things in life.
            </p>
          </div>
        </section>

        {/* ── FACILITIES GRID ──────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                World-Class Amenities
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Our Facilities
              </h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FACILITIES.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="group relative bg-white border border-gray-200 hover:border-racj-red/30 hover:shadow-md transition-all duration-300 p-8 overflow-hidden"
                >
                  {/* Red top border that's always visible, brightens on hover */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red/30 group-hover:bg-racj-red transition-colors duration-300" />

                  <div className="flex items-start gap-6">
                    <div className="text-racj-red flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-racj-navy font-bold mb-2">{title}</h3>
                      <p className="text-racj-navy/60 text-sm leading-relaxed">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DINING ───────────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                Food & Beverage
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Dining at RACJ
              </h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DINING.map((venue) => (
                <div
                  key={venue.title}
                  className="group relative border border-gray-200 bg-white hover:border-racj-red/30 hover:shadow-md transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red/30 group-hover:bg-racj-red transition-colors duration-300" />

                  {/* Placeholder image area */}
                  <div className="h-44 bg-[#E5E5E5] flex items-center justify-center">
                    <span className="font-heading text-4xl font-bold text-[#CCCCCC] select-none">
                      RACJ
                    </span>
                  </div>

                  <div className="p-7">
                    <h3 className="font-heading text-xl text-racj-navy font-bold mb-3">{venue.title}</h3>
                    <p className="text-racj-navy/60 text-sm leading-relaxed mb-5">{venue.description}</p>
                    <div className="flex items-center gap-2 text-racj-red">
                      <ClockIcon />
                      <span className="text-[11px] tracking-wide text-racj-navy/50">{venue.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MEMBERSHIP CTA BANNER ────────────────────────────────────────── */}
        <section className="relative overflow-hidden py-24">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 20% 50%, rgba(255,40,40,0.2) 0%, transparent 60%),
                linear-gradient(135deg, #CC0000 0%, #8b0000 100%)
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
          <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
            <h2 className="font-heading text-4xl md:text-5xl text-white font-bold mb-5">
              Experience It For Yourself
            </h2>
            <p className="text-white/75 text-lg mb-10">
              Become a member and enjoy unlimited access to all club facilities.
            </p>
            <a
              href="/membership"
              className="inline-block px-10 py-4 bg-white text-racj-red font-semibold text-[12px] tracking-[0.2em] uppercase hover:bg-white/90 active:scale-95 transition-all duration-200"
            >
              Explore Membership
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
