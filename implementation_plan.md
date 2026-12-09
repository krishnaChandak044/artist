# 🎨 ARTIST — 5-Phase Website Build Plan
> **Agency:** Artist | **Built by:** Krishna Chandak (in-house) | **Deployed on:** Vercel  
> **Stack:** Next.js 14 (App Router) · Framer Motion · GSAP · Vanilla CSS · Vercel

---

## 🔤 LOGO CONCEPT — Before We Begin

The logo is the soul of Artist. Here's the exact concept:

```
Art  तिस्ट
```

- **"Art"** → Set in **Clash Display** (Bold/ExtraBold weight) — sharp, editorial, commanding
- **"तिस्ट"** → Set in **Tiro Devanagari** or **Mukta ExtraBold** — the Devanagari script that phonetically completes "Artist"
- The two scripts sit side by side on the **same baseline**, same optical height
- The contrast between Latin geometry and Devanagari curves IS the brand statement
- Color: **Lavender `#C9B8FF`** on dark, or **Near Black `#0D0D0D`** on light
- A small **`✦`** (4-pointed star) can optionally sit between or after the name as a brand mark

> This logo says: *We are rooted in Indian creativity, but we speak a global creative language.*

---

## 🏗️ TECH STACK (Full)

| Layer | Tool | Why |
|-------|------|-----|
| Framework | **Next.js 14 (App Router)** | Multi-page, SEO, performance, Vercel-native |
| Animations | **Framer Motion** | Page transitions, scroll reveals, component animations |
| Heavy Scroll FX | **GSAP + ScrollTrigger** | Pinned sections, parallax, marquee physics |
| Styling | **Vanilla CSS + CSS Custom Properties** | Full control, no bloat, design-system-first |
| Fonts | **Clash Display + Syne + DM Sans + Tiro Devanagari** | All via Next/Font (zero layout shift) |
| Icons | **Phosphor Icons** | Non-generic, expressive icon set |
| Forms | **React Hook Form + Resend** | Contact form with email delivery |
| Deployment | **Vercel** | CI/CD, preview URLs, analytics |
| Version Control | **GitHub** | Branching per phase |

---

## 🎨 DESIGN SYSTEM (Set Once, Used Everywhere)

### Color Tokens
```css
--color-lavender:   #C9B8FF;   /* Primary */
--color-blush:      #FFB8D1;   /* Secondary */
--color-mint:       #B8F0E6;   /* Accent 1 */
--color-butter:     #FFE4A8;   /* Accent 2 */
--color-peach:      #FFCFB3;   /* Accent 3 */
--color-black:      #0D0D0D;   /* Base dark */
--color-offwhite:   #FAF8FF;   /* Base light */
--color-muted:      #6B6B7B;   /* Body text muted */
```

### Typography Scale
```css
/* Display — Hero headings */
font-family: 'Clash Display', sans-serif;   /* English Headers */
font-family: 'Tiro Devanagari', serif;      /* Hindi / Bilingual moments */

/* UI — Subheadings, labels */
font-family: 'Syne', sans-serif;

/* Body — Readable paragraphs */
font-family: 'DM Sans', sans-serif;
```

### Spacing / Motion Tokens
```css
--radius-card:    16px;
--radius-pill:    999px;
--transition-sm:  0.2s ease;
--transition-md:  0.4s cubic-bezier(0.4, 0, 0.2, 1);
--transition-lg:  0.8s cubic-bezier(0.16, 1, 0.3, 1);
```

---

---

# ✅ PHASE 1 — Foundation, Design System & Global Shell

> **Goal:** Project is live on Vercel with correct structure, global design system, reusable layout components, loading screen, navbar and footer.  
> **Estimated Sessions:** 2–3 focused builds  
> **Output:** A skeleton site, live on Vercel, looking polished even empty.

---

### 1.1 — Project Initialization
- [ ] `npx create-next-app@latest artist-agency` with TypeScript OFF (plain JS), App Router ON, Tailwind OFF
- [ ] Set up folder structure:
  ```
  /app
    /about
    /services
    /services/[slug]
    /process
    /work
    /pricing
    /blog
    /blog/[slug]
    /contact
    layout.js
    page.js         ← Home
    globals.css
  /components
    /ui             ← Buttons, Cards, Badges
    /layout         ← Navbar, Footer, PageWrapper
    /sections       ← Reusable page sections
    /animations     ← GSAP wrappers, Framer wrappers
  /lib              ← Utilities, constants, data
  /public
    /fonts
    /images
    /videos
  ```
- [ ] Install dependencies: `framer-motion`, `gsap`, `phosphor-react`, `react-hook-form`, `resend`
- [ ] Install fonts via `next/font/google`: Clash Display, Syne, DM Sans, Tiro Devanagari
- [ ] Set up `globals.css` with ALL design tokens (colors, spacing, typography, motion)
- [ ] Configure `next.config.js` for image domains, metadata defaults

### 1.2 — Design System CSS
- [ ] CSS Custom Properties for every token (colors, radii, transitions)
- [ ] Global typography classes: `.text-display`, `.text-heading`, `.text-body`, `.text-label`
- [ ] Utility classes: `.section-padding`, `.container`, `.gradient-text`, `.noise-overlay`
- [ ] Dark section + light section alternation classes
- [ ] Grain/noise texture SVG applied as pseudo-element on sections
- [ ] Scrollbar custom styled (thin, lavender-colored)
- [ ] CSS animations: `@keyframes float`, `@keyframes fadeUp`, `@keyframes shimmer`

### 1.3 — Loading / Intro Screen
- [ ] Full-screen black takeover on first load
- [ ] Logo types out letter by letter: `Art` (Latin) → `तिस्ट` (Devanagari) using typewriter effect
- [ ] Subtle lavender glow pulses behind logo
- [ ] After 2.2s, smooth vertical wipe reveals the page beneath
- [ ] Only shows on first visit (sessionStorage flag)

### 1.4 — Custom Cursor
- [ ] Replace default cursor globally
- [ ] Default state: small filled lavender dot (8px)
- [ ] Hover over links/buttons: expands to 40px circle with `mix-blend-mode: difference`
- [ ] Hover over portfolio items: shows text `"VIEW"` inside cursor
- [ ] Hover over team section: shows `"SAY HI"` inside cursor
- [ ] Cursor follows with slight lerp (smooth lag)

### 1.5 — Navbar Component
- [ ] Logo left: `Art तिस्ट` bilingual (links to `/`)
- [ ] Navigation links right: `Work · Services · About · Process · Blog · Contact`
- [ ] On scroll down: navbar shrinks, gets glassmorphism `backdrop-filter: blur(20px)` bg
- [ ] On mobile: hamburger → full-screen pastel overlay menu
- [ ] Full-screen mobile menu: large stacked links with Clash Display, animated in staggered
- [ ] Active page link gets a `✦` marker or underline indicator

### 1.6 — Footer Component
- [ ] Dark section (`#0D0D0D` bg)
- [ ] Logo centered top
- [ ] 4-column layout: About · Services · Connect · Legal
- [ ] Huge decorative background text: `"ARTIST"` behind footer content
- [ ] Social icons: Instagram, LinkedIn, Behance, YouTube — pastel on hover
- [ ] Bottom bar: `© 2025 Artist. Crafted with obsession.`
- [ ] Animated: columns fade up on scroll into view

### 1.7 — Page Wrapper & Transitions
- [ ] Framer Motion `AnimatePresence` wrapper in `layout.js`
- [ ] Each page gets `initial: { opacity: 0, y: 20 }` → `animate: { opacity: 1, y: 0 }` on route change
- [ ] Transition lasts 0.5s with ease
- [ ] On route exit: quick fade out

### 1.8 — Deploy to Vercel
- [ ] Push to GitHub repo `artist-agency`
- [ ] Connect repo to Vercel
- [ ] Set environment variables (if any)
- [ ] Confirm live preview URL works
- [ ] Set up Vercel preview deployments for branches

**✅ Phase 1 Done When:** Site is live, loads with intro animation, nav and footer render correctly, fonts load without FOUT, custom cursor active.

---

---

# ✅ PHASE 2 — Home Page (Complete, All Sections)

> **Goal:** The home page is fully complete — visually stunning, animated, maximalist, and converts visitors.  
> **Estimated Sessions:** 3–4 focused builds  
> **Output:** The crown jewel. This page IS the first impression.

---

### 2.1 — Hero Section
- [ ] Full viewport height (`100svh`)
- [ ] **Headline:** `"We Make Brands Impossible to Ignore."` — split into two lines
  - Line 1: `"We Make Brands"` in Clash Display ExtraBold, ~120px, off-white
  - Line 2: `"Impossible to Ignore."` — `"Impossible"` in italic Clash, `"to Ignore."` in lavender
- [ ] **Subtext:** `"Full-service creative agency. Content. Ads. Branding. Websites. All of it."` — DM Sans, muted color
- [ ] **CTA Buttons:**
  - Primary: `"Start a Project →"` — pill shaped, lavender fill, dark text
  - Secondary: `"See Our Work"` — ghost/outline style
- [ ] **Background:** Black with 4–5 floating pastel blob shapes (soft lavender, pink, mint), very subtle, blurred (`filter: blur(80px)`), slowly drifting with CSS animation
- [ ] **Scroll indicator:** small animated chevron at bottom center
- [ ] **Entry animation:** headline words fly in staggered from bottom (Framer Motion, 0.05s stagger per word)

### 2.2 — Marquee / Ticker Strip
- [ ] Full-width horizontal scrolling strip
- [ ] Dark background (`#0D0D0D`), lavender text
- [ ] Infinite scroll, left-to-right, using GSAP or CSS
- [ ] Content: `Content Creation ✦ Meta Ads ✦ Paid Advertising ✦ Social Media ✦ Branding ✦ Websites ✦ Video Editing ✦ Cinematography ✦ Strategy ✦`
- [ ] On hover: strip slows down
- [ ] Double the array so loop is seamless

### 2.3 — Services Snapshot Section
- [ ] Section heading: `"Everything You Need."` (large, centered)
- [ ] Subheading: `"End-to-end creative. From first idea to final launch."` 
- [ ] **6 Service Cards** in a CSS Grid (2 columns desktop, 1 mobile):
  - 📹 Content Creation
  - 📣 Meta & Paid Ads
  - 📱 Social Media Management
  - 🎨 Branding & Identity
  - 🌐 Website Building
  - 🎬 Cinematography & Video
- [ ] Each card: pastel gradient background (unique per service), service icon (Phosphor), title, one-line description, `"Learn More →"` link
- [ ] Card hover: lifts with `translateY(-8px)`, subtle shadow, border glow in card's pastel color
- [ ] Cards animate in on scroll (staggered, Framer Motion `whileInView`)

### 2.4 — "What Makes Artist Different" Section
- [ ] Split layout: left = large bold statement text, right = 4 bullet differentiators
- [ ] Left text: `"We don't just post. We build brands that people talk about."` — huge, Clash Display
- [ ] Right bullets (with custom `✦` icons in pastel):
  - Strategy first, always
  - Bilingual creative (India's market needs it)
  - End-to-end — one team, no handoffs
  - Obsessed with results, not just aesthetics
- [ ] Background: textured, dark section with grain overlay
- [ ] Animated: left slides from left, right slides from right on scroll

### 2.5 — Process Teaser Section
- [ ] Heading: `"How We Work"` 
- [ ] 4-step horizontal layout (arrows connecting them):
  - 01 · Discovery & Strategy
  - 02 · Creative Development
  - 03 · Execute & Launch
  - 04 · Grow & Optimise
- [ ] Each step: number in huge muted type behind, step name in front
- [ ] Hover: step card flips or glows in its assigned pastel color
- [ ] CTA below: `"See Full Process →"` links to `/process`
- [ ] Animate with GSAP ScrollTrigger — steps reveal one by one as user scrolls

### 2.6 — Work Teaser / Portfolio Preview
- [ ] Heading: `"Selected Work"`
- [ ] 3 portfolio cards in a asymmetric bento-grid layout
  - Card 1: Large (spans 2 cols) — placeholder video/image thumbnail
  - Card 2: Regular — placeholder
  - Card 3: Regular — placeholder
- [ ] Each card: dark overlay, category badge (e.g. `"Branding"`), project name
- [ ] Hover: overlay fades, image/video zooms slightly, `"View Project"` appears
- [ ] CTA: `"View All Work →"` links to `/work`

### 2.7 — Trust / Social Proof Section (No Testimonials Version)
- [ ] Heading: `"Built by creatives. Backed by expertise."` 
- [ ] **Row 1 — Tools & Platforms We Master** (icon logos in a horizontal strip):
  - Meta Business Suite · Adobe Suite · Figma · CapCut Pro · DaVinci Resolve · Notion · Vercel · Webflow
- [ ] **Row 2 — Team Credentials** (3 cards, one per team member):
  - Abhishek Pandey — `"Cinematographer & Founder. Frames that sell."` + placeholder portrait
  - Dhruv Upadhyay — `"Video Editor. Motion is our language."` + placeholder portrait
  - Krishna Chandak — `"Developer & Web Strategist. Code that converts."` + placeholder portrait
- [ ] **Row 3 — Bold stat strip** (animated counters on scroll):
  - `500+ Creative Hours` · `3 Obsessed Experts` · `End-to-End Delivery` · `0 Mediocre Work`
- [ ] Note: The "0 Mediocre Work" stat is the brand statement, not data

### 2.8 — Final CTA / Hero-Exit Section
- [ ] Full-width dark section, centered
- [ ] Large text: `"Ready to be the brand everyone's talking about?"`
- [ ] Subtext: `"Let's build something iconic together."`
- [ ] Two buttons: `"Start a Project"` + `"Book a Free Call"`
- [ ] Background: animated pastel gradient blob, subtle pulsing

**✅ Phase 2 Done When:** Home page is fully built, all animations work, responsive on mobile/tablet, deployed to Vercel preview.

---

---

# ✅ PHASE 3 — About, Services & Process Pages

> **Goal:** The three most critical inner pages are built and polished.  
> **Estimated Sessions:** 3 builds  
> **Output:** Visitors understand who Artist is, what they offer, and how they work.

---

### 3.1 — About Page (`/about`)

**Sections:**
- [ ] **Hero:** Full-screen text `"We Are Artist."` — massive Clash Display, with the bilingual logo animated in
- [ ] **The Story:** Narrative section. 2-column: large pull-quote on left, paragraph story on right
  - Story: Why Artist was started, what gap it fills, what the name means
  - Pull-quote: `"Every brand has a story. We make sure it's one worth telling."`
- [ ] **Meet the Team:** 3 portrait cards
  - Abhishek Pandey — Founder & Cinematographer — placeholder portrait
  - Dhruv Upadhyay — Video Editor — placeholder portrait
  - Krishna Chandak — Website Dev & Handler — placeholder portrait
  - Each card: name, title, short 1-sentence philosophy quote, Instagram/LinkedIn icon
  - Hover: card tilts slightly (Framer Motion `whileHover` rotate effect)
- [ ] **Values Section:** 4 core values in a 2x2 grid
  - 🔥 Obsession over adequacy
  - 🎯 Strategy before execution
  - 🤝 Honest collaboration
  - 🚀 Results that matter
- [ ] **Bilingual Brand Moment:** A section where the logo is displayed huge, with the explanation of why "Art" + "तिस्ट" — the Indian creative ethos blended with global standards
- [ ] **CTA:** `"Work with us →"`

### 3.2 — Services Hub Page (`/services`)

- [ ] **Hero:** `"What We Do."` with animated service keywords cycling through
- [ ] **6 Full Service Blocks** (one per service, alternating left-right layout):
  - Each block: Service name, description (3–4 sentences), what's included (bullet list), pastel accent color per service, icon
  - 📹 **Content Creation** — Photos, reels, carousels, UGC-style content, scripting
  - 📣 **Meta & Paid Ads** — Campaign strategy, ad creative, A/B testing, budget management
  - 📱 **Social Media Management** — Full account handling, content calendar, community management, analytics
  - 🎨 **Branding & Identity** — Logo, brand kit, typography, color palette, brand guidelines
  - 🌐 **Website Building** — Design + development, SEO-ready, mobile-first, Vercel/Webflow deployed
  - 🎬 **Cinematography & Video** — Brand films, product videos, reels, editing
- [ ] **CTA at bottom:** `"Not sure which service you need? Let's talk."` → `/contact`

### 3.3 — Individual Service Pages (`/services/[slug]`)

For each of the 6 services, a dedicated page with:
- [ ] Hero with service name + one-liner
- [ ] What it includes (detailed bullet list)
- [ ] Who it's for (persona cards)
- [ ] Our process for this service (mini 3-step)
- [ ] Placeholder case study teaser (`"See how we did this for [Brand Name]"`)
- [ ] CTA: Start this service

### 3.4 — Process Page (`/process`)

- [ ] **Hero:** `"How Artist Works."` — with subtitle `"Structured. Creative. Relentless."`
- [ ] **4-Phase Vertical Journey** (GSAP ScrollTrigger pinned horizontal scroll OR vertical cards):
  - **Phase 01 — Discovery & Strategy**
    - Onboarding call
    - Brand audit
    - Competitor research
    - Strategy document delivery
  - **Phase 02 — Creative Development**
    - Moodboarding
    - Content planning / Calendar
    - Design / Script drafts
    - Revision rounds (2 included)
  - **Phase 03 — Execute & Launch**
    - Production (shoot / design / develop)
    - Quality check
    - Launch / Go-live
    - Ad campaign activation
  - **Phase 04 — Grow & Optimise**
    - Weekly performance reports
    - A/B testing
    - Monthly strategy review
    - Iterative improvement
- [ ] Each phase: large number, phase name, icon, bullet deliverables
- [ ] Timeline visual connecting all phases
- [ ] Bottom CTA: `"Ready to start your journey? →"`

**✅ Phase 3 Done When:** All pages built, services link correctly to their slug pages, team photos added (placeholder for now), deployed.

---

---

# ✅ PHASE 4 — Work, Pricing & Blog

> **Goal:** Portfolio showcasing work (even placeholders), transparent pricing packages, and a blog ready for content.  
> **Estimated Sessions:** 2–3 builds  
> **Output:** Visitors can evaluate Artist's work, understand investment levels, and discover thought leadership content.

---

### 4.1 — Work / Portfolio Page (`/work`)

- [ ] **Hero:** `"Selected Work."` with a filter bar for categories:
  - All · Branding · Social Media · Ads · Websites · Video
- [ ] **Portfolio Grid** — Masonry or bento-style, non-uniform card sizes
- [ ] **Each Project Card contains:**
  - Thumbnail (placeholder image/video)
  - Project name
  - Client name or `"Concept Project"` badge
  - Category tag (pill badge)
  - Hover: overlay with `"View Case Study"` CTA
- [ ] **Initial entries (placeholders with real categories):**
  - Artist's own brand identity (labeled: `"We are our own first client"`)
  - A concept rebrand (labeled `"Concept"` badge) — e.g. a hypothetical local brand
  - A content creation example — placeholder reels grid
  - A website project — placeholder screenshot
- [ ] **Filter works live** — clicking a category filters the grid with Framer Motion layout animation
- [ ] Individual case study pages NOT in Phase 4 (those are Phase 5 extras if time allows)

### 4.2 — Pricing Page (`/pricing`)

- [ ] **Hero:** `"Transparent. Flexible. Worth It."` 
- [ ] **3 Tier Cards:**

  **Starter — ₹XX,XXX/mo** *(prices to be filled by team)*
  - Social Media Management (2 platforms)
  - 12 posts/month
  - Basic graphics
  - Monthly report
  - 1 revision round

  **Growth — ₹XX,XXX/mo** *(most popular — badge)*
  - Everything in Starter
  - Meta Ads management (up to ₹50k budget)
  - Reels (4/month)
  - Content calendar
  - Bi-weekly strategy call
  - 2 revision rounds

  **Scale — Custom Pricing**
  - Full end-to-end service
  - Website + Branding
  - Video production
  - Unlimited revisions
  - Dedicated account manager
  - Weekly reporting
  - Priority support

- [ ] Cards have pastel gradient backgrounds (lavender, blush, mint for the 3 tiers)
- [ ] Most popular card is slightly elevated/scaled
- [ ] Below: **FAQ Accordion** — 6 common pricing/process questions
- [ ] Note: `"All prices are custom per client needs. These are starting ranges."` disclaimer
- [ ] CTA: `"Get a Custom Quote →"` → `/contact`

### 4.3 — Blog / Insights Page (`/blog`)

- [ ] **Hero:** `"Insights from the Studio."` 
- [ ] **Blog list grid:** 3-column card grid
- [ ] Each card: cover image placeholder, category tag, title, author (team member), date, read time, excerpt
- [ ] **Starter articles (placeholders — to be written):**
  - "Why most brands fail on Instagram (and how to fix it)"
  - "The truth about Meta Ads: Why your campaigns aren't converting"
  - "What makes a brand identity actually memorable"
  - "Content creation vs content strategy — know the difference"
  - "Artist's philosophy: Why we only work with brands we believe in"
- [ ] Individual blog post page (`/blog/[slug]`):
  - Full article layout
  - Author card with photo
  - Related articles at bottom
  - Share buttons (Twitter/X, LinkedIn, Copy Link)
  - Reading progress bar at top of page

**✅ Phase 4 Done When:** Portfolio grid is filterable, pricing page is live, blog infrastructure works with at least 2 real or placeholder articles.

---

---

# ✅ PHASE 5 — Contact, Polish, SEO & Full Launch

> **Goal:** Contact page live, site fully polished, SEO complete, performance optimized, and officially launched.  
> **Estimated Sessions:** 2 builds + testing  
> **Output:** Artist is LIVE. For real. Best in game.

---

### 5.1 — Contact / Start a Project Page (`/contact`)

- [ ] **Hero:** `"Let's Build Something Iconic."` with lavender gradient background
- [ ] **Contact Form** (React Hook Form + Resend for email delivery):
  - Name *
  - Email *
  - Phone (optional)
  - Company / Brand name
  - Service interested in (dropdown multi-select)
  - Budget range (dropdown: Under ₹20k / ₹20k–50k / ₹50k–1L / 1L+)
  - Tell us about your project (textarea)
  - Submit CTA: `"Send It →"` with loading state
- [ ] On success: full-page success animation (confetti or pastel burst) with `"We'll be in touch within 24 hours. ✦"`
- [ ] **Alternative contact options:**
  - Instagram DM link
  - WhatsApp link (click-to-chat)
  - Email: `hello@artist.in` (placeholder)
- [ ] **Side panel (desktop):** decorative — large `"ARTIST"` text vertically, floating badge `"Let's talk ✦"`

### 5.2 — Full Site Polish Pass

- [ ] Review ALL pages for visual consistency
- [ ] Ensure all hover states work correctly
- [ ] Check all CTA buttons link to the right pages
- [ ] Add `aria-label` to all icon buttons (accessibility)
- [ ] Add focus styles for keyboard navigation
- [ ] Check all Framer Motion animations on low-end devices (add `prefers-reduced-motion` support)
- [ ] Ensure all images have `alt` text
- [ ] Fix any scroll-jank issues
- [ ] Test hamburger menu on real mobile device
- [ ] Test forms — submit and confirm email received

### 5.3 — SEO & Metadata

- [ ] `metadata` export in every `page.js`:
  - title: `"Artist — [Page Name] | Creative Agency India"`
  - description: custom per page
  - og:image: custom per page (social share image)
- [ ] `robots.txt` configured
- [ ] `sitemap.xml` auto-generated via Next.js
- [ ] Heading hierarchy correct (`h1` once per page, correct `h2`/`h3` nesting)
- [ ] Semantic HTML throughout (`<main>`, `<section>`, `<article>`, `<nav>`)
- [ ] JSON-LD structured data for organization:
  ```json
  {
    "@type": "Organization",
    "name": "Artist",
    "url": "https://artistagency.in",
    "description": "Full-service creative agency...",
    "founders": ["Abhishek Pandey"]
  }
  ```

### 5.4 — Performance Optimization

- [ ] All images converted to `.webp` format
- [ ] Images use `next/image` with proper `width`, `height`, `priority` props
- [ ] Fonts loaded with `display: swap`
- [ ] Heavy animation sections use `content-visibility: auto` where appropriate
- [ ] Lighthouse score targets: Performance ≥ 85, Accessibility ≥ 95, SEO = 100
- [ ] Vercel Analytics connected (free tier)
- [ ] Vercel Speed Insights connected

### 5.5 — Final Vercel Launch

- [ ] Custom domain connected on Vercel (`artistagency.in` or preferred domain)
- [ ] HTTPS confirmed (auto via Vercel)
- [ ] Redirect `www` → non-www (or vice versa)
- [ ] Environment variables set in Vercel dashboard (Resend API key, etc.)
- [ ] Final smoke test on live domain — all pages, all forms, all links
- [ ] Share live link with the team 🎉

**✅ Phase 5 Done When:** Site is live on custom domain, Lighthouse scores pass, contact form works end-to-end, team confirms everything looks 🔥

---

---

## 📅 PHASE SUMMARY TABLE

| Phase | Focus | Pages/Features | Priority |
|-------|-------|----------------|----------|
| **1** | Foundation + Global Shell | Setup, Design System, Navbar, Footer, Loading Screen, Cursor | 🔴 Must |
| **2** | Home Page | All 8 home sections, full animation | 🔴 Must |
| **3** | Core Inner Pages | About, Services (hub + individual), Process | 🔴 Must |
| **4** | Content Pages | Work/Portfolio, Pricing, Blog | 🟡 Important |
| **5** | Polish + Launch | Contact, SEO, Performance, Live Domain | 🔴 Must |

---

## 🚫 NOT IN SCOPE (Future Phases)

- CMS integration (Sanity / Contentful) for blog posts
- Client portal / dashboard
- Booking calendar (Calendly embed is fine for now)
- E-commerce / payment integration
- Case study individual pages (Phase 4.5 if time)
- Dark/Light mode toggle
- Multi-language (Hindi/English) full site

---

## ✦ FINAL NOTE

> Artist is not just a website. It's a statement.  
> Every pixel, every transition, every line of copy should say:  
> *"We are the best creative studio you've ever encountered."*  
>  
> — Built by Artist, for Artist. 🖤

---
*Plan version: 1.0 | Created: October 2025 | Team: Abhishek · Dhruv · Krishna*
