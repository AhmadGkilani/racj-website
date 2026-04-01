# RACJ Website — Claude Instructions

## Project Overview
This is the official website for the **Royal Automobile Club of Jordan (RACJ)**, built as a pitch/presentation site. It uses **Next.js 14 App Router**, **Tailwind CSS v3**, and **JavaScript** (no TypeScript).

## Tech Stack
- **Framework**: Next.js 14, App Router (no Pages Router)
- **Styling**: Tailwind CSS v3 with custom design tokens
- **Fonts**: Playfair Display (`font-heading`) + Inter (`font-body`) via `next/font/google`
- **Language**: JavaScript only — do NOT add TypeScript

## Design System
### Colors
```
racj-navy:  #0a1628   (dark navy — text, footer background)
racj-red:   #CC0000   (primary accent — buttons, borders, headings)
racj-cream: #f5f0e8   (unused currently)
racj-dark:  #060e1a   (unused currently)
```
### Typography
- Headings: `font-heading` (Playfair Display) — serif, used for all section titles and display text
- Body: `font-body` (Inter) — sans-serif, used for all paragraph text
### Design Language
- White background pages with `#F5F5F5` alternating sections
- Red (#CC0000) accents on borders, buttons, icons
- Hero sections: layered red radial + linear gradient with white grid texture overlay
- Cards: white background, `border border-gray-200`, hover → `border-racj-red/30 shadow-lg`
- Animated top-border on cards: `scale-x-0 group-hover:scale-x-100`
- Section headings pattern: red overline label → large Playfair heading → diamond divider

## Shared Components
- `components/Navbar.js` — `'use client'`, scroll shadow, hamburger mobile menu, bilingual EN/AR toggle
- `components/Footer.js` — server component, 4-column grid
- `components/GallerySection.js` — `'use client'`, masonry gallery with lightbox
- `components/WhatsAppButton.js` — `'use client'`, fixed floating WhatsApp CTA
- `components/LanguageProvider.js` — `'use client'`, React context for EN/AR language state, sets `dir` and `lang` on `<html>`

## Pages Built
| Route | File |
|-------|------|
| `/` | `app/page.js` |
| `/about` | `app/about/page.js` |
| `/the-club` | `app/the-club/page.js` |
| `/membership` | `app/membership/page.js` |
| `/motorsport` | `app/motorsport/page.js` |
| `/training-center` | `app/training-center/page.js` |
| `/news` | `app/news/page.js` |
| `/contact` | `app/contact/page.js` |

## Key Patterns
### Hero Section (all pages share this pattern)
- Red gradient background with white grid overlay
- `py-32 pt-20` content area, `text-4xl sm:text-5xl md:text-7xl` heading
- Red divider with diamond: `h-px w-16 → diamond → h-px w-16`

### Adding a new page
1. Create `app/<route>/page.js`
2. Import `Navbar` and `Footer`
3. Add `'use client'` only if the page needs interactivity (forms, accordions, state)
4. Add the route to `Navbar.js` NAV_LINKS href mapping
5. Add the route to `Footer.js` FOOTER_LINKS array

### Adding a nav link
In `components/Navbar.js`, add an entry to the `NAV_LINKS` array:
```js
{ en: 'Page Name', ar: 'اسم الصفحة', href: '/route' }
```
Both desktop and mobile menus are driven by the same array — no duplication needed.

## Language (EN/AR)
- `LanguageProvider` wraps the entire app in `layout.js`
- Switching to AR sets `dir="rtl"` and `lang="ar"` on `<html>`, flipping the layout globally
- Preference is persisted in `localStorage` under key `racj-lang`

### Translation Pattern (all pages must follow this)
Every page that has user-visible text **must** be a `'use client'` component and use this pattern:

```js
'use client';
import { useLanguage } from '@/components/LanguageProvider';

const T = {
  en: { heading: 'English text', ... },
  ar: { heading: 'النص العربي', ... },
};

export default function MyPage() {
  const { lang } = useLanguage();
  const t = T[lang] ?? T.en;
  return <h1>{t.heading}</h1>;
}
```

- All translatable strings live in a `T` object at the top of the file — **no hardcoded text in JSX**
- Arabic strings should be genuine translations, not placeholders
- Data arrays (stats, cards, news items) are duplicated in both `T.en` and `T.ar`
- Nav links already use this pattern via `NAV_LINKS` in `Navbar.js`

### Translation status
| Route | Translated |
|-------|-----------|
| `/` | ✅ |
| `/about` | ❌ |
| `/the-club` | ❌ |
| `/membership` | ❌ |
| `/motorsport` | ❌ |
| `/training-center` | ❌ |
| `/news` | ❌ |
| `/contact` | ❌ |

## Mobile Responsiveness Rules
- All hero headings: `text-4xl sm:text-5xl md:text-7xl`
- All grids: start with `grid-cols-1`, add columns at `sm:`/`md:`/`lg:`
- No hardcoded pixel widths that would overflow on mobile
- `overflow-x: hidden` is set globally on `html` and `body`

## Git & Version Control
**IMPORTANT: After every meaningful unit of work, commit and push to GitHub.**

### Rules
- Commit after every page created, every bug fixed, every feature added
- Use clear, descriptive commit messages in this format:
  ```
  feat: add Motorsport page with events and FIA section
  fix: correct footer link routes for About and The Club
  style: reduce hero heading size on mobile across all pages
  ```
- Prefix types: `feat:` (new feature/page), `fix:` (bug fix), `style:` (visual/CSS change), `refactor:` (restructure without behaviour change), `chore:` (config, deps, cleanup)
- Always push after committing: `git push origin main`
- Never commit `.env` files or secrets

### Remote
- GitHub repo: https://github.com/AhmadGkilani/racj-website
- Branch: `main`
