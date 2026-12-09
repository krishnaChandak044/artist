'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  VideoCamera,
  Megaphone,
  DeviceMobile,
  PaintBrush,
  Globe,
  FilmStrip,
  ArrowRight,
  ArrowLeft,
  Users,
  Storefront,
  Rocket,
} from '@phosphor-icons/react';
import styles from './slug.module.css';

const iconMap = { VideoCamera, Megaphone, DeviceMobile, PaintBrush, Globe, FilmStrip };

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const serviceData = {
  'content-creation': {
    includes: ['Social media photos & graphics', 'Instagram Reels & short-form video', 'Carousel design & copywriting', 'UGC-style content', 'Content scripting & storyboarding', 'Product photography direction', 'Trend-based content creation', 'Platform-specific optimization'],
    personas: [
      { icon: Storefront, title: 'E-commerce Brands', desc: 'Product content that sells' },
      { icon: Users, title: 'Personal Brands', desc: 'Authority-building content' },
      { icon: Rocket, title: 'Startups', desc: 'Launch content that creates buzz' },
    ],
    process: ['Content audit & strategy', 'Scripting & storyboarding', 'Production & editing'],
    headline: 'Content that stops the scroll.',
    desc: 'We create scroll-stopping content that makes your brand unforgettable. From Instagram Reels to carousel graphics, every piece is strategically designed to engage, convert, and build your audience.',
  },
  'meta-paid-ads': {
    includes: ['Campaign strategy & planning', 'Ad creative design (static + video)', 'Audience targeting & segmentation', 'A/B testing frameworks', 'Budget management & optimization', 'Performance reporting & insights', 'Retargeting & lookalike audiences', 'Landing page recommendations'],
    personas: [
      { icon: Storefront, title: 'D2C Brands', desc: 'ROAS-focused campaigns' },
      { icon: Users, title: 'Service Businesses', desc: 'Lead generation ads' },
      { icon: Rocket, title: 'Startups', desc: 'Growth hacking through ads' },
    ],
    process: ['Audience research & strategy', 'Creative development & testing', 'Optimization & scaling'],
    headline: 'Campaigns that actually convert.',
    desc: 'We don\'t just run ads — we engineer campaigns. From audience research to creative testing, every rupee of your ad spend is optimized for maximum return.',
  },
  'social-media-management': {
    includes: ['Full account management (2-4 platforms)', 'Monthly content calendar', 'Community management & engagement', 'Hashtag & trend research', 'Analytics & monthly reporting', 'Platform growth strategy', 'DM management & response', 'Competitor monitoring'],
    personas: [
      { icon: Storefront, title: 'Growing Brands', desc: 'Consistent presence without the hassle' },
      { icon: Users, title: 'Busy Founders', desc: 'Delegate your socials entirely' },
      { icon: Rocket, title: 'New Businesses', desc: 'Build from zero to engaged' },
    ],
    process: ['Brand audit & onboarding', 'Content planning & creation', 'Management & monthly review'],
    headline: 'Your brand, handled end-to-end.',
    desc: 'We take over your social media presence completely. Content calendar, posting, engagement, community management, analytics — you focus on your business, we handle the socials.',
  },
  'branding-identity': {
    includes: ['Logo design & variations', 'Color palette & typography system', 'Brand guidelines document', 'Social media templates', 'Business card & stationery design', 'Brand voice & messaging framework', 'Icon & illustration system', 'Print & digital collateral'],
    personas: [
      { icon: Storefront, title: 'New Businesses', desc: 'Start with the right identity' },
      { icon: Users, title: 'Rebranding', desc: 'Refresh your outdated brand' },
      { icon: Rocket, title: 'Startups', desc: 'Stand out from day one' },
    ],
    process: ['Discovery & mood boarding', 'Design exploration & refinement', 'Final delivery & guidelines'],
    headline: 'Your visual DNA, crafted to perfection.',
    desc: 'A brand is more than a logo. We build complete brand identities — from color palettes to typography systems to brand guidelines — that make your brand instantly recognizable.',
  },
  'website-building': {
    includes: ['Custom design & UI/UX', 'Responsive development', 'SEO-ready architecture', 'Performance optimization', 'CMS setup (if needed)', 'Vercel / hosting deployment', 'Analytics integration', 'Contact forms & lead capture'],
    personas: [
      { icon: Storefront, title: 'Businesses', desc: 'Professional web presence' },
      { icon: Users, title: 'Portfolios', desc: 'Showcase work beautifully' },
      { icon: Rocket, title: 'SaaS / Startups', desc: 'Landing pages that convert' },
    ],
    process: ['Wireframing & design', 'Development & testing', 'Launch & optimization'],
    headline: 'Websites that convert visitors into customers.',
    desc: 'We design and develop stunning, fast, SEO-ready websites. Mobile-first, performance-optimized, and built on modern technology that scales with your brand.',
  },
  'cinematography-video': {
    includes: ['Brand films & commercials', 'Product showcase videos', 'Instagram Reels production', 'Video editing & post-production', 'Motion graphics & animation', 'Color grading & sound design', 'Drone footage', 'Behind-the-scenes content'],
    personas: [
      { icon: Storefront, title: 'Product Brands', desc: 'Videos that sell' },
      { icon: Users, title: 'Events', desc: 'Cinematic event coverage' },
      { icon: Rocket, title: 'Brands', desc: 'Brand story films' },
    ],
    process: ['Pre-production & scripting', 'Shoot & production', 'Post-production & delivery'],
    headline: 'Motion that moves people.',
    desc: 'From brand films to product videos to social reels — we produce high-quality video content that tells your story with cinematic quality.',
  },
};

export default function ServicePageClient({ slug, service }) {
  const data = serviceData[slug];
  const IconComponent = iconMap[service.icon];

  return (
    <main id="main-content" style={{ '--service-accent': `var(--color-${service.color})` }}>
      {/* HERO */}
      <section className={`${styles.hero} noise-overlay`}>
        <div className={`container ${styles.heroContent}`}>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.1}>
            <Link href="/services" className={styles.backLink} data-cursor="link">
              <ArrowLeft size={16} weight="bold" /> All Services
            </Link>
          </motion.div>

          <motion.div
            className={styles.heroBadge}
            style={{ color: `var(--color-${service.color})`, borderColor: `var(--color-${service.color})40`, background: `var(--color-${service.color})08` }}
            variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
          >
            {IconComponent && <IconComponent size={16} weight="bold" />} {service.title}
          </motion.div>

          <motion.h1 className={`${styles.heroTitle} text-display`} variants={fadeUp} initial="hidden" animate="visible" custom={0.35}>
            {data.headline}
          </motion.h1>

          <motion.p className={styles.heroDesc} variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            {data.desc}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.65}>
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Get Started <ArrowRight size={18} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className={`${styles.includesSection} section-padding noise-overlay`}>
        <div className="container">
          <motion.h2
            className={`${styles.sectionTitle} text-display`}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          >
            What&apos;s <span style={{ color: `var(--color-${service.color})` }}>Included.</span>
          </motion.h2>
          <motion.div
            className={styles.includesGrid}
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          >
            {data.includes.map((item, i) => (
              <motion.div key={i} className={styles.includeItem} variants={staggerItem}>
                <span className={styles.includeStar} style={{ color: `var(--color-${service.color})` }}>✦</span>
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className={`${styles.personaSection} section-padding noise-overlay`}>
        <div className="container">
          <motion.h2
            className={`${styles.sectionTitle} text-display`}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          >
            Who It&apos;s <span className="gradient-text">For.</span>
          </motion.h2>
          <motion.div
            className={styles.personaGrid}
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          >
            {data.personas.map((persona, i) => {
              const PIcon = persona.icon;
              return (
                <motion.div key={i} className={styles.personaCard} variants={staggerItem} whileHover={{ y: -6 }}>
                  <div className={styles.personaIcon} style={{ color: `var(--color-${service.color})`, background: `var(--color-${service.color})10` }}>
                    <PIcon size={28} weight="duotone" />
                  </div>
                  <h3 className={styles.personaTitle}>{persona.title}</h3>
                  <p className={styles.personaDesc}>{persona.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MINI PROCESS */}
      <section className={`${styles.processSection} section-padding noise-overlay`}>
        <div className="container">
          <motion.h2
            className={`${styles.sectionTitle} text-display`}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          >
            Our <span style={{ color: `var(--color-${service.color})` }}>Process.</span>
          </motion.h2>
          <motion.div
            className={styles.processSteps}
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          >
            {data.process.map((step, i) => (
              <motion.div key={i} className={styles.processStep} variants={staggerItem}>
                <span className={styles.processNum} style={{ color: `var(--color-${service.color})` }}>0{i + 1}</span>
                <p className={styles.processText}>{step}</p>
                {i < data.process.length - 1 && (
                  <div className={styles.processArrow}><ArrowRight size={20} /></div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${styles.ctaSection} noise-overlay`}>
        <div className={`container ${styles.ctaContent}`}>
          <motion.h2
            className={`${styles.ctaTitle} text-display`}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          >
            Ready to start <span style={{ color: `var(--color-${service.color})` }}>{service.title}?</span>
          </motion.h2>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.15}>
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Start This Service <ArrowRight size={18} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
