import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Data ─────────────────────────────────────────────────────────────────────

const TIMELINE = [
  {
    year: '1953',
    title: 'Founded in Amman',
    description:
      'The Royal Automobile Club of Jordan is established in Amman, becoming the kingdom\u2019s first official motoring authority and members\u2019 club.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    imageAlt: 'Vintage automobile',
  },
  {
    year: '1960s',
    title: 'FIA Affiliation',
    description:
      'RACJ becomes Jordan\u2019s official FIA-affiliated motorsport authority, sanctioning national events and representing the kingdom on the international motorsport stage.',
    image: 'https://images.unsplash.com/photo-1541348263662-e068662d82af?w=400',
    imageAlt: 'Motorsport racing',
  },
  {
    year: '1980s',
    title: 'Facility Expansion',
    description:
      'The club expands its estate to include sports courts, swimming pools, and dining facilities, evolving into a full-service lifestyle destination for Amman\u2019s families.',
    image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=400',
    imageAlt: 'Swimming pool',
  },
  {
    year: '2000s',
    title: 'Drivers Training Centre',
    description:
      'RACJ launches the region\u2019s first IRU-accredited Drivers Training Centre, setting a new standard for road safety education and professional driver development in Jordan.',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400',
    imageAlt: 'Driver training',
  },
  {
    year: 'Today',
    title: 'A Modern Lifestyle Club',
    description:
      'A full lifestyle members\u2019 club serving thousands of families across Jordan, offering world-class sport, fitness, dining, motorsport, and community programming.',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400',
    imageAlt: 'Modern fitness centre',
  },
];

const CARDS = [
  {
    title: 'Mission',
    body: 'To serve Jordan\u2019s motoring and lifestyle community with excellence, safety, and distinction — upholding the values of the Royal Automobile Club across every touchpoint.',
  },
  {
    title: 'Vision',
    body: 'To be the leading members\u2019 club in the Arab world, recognised for the quality of its facilities, the strength of its community, and the depth of its heritage.',
  },
  {
    title: 'Values',
    body: 'Integrity \u00b7 Excellence \u00b7 Community \u00b7 Heritage. These four principles guide every decision, programme, and service we deliver to our members and partners.',
  },
];

const AFFILIATIONS = [
  {
    abbr: 'FIA',
    name: 'F\u00e9d\u00e9ration Internationale de l\u2019Automobile',
    description: 'The world governing body for motorsport and the global advocate for the interests of road users.',
  },
  {
    abbr: 'IRU',
    name: 'International Road Union',
    description: 'The worldwide road transport organisation promoting safe, sustainable, and efficient mobility.',
  },
  {
    abbr: 'FIVA',
    name: 'F\u00e9d\u00e9ration Internationale V\u00e9hicules Anciens',
    description: 'The international federation dedicated to the preservation and promotion of historic vehicles.',
  },
  {
    abbr: 'AIT',
    name: 'Alliance Internationale de Tourisme',
    description: 'A global alliance of automobile and touring clubs representing the interests of motorists worldwide.',
  },
];

const LEADERSHIP = [
  { name: 'Walid S. Zaki',   title: 'President'        },
  { name: 'Khaldoun Elawi',  title: 'General Manager'  },
  { name: 'Board Member',    title: 'Director'          },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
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
              About RACJ
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              Seven decades of serving Jordan's motoring<br className="hidden sm:block" /> and lifestyle community.
            </p>
          </div>
        </section>

        {/* ── INTRO ────────────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

              {/* Quote */}
              <div className="lg:sticky lg:top-28">
                <div className="border-l-4 border-racj-red pl-8">
                  <p className="font-heading text-3xl md:text-4xl text-racj-navy font-bold leading-snug">
                    &ldquo;More than a club &mdash; a cornerstone of Jordanian life since 1953.&rdquo;
                  </p>
                </div>
                <div className="mt-8 pl-8">
                  <div className="h-px w-12 bg-racj-red/30 mb-4" />
                  <p className="text-racj-navy/45 text-sm tracking-widest uppercase">
                    Est. 1953 &nbsp;&middot;&nbsp; Amman, Jordan
                  </p>
                </div>
              </div>

              {/* Paragraph */}
              <div className="space-y-5 text-racj-navy/65 text-base leading-relaxed">
                <p>
                  The Royal Automobile Club of Jordan is the kingdom's oldest and most distinguished members' club. Founded in 1953, RACJ has spent over seven decades at the heart of Jordanian civic and cultural life — first as the nation's foremost motoring authority, and today as a full-service lifestyle destination for thousands of families across Amman.
                </p>
                <p>
                  As Jordan's official affiliate of the FIA, IRU, FIVA, and AIT, the club occupies a unique position at the intersection of international motorsport governance, road safety advocacy, and community leisure. These affiliations give RACJ a global reach and a mandate that goes well beyond the confines of any single facility.
                </p>
                <p>
                  Over the decades, RACJ has grown from a motoring authority into a richly layered institution — one that offers world-class sport, fitness, dining, and community programming within a beautifully maintained estate in the heart of Amman. It is a place where generations of Jordanian families have gathered, competed, celebrated, and belonged.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── TIMELINE ─────────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-4xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">History</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold mb-6">Our Journey</h2>
              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="mt-16 relative">
              {/* Desktop: center vertical red line */}
              <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-racj-red/20 hidden md:block" />

              <div className="space-y-12">
                {TIMELINE.map((item, i) => {
                  const isLeft = i % 2 === 0;
                  const Card = () => (
                    <div className={`bg-white shadow-sm overflow-hidden ${isLeft ? 'border-r-2 border-racj-red' : 'border-l-2 border-racj-red'}`}>
                      <div className="h-[180px] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className={`p-6 ${isLeft ? 'text-right' : ''}`}>
                        <p className="font-heading text-3xl text-racj-red font-bold mb-1">{item.year}</p>
                        <h3 className="font-heading text-lg text-racj-navy font-bold mb-2">{item.title}</h3>
                        <p className="text-racj-navy/60 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                  return (
                    <div key={item.year} className="relative">

                      {/* ── Desktop alternating layout ── */}
                      <div className="hidden md:grid grid-cols-[1fr_32px_1fr] items-center">

                        {/* Left cell */}
                        <div className="pr-0">
                          {isLeft && <Card />}
                        </div>

                        {/* Center dot */}
                        <div className="flex items-center justify-center">
                          <div className="w-4 h-4 rounded-full bg-racj-red ring-[6px] ring-[#F5F5F5] flex-shrink-0 z-10" />
                        </div>

                        {/* Right cell */}
                        <div className="pl-0">
                          {!isLeft && <Card />}
                        </div>

                      </div>

                      {/* ── Mobile stacked layout ── */}
                      <div className="md:hidden bg-white shadow-sm overflow-hidden border-l-2 border-racj-red">
                        <div className="h-[160px] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5">
                          <p className="font-heading text-2xl text-racj-red font-bold mb-1">{item.year}</p>
                          <h3 className="font-heading text-lg text-racj-navy font-bold mb-2">{item.title}</h3>
                          <p className="text-racj-navy/60 text-sm leading-relaxed">{item.description}</p>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── MISSION & VALUES ─────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">What We Stand For</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Mission & Values</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CARDS.map((card) => (
                <div
                  key={card.title}
                  className="relative border border-gray-200 bg-[#F5F5F5] p-8 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red" />
                  <h3 className="font-heading text-2xl text-racj-navy font-bold mb-4">{card.title}</h3>
                  <p className="text-racj-navy/60 text-sm leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AFFILIATIONS ─────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Global Partnerships</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Our International Affiliations</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {AFFILIATIONS.map((org) => (
                <div
                  key={org.abbr}
                  className="group relative bg-white border border-gray-200 hover:border-racj-red/30 hover:shadow-md transition-all duration-300 p-8 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red/25 group-hover:bg-racj-red transition-colors duration-300" />
                  <p className="font-heading text-5xl font-bold text-racj-red mb-4 leading-none">{org.abbr}</p>
                  <p className="text-racj-navy font-semibold text-sm mb-3 leading-snug">{org.name}</p>
                  <p className="text-racj-navy/55 text-sm leading-relaxed">{org.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LEADERSHIP ───────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Governance</p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Board of Directors</h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {LEADERSHIP.map((person) => (
                <div
                  key={person.name}
                  className="flex flex-col items-center text-center border border-gray-200 bg-white p-8 hover:border-racj-red/30 hover:shadow-md transition-all duration-300"
                >
                  {/* Avatar placeholder */}
                  <div className="w-20 h-20 rounded-full bg-[#E5E5E5] flex items-center justify-center mb-5 flex-shrink-0">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#BBBBBB" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-lg text-racj-navy font-bold mb-1">{person.name}</h3>
                  <p className="text-racj-red text-[11px] tracking-[0.2em] uppercase">{person.title}</p>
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
