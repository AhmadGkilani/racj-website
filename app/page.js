'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GallerySection from '@/components/GallerySection';
import { useLanguage } from '@/components/LanguageProvider';

// ─── Translations ──────────────────────────────────────────────────────────────

const T = {
  en: {
    tagline: 'Royal Automobile Club of Jordan',
    hero_h1_1: 'More Than a Club.',
    hero_h1_2: 'A Way of Life.',
    hero_sub: 'Sport, wellness, fine dining & motorsport heritage —',
    hero_sub2: "Jordan's most distinguished club since 1953.",
    hero_meta: 'Established 1953\u00a0\u00a0·\u00a0\u00a0FIA Affiliated\u00a0\u00a0·\u00a0\u00a0Amman, Jordan',
    btn_membership: 'Explore Membership',
    btn_discover: 'Discover the Club',
    scroll: 'Scroll',

    stats: [
      { value: 'Est. 1953', label: 'Year Founded' },
      { value: '70+ Years', label: 'Of Excellence' },
      { value: 'FIA Affiliated', label: 'International Body' },
      { value: 'Amman, Jordan', label: 'Headquarters' },
    ],

    pillars_label: 'What We Do',
    pillars_heading: 'Four Pillars of Excellence',
    pillars: [
      {
        title: 'The Club',
        description:
          'A premier automotive lifestyle destination offering exclusive facilities, curated events, and world-class experiences for discerning members.',
      },
      {
        title: 'Motorsport',
        description:
          'Sanctioning and organizing celebrated motorsport events across Jordan — from desert rally to precision circuit racing.',
      },
      {
        title: 'Advocacy',
        description:
          "Championing the rights of Jordan's motorists, shaping road policy, and promoting a culture of safety and responsibility.",
      },
      {
        title: 'Drivers Training',
        description:
          'FIA-aligned training programmes for drivers of all levels — from first-time learners to advanced performance driving.',
      },
    ],
    learn_more: 'Learn More',

    news_label: 'Stay Informed',
    news_heading: 'Latest News & Events',
    view_all: 'View All News',
    read_more: 'Read More',
    news: [
      {
        date: 'March 15, 2026',
        category: 'Motorsport',
        title: 'Jordan Rally 2026 Registration Now Open',
        excerpt:
          'The annual Jordan Rally, a celebrated fixture in the regional motorsport calendar, opens registration for the 2026 season with an expanded route.',
      },
      {
        date: 'February 28, 2026',
        category: 'Membership',
        title: 'New Platinum Membership Tier Launched',
        excerpt:
          'RACJ introduces an exclusive Platinum tier with enhanced privileges, priority facility access, and dedicated concierge services for members.',
      },
      {
        date: 'February 10, 2026',
        category: 'Training',
        title: 'Training Centre Graduates 200th Student',
        excerpt:
          'The RACJ Training Centre celebrates a milestone as its Advanced Defensive Driving programme reaches its 200th graduate this year.',
      },
    ],
  },

  ar: {
    tagline: 'النادي الملكي للسيارات الأردني',
    hero_h1_1: 'أكثر من مجرد نادٍ.',
    hero_h1_2: 'أسلوب حياة.',
    hero_sub: 'رياضة، عافية، مطاعم راقية وتراث رياضة السيارات —',
    hero_sub2: 'أرقى أندية الأردن منذ عام 1953.',
    hero_meta: 'تأسس عام 1953\u00a0\u00a0·\u00a0\u00a0عضو في الاتحاد الدولي\u00a0\u00a0·\u00a0\u00a0عمّان، الأردن',
    btn_membership: 'استكشف العضوية',
    btn_discover: 'اكتشف النادي',
    scroll: 'تمرير',

    stats: [
      { value: '١٩٥٣', label: 'سنة التأسيس' },
      { value: '+٧٠ عامًا', label: 'من التميز' },
      { value: 'عضو FIA', label: 'الهيئة الدولية' },
      { value: 'عمّان، الأردن', label: 'المقر الرئيسي' },
    ],

    pillars_label: 'ما نقدمه',
    pillars_heading: 'أربعة ركائز للتميز',
    pillars: [
      {
        title: 'النادي',
        description:
          'وجهة حصرية لعشاق السيارات تقدم مرافق متميزة وفعاليات منتقاة وتجارب عالمية المستوى لأعضائها المميزين.',
      },
      {
        title: 'رياضة السيارات',
        description:
          'تنظيم والإشراف على فعاليات رياضة السيارات في الأردن — من رالي الصحراء إلى سباقات الحلبات الدقيقة.',
      },
      {
        title: 'المناصرة',
        description:
          'الدفاع عن حقوق السائقين الأردنيين وصياغة سياسات الطرق وتعزيز ثقافة السلامة والمسؤولية.',
      },
      {
        title: 'تدريب السائقين',
        description:
          'برامج تدريبية معتمدة من FIA لجميع مستويات السائقين — من المبتدئين حتى قيادة الأداء المتقدم.',
      },
    ],
    learn_more: 'اعرف المزيد',

    news_label: 'ابقَ على اطلاع',
    news_heading: 'آخر الأخبار والفعاليات',
    view_all: 'عرض جميع الأخبار',
    read_more: 'اقرأ المزيد',
    news: [
      {
        date: '١٥ مارس ٢٠٢٦',
        category: 'رياضة السيارات',
        title: 'تسجيل رالي الأردن 2026 مفتوح الآن',
        excerpt:
          'يفتح رالي الأردن السنوي باب التسجيل لموسم 2026 بمسار موسّع، ليواصل حضوره المميز في التقويم الإقليمي لرياضة السيارات.',
      },
      {
        date: '٢٨ فبراير ٢٠٢٦',
        category: 'العضوية',
        title: 'إطلاق درجة العضوية البلاتينية الجديدة',
        excerpt:
          'يُطلق النادي الملكي للسيارات الأردني درجة البلاتين الحصرية بمزايا معززة وأولوية في الوصول إلى المرافق وخدمات الكونسيرج.',
      },
      {
        date: '١٠ فبراير ٢٠٢٦',
        category: 'التدريب',
        title: 'مركز التدريب يُخرّج طالبه المئتين',
        excerpt:
          'يحتفل مركز تدريب النادي الملكي للسيارات الأردني بتخريج الطالب المئتين في برنامج القيادة الدفاعية المتقدمة هذا العام.',
      },
    ],
  },
};

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function ClubIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function MotorsportIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3a2 2 0 01-2-2v-4a2 2 0 012-2h3.5L9 7h6l2.5 2H21a2 2 0 012 2v4a2 2 0 01-2 2h-2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function AdvocacyIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l19-9-9 19-2-8-8-2z" />
    </svg>
  );
}

function TrainingIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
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

const PILLAR_ICONS = [ClubIcon, MotorsportIcon, AdvocacyIcon, TrainingIcon];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { lang } = useLanguage();
  const t = T[lang] ?? T.en;

  return (
    <div className="min-h-screen bg-white text-racj-navy font-body">

      <Navbar />

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
          {/* Deep red layered gradient */}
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
          {/* Subtle white grid texture */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
              backgroundSize: '90px 90px',
            }}
          />

          {/* Content */}
          <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-20">
            <p className="animate-fade-up text-white/70 text-[11px] tracking-[0.35em] uppercase mb-6">
              {t.tagline}
            </p>

            <h1 className="animate-fade-up-1 font-heading text-4xl sm:text-5xl md:text-7xl lg:text-[80px] text-white font-bold leading-[1.1] mb-6">
              {t.hero_h1_1}
              <br />
              <span className="italic opacity-90">{t.hero_h1_2}</span>
            </h1>

            {/* Animated divider */}
            <div className="animate-fade-up-2 flex items-center justify-center gap-4 my-8">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/50 animate-line-expand" />
              <div className="w-2 h-2 bg-white rotate-45 flex-shrink-0" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/50 animate-line-expand" />
            </div>

            <p className="animate-fade-up-2 text-white/80 text-lg md:text-xl leading-relaxed mb-4">
              {t.hero_sub}
              <br className="hidden sm:block" /> {t.hero_sub2}
            </p>

            <p className="animate-fade-up-3 text-white/45 text-sm tracking-[0.2em] mb-12">
              {t.hero_meta}
            </p>

            <div className="animate-fade-up-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/membership"
                className="w-full sm:w-auto px-9 py-4 bg-white text-racj-red font-semibold text-[12px] tracking-[0.2em] uppercase hover:bg-white/90 active:scale-95 transition-all duration-200"
              >
                {t.btn_membership}
              </a>
              <a
                href="#"
                className="w-full sm:w-auto px-9 py-4 border border-white/50 text-white text-[12px] tracking-[0.2em] uppercase hover:border-white hover:bg-white/10 active:scale-95 transition-all duration-200"
              >
                {t.btn_discover}
              </a>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
            <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">{t.scroll}</span>
            <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
          </div>
        </section>

        {/* ── STATS BAR ────────────────────────────────────────────────────── */}
        <section className="bg-[#F5F5F5] border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-200">
              {t.stats.map((stat) => (
                <div key={stat.label} className="text-center py-10 px-4 group">
                  <div className="font-heading text-2xl md:text-3xl text-racj-red font-bold mb-1.5 group-hover:scale-105 transition-transform duration-200">
                    {stat.value}
                  </div>
                  <div className="text-racj-navy/50 text-[10px] tracking-[0.25em] uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOUR PILLARS ─────────────────────────────────────────────────── */}
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* Header */}
            <div className="text-center mb-20">
              <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                {t.pillars_label}
              </p>
              <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                {t.pillars_heading}
              </h2>
              <div className="flex items-center justify-center gap-3 mt-7">
                <div className="h-px w-14 bg-racj-red/30" />
                <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
                <div className="h-px w-14 bg-racj-red/30" />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.pillars.map(({ title, description }, i) => {
                const Icon = PILLAR_ICONS[i];
                return (
                  <div
                    key={title}
                    className="group relative flex flex-col border border-gray-200 bg-white hover:border-racj-red/40 hover:shadow-lg p-8 transition-all duration-300 overflow-hidden"
                  >
                    {/* Animated top border */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-racj-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    {/* Corner accent */}
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gray-100 group-hover:border-racj-red/20 transition-colors duration-300" />

                    <div className="text-racj-red mb-7 group-hover:scale-110 transition-transform duration-300 w-fit">
                      <Icon />
                    </div>
                    <h3 className="font-heading text-xl text-racj-navy font-bold mb-3">
                      {title}
                    </h3>
                    <p className="text-racj-navy/60 text-sm leading-relaxed mb-8 flex-1">
                      {description}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-200"
                    >
                      {t.learn_more}
                      <ArrowRight />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── GALLERY ──────────────────────────────────────────────────────── */}
        <GallerySection />

        {/* ── NEWS SECTION ─────────────────────────────────────────────────── */}
        <section className="pt-28 pb-16 bg-[#F5F5F5]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">
                  {t.news_label}
                </p>
                <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">
                  {t.news_heading}
                </h2>
              </div>
              <a
                href="#"
                className="self-start md:self-auto inline-flex items-center gap-3 px-7 py-3.5 border border-racj-red text-racj-red text-[11px] tracking-[0.2em] uppercase hover:bg-racj-red hover:text-white transition-all duration-200 whitespace-nowrap"
              >
                {t.view_all}
                <ArrowRight />
              </a>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.news.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col bg-white border border-gray-200 hover:border-racj-red/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* Image placeholder */}
                  <div className="relative h-52 bg-[#E5E5E5] overflow-hidden flex items-center justify-center">
                    <span className="font-heading text-5xl font-bold text-[#CCCCCC] select-none">
                      RACJ
                    </span>
                    <span className="absolute bottom-4 left-5 text-[10px] tracking-[0.25em] uppercase text-racj-red font-semibold">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-7 flex flex-col flex-1">
                    <p className="text-racj-navy/40 text-xs tracking-wide mb-4">
                      {item.date}
                    </p>
                    <h3 className="font-heading text-lg text-racj-navy font-bold mb-3 leading-snug group-hover:text-racj-red transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-racj-navy/60 text-sm leading-relaxed mb-7 flex-1">
                      {item.excerpt}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-racj-red text-[11px] tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-200 w-fit"
                    >
                      {t.read_more}
                      <ArrowRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
