'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from './LanguageProvider';

const NAV_LINKS = [
  { en: 'About',           ar: 'عن النادي',          href: '/about'           },
  { en: 'The Club',        ar: 'النادي',              href: '/the-club'        },
  { en: 'Motorsport',      ar: 'رياضة السيارات',      href: '/motorsport'      },
  { en: 'Membership',      ar: 'العضوية',             href: '/membership'      },
  { en: 'Training Center', ar: 'مركز التدريب',        href: '/training-center' },
  { en: 'News',            ar: 'الأخبار',             href: '/news'            },
  { en: 'Contact',         ar: 'اتصل بنا',            href: '/contact'         },
];

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const isAr = lang === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const LangToggle = ({ size = '11px' }) => (
    <div className="flex items-center gap-2" style={{ fontSize: size, letterSpacing: '0.2em' }}>
      <button
        onClick={() => setLang('en')}
        className={`font-semibold transition-colors ${!isAr ? 'text-racj-red' : 'text-racj-navy/45 hover:text-racj-red'}`}
      >
        EN
      </button>
      <span className="text-racj-navy/20">|</span>
      <button
        onClick={() => setLang('ar')}
        className={`font-semibold transition-colors ${isAr ? 'text-racj-red' : 'text-racj-navy/45 hover:text-racj-red'}`}
      >
        AR
      </button>
    </div>
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white transition-all duration-300 ${
        scrolled
          ? 'shadow-[0_2px_24px_rgba(0,0,0,0.10)]'
          : 'shadow-[0_1px_0_rgba(0,0,0,0.06)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="/" className="flex items-center overflow-hidden">
            <img
              src="/images/racj-logo.png"
              alt="Royal Automobile Club of Jordan"
              className="block"
              style={{ height: '60px', width: 'auto' }}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.en}
                href={link.href}
                className={`text-[13px] tracking-wide text-racj-navy/65 hover:text-racj-red transition-colors duration-200 relative group ${isAr ? 'font-body' : ''}`}
              >
                {isAr ? link.ar : link.en}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-racj-red group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop right: lang toggle only */}
          <div className="hidden lg:flex items-center">
            <LangToggle />
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-racj-red p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-gray-100 px-6 pt-6 pb-8 shadow-lg">
          <nav className="flex flex-col gap-1 mb-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.en}
                href={link.href}
                className={`text-racj-navy/65 hover:text-racj-red py-3 border-b border-gray-100 text-sm tracking-wide transition-colors ${isAr ? 'text-right' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {isAr ? link.ar : link.en}
              </a>
            ))}
          </nav>
          <LangToggle size="12px" />
        </div>
      </div>
    </header>
  );
}
