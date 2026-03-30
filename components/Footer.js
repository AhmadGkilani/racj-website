const AFFILIATIONS = [
  { abbr: 'FIA', full: "F\u00e9d\u00e9ration Internationale de l\u2019Automobile" },
  { abbr: 'IRU', full: 'International Road Union' },
  { abbr: 'FIVA', full: 'Fédération Intl. Véhicules Anciens' },
  { abbr: 'AIT', full: 'Alliance Internationale de Tourisme' },
];

const FOOTER_LINKS = [
  { label: 'About RACJ', href: '/about' },
  { label: 'The Club', href: '/the-club' },
  { label: 'Motorsport', href: '/motorsport' },
  { label: 'Membership', href: '/membership' },
  { label: 'Training Centre', href: '/training-center' },
  { label: 'News', href: '/news' },
];

const FOOTER_SERVICES = [
  'Roadside Assistance',
  'Vehicle Testing',
  'Drivers Licensing',
  'Rally Events',
  'Club Facilities',
  'Members Benefits',
];

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-racj-navy border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-8">

        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div>
            <a href="/" className="inline-flex mb-5">
              <img
                src="/images/racj-logo.png"
                alt="Royal Automobile Club of Jordan"
                className="block"
                style={{ height: '52px', width: 'auto' }}
              />
            </a>
            <div className="h-px w-10 bg-racj-red/40 mb-5" />
            <p className="text-white/45 text-sm leading-relaxed">
              Proudly serving Jordan's motorists and motorsport community since 1953.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-racj-red text-[10px] tracking-[0.25em] uppercase font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-white/45 text-sm hover:text-white hover:pl-1 transition-all duration-200 inline-block"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-racj-red text-[10px] tracking-[0.25em] uppercase font-semibold mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/45 text-sm hover:text-white hover:pl-1 transition-all duration-200 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-racj-red text-[10px] tracking-[0.25em] uppercase font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-white/45 text-sm">
                <span className="text-racj-red mt-0.5 flex-shrink-0"><PinIcon /></span>
                <span>Queen Nour Street<br />Amman, Jordan</span>
              </li>
              <li className="flex items-center gap-3 text-white/45 text-sm">
                <span className="text-racj-red flex-shrink-0"><PhoneIcon /></span>
                <a href="tel:+96265850626" className="hover:text-white transition-colors">
                  +962 6 585 0626
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/45 text-sm">
                <span className="text-racj-red flex-shrink-0"><MailIcon /></span>
                <a href="mailto:info@racj.jo" className="hover:text-white transition-colors">
                  info@racj.jo
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliations */}
        <div className="border-t border-white/10 py-10">
          <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase text-center mb-8">
            International Affiliations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {AFFILIATIONS.map(({ abbr, full }) => (
              <div key={abbr} className="text-center group cursor-default">
                <div className="font-heading text-xl font-bold tracking-widest text-white/30 group-hover:text-white/70 transition-colors duration-200">
                  {abbr}
                </div>
                <div className="text-[8px] tracking-wider text-white/20 group-hover:text-white/40 transition-colors duration-200 mt-1 max-w-[100px] leading-tight">
                  {full}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Royal Automobile Club of Jordan. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/25 text-xs hover:text-white/60 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
