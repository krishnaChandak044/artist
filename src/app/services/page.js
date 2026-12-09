'use client';

import { useState, useEffect } from 'react';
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
  ArrowUpRight,
} from '@phosphor-icons/react';
import { SERVICES } from '@/lib/constants';
import styles from './services.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const iconMap = { VideoCamera, Megaphone, DeviceMobile, PaintBrush, Globe, FilmStrip };

const serviceDetails = {
  'content-creation': {
    includes: ['Social media photos & graphics', 'Instagram Reels & short-form video', 'Carousel design & copywriting', 'UGC-style content', 'Content scripting & storyboarding', 'Product photography direction'],
  },
  'meta-paid-ads': {
    includes: ['Campaign strategy & planning', 'Ad creative design', 'Audience targeting & segmentation', 'A/B testing frameworks', 'Budget management & optimization', 'Performance reporting & insights'],
  },
  'social-media-management': {
    includes: ['Full account management', 'Monthly content calendar', 'Community management & engagement', 'Hashtag & trend research', 'Analytics & monthly reporting', 'Platform growth strategy'],
  },
  'branding-identity': {
    includes: ['Logo design & variations', 'Color palette & typography system', 'Brand guidelines document', 'Social media templates', 'Business card & stationery', 'Brand voice & messaging framework'],
  },
  'website-building': {
    includes: ['Custom design & UI/UX', 'Responsive development', 'SEO-ready architecture', 'Performance optimization', 'CMS setup (if needed)', 'Vercel / hosting deployment'],
  },
  'cinematography-video': {
    includes: ['Brand films & commercials', 'Product showcase videos', 'Instagram Reels production', 'Video editing & post-production', 'Motion graphics & animation', 'Color grading & sound design'],
  },
};

/* Cycling keywords for hero */
const cyclingWords = ['Content', 'Ads', 'Branding', 'Websites', 'Video', 'Strategy'];

export default function ServicesPage() {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % cyclingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main id="main-content">
      {/* ===== HERO ===== */}
      <section className={`${styles.hero} noise-overlay`}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <motion.p className="badge badge-blush" variants={fadeUp} initial="hidden" animate="visible" custom={0.2}>
            <span>✦</span> Our Services
          </motion.p>
          <motion.h1
            className={`${styles.heroTitle} text-display`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            We Make{' '}
            <span className={styles.heroWordCycle}>
              {cyclingWords.map((word, i) => (
                <span
                  key={word}
                  className={`${styles.cycleWord} ${i === activeWord ? styles.cycleWordActive : ''}`}
                  style={{ color: `var(--color-${['lavender', 'blush', 'butter', 'peach', 'sky', 'mint'][i]})` }}
                >
                  {word}.
                </span>
              ))}
            </span>
          </motion.h1>
          <motion.p className={styles.heroSub} variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            End-to-end creative services. From first idea to final launch, we handle everything.
          </motion.p>
        </div>
      </section>

      {/* ===== SERVICE BLOCKS ===== */}
      <section className={`${styles.servicesSection} noise-overlay`}>
        <div className="container">
          {SERVICES.map((service, i) => {
            const IconComponent = iconMap[service.icon];
            const details = serviceDetails[service.slug];
            const isReversed = i % 2 !== 0;

            return (
              <motion.div
                key={service.slug}
                className={`${styles.serviceBlock} ${isReversed ? styles.serviceBlockReversed : ''}`}
                style={{ '--service-accent': `var(--color-${service.color})` }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Visual side */}
                <div
                  className={styles.serviceVisual}
                  style={{ background: `linear-gradient(135deg, var(--color-${service.color})10, var(--color-${service.color})05)`, borderColor: `var(--color-${service.color})20` }}
                >
                  <div className={styles.serviceVisualIcon} style={{ color: `var(--color-${service.color})` }}>
                    {IconComponent && <IconComponent size={64} weight="duotone" />}
                  </div>
                  <span className={styles.serviceVisualWord} aria-hidden="true">{service.title.split(' ')[0]}</span>
                  <span className={styles.serviceVisualNumber}>0{i + 1}</span>
                </div>

                {/* Content side */}
                <div className={styles.serviceContent}>
                  <div className={styles.serviceBadge} style={{ color: `var(--color-${service.color})`, borderColor: `var(--color-${service.color})30`, background: `var(--color-${service.color})08` }}>
                    {IconComponent && <IconComponent size={14} weight="bold" />} {service.title}
                  </div>
                  <h2 className={`${styles.serviceTitle} text-display`}>{service.title}</h2>
                  <p className={styles.serviceDesc}>{service.shortDesc}</p>

                  <div className={styles.serviceIncludes}>
                    <h4 className={styles.includesLabel}>What&apos;s included</h4>
                    <ul className={styles.includesList}>
                      {details?.includes.map((item, j) => (
                        <li key={j} className={styles.includesItem}>
                          <span className={styles.includesStar} style={{ color: `var(--color-${service.color})` }}>✦</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.serviceLink}
                    data-cursor="link"
                    style={{ color: `var(--color-${service.color})` }}
                  >
                    Learn More <ArrowUpRight size={16} weight="bold" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className={`${styles.ctaSection} noise-overlay`}>
        <div className={`container ${styles.ctaContent}`}>
          <motion.h2
            className={`${styles.ctaTitle} text-display`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Not sure which service you need?
          </motion.h2>
          <motion.p className={styles.ctaSub} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.1}>
            Let&apos;s have a conversation. We&apos;ll figure out the perfect plan together.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.2}>
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Let&apos;s Talk <ArrowRight size={18} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
