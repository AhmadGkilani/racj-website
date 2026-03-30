import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  { value: '60+ Years', label: 'Of Motorsport' },
  { value: 'FIA', label: 'Affiliated' },
  { value: "Jordan's #1", label: 'Rally Organizer' },
];

const EVENTS = [
  {
    name: 'Jordan National Rally',
    date: 'April 18, 2026',
    dateBadge: 'APR 18',
    location: 'Wadi Rum, Jordan',
    description:
      'The flagship event of the RACJ motorsport calendar. Competitors navigate dramatic desert terrain across multi-stage rally routes through Wadi Rum\u2019s iconic landscapes.',
  },
  {
    name: 'Amman City Sprint',
    date: 'May 3, 2026',
    dateBadge: 'MAY 3',
    location: 'Amman Motor Circuit',
    description:
      'A high-energy circuit sprint held at the Amman Motor Circuit, open to a range of categories from standard road cars to full competition vehicles.',
  },
  {
    name: 'Desert Challenge Cup',
    date: 'June 12, 2026',
    dateBadge: 'JUN 12',
    location: 'Eastern Desert, Jordan',
    description:
      'An off-road endurance challenge set across the rugged terrain of Jordan\u2019s eastern desert — testing driver skill, vehicle preparation, and navigational precision.',
  },
];

const GALLERY_IMAGE = 'https://images.unsplash.com/photo-1541348263662-e068662d82af?w=800';

const GALLERY_ALTS = [
  'Rally car on desert track',
  'Motorsport race action',
  'Rally stage start',
  'Race car on circuit',
  'Desert rally stage',
  'Motorsport podium',
];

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
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MotorsportPage() {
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
              Motorsport
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              Jordan&rsquo;s official FIA-affiliated motorsport authority<br className="hidden sm:block" /> since the 1960s.
            </p>
          </div>
        </section>

        {/* ── INTRO ────────────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Left: paragraph */}
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-5">
                  The Governing Body
                </p>
                <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold mb-7">
                  Jordan&rsquo;s Motorsport Authority
                </h2>
                <div className="h-px w-12 bg-racj-red/30 mb-7" />
                <div className="space-y-4 text-racj-navy/65 text-base leading-relaxed">
                  <p>
                    As Jordan&rsquo;s official affiliate of the F&eacute;d&eacute;ration Internationale de l&rsquo;Automobile, RACJ serves as the kingdom&rsquo;s sole governing body for competitive motorsport. This mandate covers the organisation, sanctioning, and regulation of all nationally recognised motorsport events on Jordanian soil.
                  </p>
                  <p>
                    From iconic multi-stage desert rallies through Wadi Rum to precision circuit racing at the Amman Motor Circuit, RACJ has spent over six decades building a motorsport culture that continues to grow in scale and international recognition.
                  </p>
                  <p>
                    The club works closely with regional and international federations to bring world-class competition to Jordan, while simultaneously nurturing the next generation of Jordanian drivers through structured development programmes.
                  </p>
                </div>
              </div>

              {/* Right: stat block */}
              <div className="grid grid-cols-1 gap-5">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="group relative border border-gray-200 bg-white hover:border-racj-red/30 hover:shadow-md transition-all duration-300 p-8 overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-racj-red/25 group-hover:bg-racj-red transition-colors duration-300" />
                    <div className="pl-6">
                      <p className="font-heading text-4xl text-racj-red font-bold mb-1">{stat.value}</p>
                      <p className="text-racj-navy/50 text-[11px] tracking-[0.25em] uppercase">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* ── EVENTS ───────────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                2026 Season
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Upcoming Events
              </h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EVENTS.map((event) => (
                <article
                  key={event.name}
                  className="group flex flex-col bg-white border border-gray-200 hover:border-racj-red/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* Image with date badge */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1541348263662-e068662d82af?w=800"
                      alt={event.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Red tint on hover */}
                    <div className="absolute inset-0 bg-racj-red/0 group-hover:bg-racj-red/20 transition-colors duration-300" />
                    {/* Date badge */}
                    <div className="absolute top-4 left-4 bg-racj-red px-3 py-1.5 text-white text-[10px] font-bold tracking-[0.2em] uppercase">
                      {event.dateBadge}
                    </div>
                  </div>

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center gap-1.5 text-racj-navy/45 text-xs mb-4">
                      <PinIcon />
                      <span>{event.location}</span>
                    </div>
                    <h3 className="font-heading text-xl text-racj-navy font-bold mb-3 leading-snug group-hover:text-racj-red transition-colors duration-200">
                      {event.name}
                    </h3>
                    <p className="text-racj-navy/60 text-sm leading-relaxed mb-7 flex-1">
                      {event.description}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-200 w-fit"
                    >
                      Learn More
                      <ArrowRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FIA SECTION ──────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                International Recognition
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Our FIA Affiliation
              </h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              {/* Left: explanation */}
              <div className="space-y-5 text-racj-navy/65 text-base leading-relaxed">
                <p>
                  The F&eacute;d&eacute;ration Internationale de l&rsquo;Automobile is the world&rsquo;s foremost motorsport governing body — the organisation behind Formula 1, the World Rally Championship, and hundreds of other international series. Affiliation with the FIA is the highest credential a national motorsport authority can hold.
                </p>
                <p>
                  RACJ has held official FIA affiliation since the 1960s, giving the club the authority to sanction internationally recognised motorsport events, issue FIA competition licences, and represent Jordanian motorsport at the highest levels of global governance.
                </p>
                <p>
                  This affiliation ensures that every event RACJ organises meets international safety standards, and that Jordanian drivers competing abroad do so under credentials recognised worldwide. It is the foundation upon which RACJ&rsquo;s entire motorsport mandate is built.
                </p>
              </div>

              {/* Right: FIA block */}
              <div className="relative border border-gray-200 bg-[#F5F5F5] p-6 md:p-10 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red" />
                <p className="font-heading text-[52px] md:text-[80px] leading-none text-racj-red font-bold mb-6 select-none">
                  FIA
                </p>
                <p className="font-heading text-lg text-racj-navy font-bold mb-3">
                  F&eacute;d&eacute;ration Internationale de l&rsquo;Automobile
                </p>
                <p className="text-racj-navy/60 text-sm leading-relaxed mb-6">
                  The world governing body for motorsport and the global advocate for the interests of road users. Founded in 1904, the FIA represents more than 245 member organisations in 146 countries.
                </p>
                <div className="flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase font-semibold">
                  <div className="w-4 h-px bg-racj-red" />
                  RACJ Affiliated Since the 1960s
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── PHOTO GALLERY ────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="text-center mb-14">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Photo Gallery</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">On The Track</h2>
              <div className="flex items-center justify-center gap-3 mt-6 mb-5">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {GALLERY_ALTS.map((alt, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden aspect-[4/3]"
                >
                  <img
                    src={GALLERY_IMAGE}
                    alt={alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-racj-red/0 group-hover:bg-racj-red/25 transition-colors duration-300" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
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
              Get Behind the Wheel
            </h2>
            <p className="text-white/75 text-lg mb-10">
              Join RACJ and be part of Jordan&rsquo;s motorsport community.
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
