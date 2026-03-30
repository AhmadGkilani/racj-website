import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  { value: 'IRU', label: 'Accredited' },
  { value: '12', label: 'Training Vehicles' },
  { value: '8', label: 'Professional Trainers' },
];

const COURSES = [
  {
    title: 'CPC Manager Course',
    description:
      'Certificate of Professional Competence for transport managers — an internationally recognised qualification awarded by IRU Geneva. Essential for anyone managing road transport operations professionally.',
    icon: CertIcon,
  },
  {
    title: 'ADR Bulk Course',
    description:
      'Accredited training for the transport of dangerous goods in bulk form. Covers regulations, safety procedures, and emergency response as required under the ADR international agreement.',
    icon: HazardIcon,
  },
  {
    title: 'ADR Tanks Course',
    description:
      'Specialised training for the transport of dangerous goods in tanks. Covers tank vehicle operations, loading and unloading procedures, and compliance with international ADR standards.',
    icon: TankIcon,
  },
  {
    title: 'Defensive Driving',
    description:
      'Practical on-road training focused on hazard awareness, anticipation, and accident prevention. Suitable for all drivers — from private motorists to commercial fleet operators.',
    icon: ShieldIcon,
  },
];

const ACCREDITATIONS = [
  {
    abbr: 'IRU',
    name: 'International Road Transport Union',
    description:
      'The worldwide road transport organisation based in Geneva. IRU accreditation is the gold standard for professional transport training, recognised in over 100 countries. RACJ is the only IRU-accredited training centre in Jordan.',
  },
  {
    abbr: 'ADR',
    name: 'Accord Dangereux Routier',
    description:
      'The European Agreement concerning the International Carriage of Dangerous Goods by Road. ADR certification is a mandatory international requirement for drivers transporting hazardous materials across borders.',
  },
];

// ─── Icons ────────────────────────────────────────────────────────────────────

function CertIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function HazardIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function TankIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="9" rx="9" ry="5" />
      <path d="M3 9v6c0 2.76 4.03 5 9 5s9-2.24 9-5V9" />
      <path d="M12 4v0" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function ArrowRight({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TrainingCenterPage() {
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
              Drivers Training<br className="hidden sm:block" /> Center
            </h1>
            <div className="flex items-center justify-center gap-4 my-7">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/50" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/50" />
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              The first IRU-accredited drivers training facility<br className="hidden sm:block" /> in the region.
            </p>
          </div>
        </section>

        {/* ── INTRO ────────────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Left: paragraphs */}
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-5">
                  About the Centre
                </p>
                <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold mb-7">
                  Jordan&rsquo;s Premier<br /> Training Facility
                </h2>
                <div className="h-px w-12 bg-racj-red/30 mb-7" />
                <div className="space-y-4 text-racj-navy/65 text-base leading-relaxed">
                  <p>
                    The RACJ Drivers Training Center is the only IRU-accredited professional road transport training facility in Jordan. Established under the mandate of the Royal Automobile Club of Jordan, the centre operates to the highest international standards set by the International Road Transport Union in Geneva.
                  </p>
                  <p>
                    Our programmes cover the full spectrum of professional driver development — from internationally recognised certifications for transport managers to specialised ADR courses for the safe handling of dangerous goods, as well as practical defensive driving for everyday motorists.
                  </p>
                  <p>
                    All courses are delivered by a team of eight certified professional trainers using a dedicated on-site training track and a fleet of twelve modern training vehicles — providing a structured, safe, and internationally benchmarked learning environment.
                  </p>
                </div>
              </div>

              {/* Right: stat tiles */}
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

        {/* ── COURSES ──────────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                What We Offer
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Our Courses
              </h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {COURSES.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="group relative flex flex-col bg-white border border-gray-200 hover:border-racj-red/40 hover:shadow-lg p-8 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <div className="text-racj-red mb-6 group-hover:scale-110 transition-transform duration-300 w-fit">
                    <Icon />
                  </div>
                  <h3 className="font-heading text-xl text-racj-navy font-bold mb-3">{title}</h3>
                  <p className="text-racj-navy/60 text-sm leading-relaxed mb-8 flex-1">{description}</p>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-200 w-fit"
                  >
                    Enquire About This Course
                    <ArrowRight />
                  </a>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── ACCREDITATION ────────────────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="text-center mb-16">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                Global Standards
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                Internationally Accredited
              </h2>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ACCREDITATIONS.map((item) => (
                <div
                  key={item.abbr}
                  className="relative border border-gray-200 bg-[#F5F5F5] p-6 md:p-10 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red" />
                  <p className="font-heading text-[52px] md:text-[72px] leading-none text-racj-red font-bold mb-5 select-none">
                    {item.abbr}
                  </p>
                  <p className="font-heading text-lg text-racj-navy font-bold mb-3">{item.name}</p>
                  <p className="text-racj-navy/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── FACILITIES ───────────────────────────────────────────────────── */}
        <section className="py-24 bg-[#F5F5F5]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Left: description */}
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-5">
                  Infrastructure
                </p>
                <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold mb-7">
                  Our Facilities
                </h2>
                <div className="h-px w-12 bg-racj-red/30 mb-7" />
                <div className="space-y-4 text-racj-navy/65 text-base leading-relaxed">
                  <p>
                    The RACJ Training Center operates a dedicated on-site training track designed to simulate a wide range of real-world driving conditions — from urban intersections and highway manoeuvres to hazard response scenarios.
                  </p>
                  <p>
                    Our fleet of twelve modern training vehicles spans multiple categories, including passenger cars, light commercial vehicles, and heavy transport units — ensuring trainees gain hands-on experience in the vehicle class most relevant to their certification.
                  </p>
                  <p>
                    All training is conducted under the direct supervision of eight certified professional trainers, each qualified to international IRU and ADR standards and committed to delivering a structured, measurable learning outcome for every participant.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-10">
                  {[
                    { value: '12', label: 'Training Vehicles' },
                    { value: '8', label: 'Certified Trainers' },
                    { value: 'IRU', label: 'Accredited' },
                    { value: 'ADR', label: 'Certified' },
                  ].map((s) => (
                    <div key={s.label} className="border border-gray-200 bg-white p-5">
                      <p className="font-heading text-2xl text-racj-red font-bold mb-0.5">{s.value}</p>
                      <p className="text-racj-navy/50 text-[10px] tracking-[0.2em] uppercase">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: image */}
              <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[520px]">
                <img
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800"
                  alt="Drivers training on track"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-racj-navy/10" />
              </div>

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
              Start Your Training Today
            </h2>
            <p className="text-white/75 text-lg mb-10">
              Contact us to enrol in any of our internationally accredited courses.
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-4 bg-white text-racj-red font-semibold text-[12px] tracking-[0.2em] uppercase hover:bg-white/90 active:scale-95 transition-all duration-200"
            >
              Get In Touch
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
