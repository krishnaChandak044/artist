'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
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
import { SERVICES, TEAM, PROCESS_STEPS, STATS } from '@/lib/constants';
import ParticleReveal from '@/components/sections/ParticleReveal';
import styles from './page.module.css';

/* ---- Animation Variants ---- */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ---- Icon Map ---- */
const iconMap = {
  VideoCamera,
  Megaphone,
  DeviceMobile,
  PaintBrush,
  Globe,
  FilmStrip,
};

/* ---- Animated Counter ---- */
function AnimatedCounter({ value, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className={styles.statItem}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </motion.div>
  );
}

/* Focus travels across the hero words; sharpness follows frame overlap. */
function FocusHeadline() {
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const wordRefs = useRef([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener?.('change', updateMotion);
    return () => media.removeEventListener?.('change', updateMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    const frame = frameRef.current;
    const words = wordRefs.current.filter(Boolean);
    if (!stage || !frame || !words.length) return;

    let x = 0, y = 0, width = 0, height = 0;
    let index = 0, hold = 0, started = false, raf;
    const lerp = (from, to) => from + (to - from) * 0.14;

    const animate = () => {
      const stageRect = stage.getBoundingClientRect();
      const boxes = words.map((word) => {
        const rect = word.getBoundingClientRect();
        return { x: rect.left - stageRect.left, y: rect.top - stageRect.top, width: rect.width, height: rect.height };
      });
      const target = boxes[index];
      if (!started) { x = target.x; y = target.y; width = target.width; height = target.height; started = true; }

      const dx = target.x - x;
      const dy = target.y - y;
      x = lerp(x, target.x);
      y = lerp(y, target.y);
      width = lerp(width, target.width + Math.abs(dx) * 0.55);
      height = lerp(height, target.height);
      frame.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame.style.width = `${width}px`;
      frame.style.height = `${height}px`;

      boxes.forEach((box, wordIndex) => {
        const overlap = Math.max(0, Math.min(box.x + box.width, x + width) - Math.max(box.x, x));
        const sharp = Math.min(1, overlap / box.width * 1.5);
        words[wordIndex].style.filter = `blur(${(1 - sharp) * 4.5}px)`;
        words[wordIndex].style.opacity = String(0.34 + sharp * 0.66);
      });

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
        if (++hold >= 40) { hold = 0; index = (index + 1) % words.length; }
      } else hold = 0;
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    const onResize = () => { started = false; };
    window.addEventListener('resize', onResize, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [reducedMotion]);

  const wordProps = (index) => ({
    ref: (node) => { wordRefs.current[index] = node; },
    className: styles.focusWord,
    style: reducedMotion ? { filter: 'blur(0px)', opacity: 1 } : undefined,
  });

  return (
    <div className={styles.focusStage} ref={stageRef}>
      <h1 className={`${styles.heroHeadline} text-display`} aria-label="We Make Brands Impossible to Ignore.">
        <span className={styles.heroLine1} aria-hidden="true">
          <span {...wordProps(0)}>We</span>{' '}<span {...wordProps(1)}>Make</span>{' '}<span {...wordProps(2)}>Brands</span>
        </span>
        <span className={styles.heroLine2} aria-hidden="true">
          <em {...wordProps(3)}>Impossible</em>{' '}<span className={styles.heroAccent} {...wordProps(4)}>to</span>{' '}<span className={styles.heroAccent} {...wordProps(5)}>Ignore.</span>
        </span>
      </h1>
      {!reducedMotion && <div ref={frameRef} className={styles.focusFrame} aria-hidden="true"><i className={styles.focusTopLeft} /><i className={styles.focusBottomRight} /></div>}
    </div>
  );
}

/* ---- Section Wrapper ---- */
function Section({ children, className = '', id, dark = false }) {
  return (
    <section
      id={id}
      className={`${styles.section} ${dark ? styles.sectionDark : ''} ${className} noise-overlay`}
    >
      {children}
    </section>
  );
}

/* ---- Marquee Items ---- */
const marqueeServices = [
  'Content Creation',
  'Meta Ads',
  'Paid Advertising',
  'Social Media',
  'Branding',
  'Websites',
  'Video Editing',
  'Cinematography',
  'Strategy',
];

/* ---- Tool logos (using text/badges since we don't have actual logos) ---- */
const tools = [
  'Meta Business Suite',
  'Adobe Premiere',
  'After Effects',
  'Figma',
  'CapCut Pro',
  'DaVinci Resolve',
  'Notion',
  'Vercel',
];

/* ---- Portfolio placeholder items ---- */
const portfolioItems = [
  {
    title: 'Artist Brand Identity',
    category: 'Branding',
    subtitle: 'We are our own first client',
    color: 'var(--color-lavender)',
    size: 'large',
    slug: 'artist-brand-identity',
  },
  {
    title: 'Concept: Local Café Rebrand',
    category: 'Concept',
    subtitle: 'What if your favorite café looked this good?',
    slug: 'brew-and-co-cafe',
    color: 'var(--color-blush)',
    size: 'regular',
  },
  {
    title: 'Social Media Content Grid',
    category: 'Content',
    subtitle: 'Reels that stop the scroll',
    slug: 'social-media-growth-system',
    color: 'var(--color-mint)',
    size: 'regular',
  },
];

/* ==============================================================
   HOME PAGE COMPONENT
   ============================================================== */
export default function Home() {
  return (
    <main id="main-content">
      {/* ===== 1. HERO ===== */}
      <section className={`${styles.hero} noise-overlay`}>
        <div className={styles.blobContainer} aria-hidden="true">
          <div className={`${styles.blob} ${styles.blob1}`} />
          <div className={`${styles.blob} ${styles.blob2}`} />
          <div className={`${styles.blob} ${styles.blob3}`} />
          <div className={`${styles.blob} ${styles.blob4}`} />
          <div className={`${styles.blob} ${styles.blob5}`} />
        </div>

        <div className={`${styles.heroContent} container`}>
          <motion.p
            className={`${styles.heroBadge} badge`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <span>✦</span> Creative Studio
          </motion.p>

          <FocusHeadline />

          <motion.p
            className={styles.heroSub}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.7}
          >
            Full-service creative agency. Content. Ads. Branding. Websites. All of it.
          </motion.p>

          <motion.div
            className={styles.heroCtas}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.85}
          >
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Start a Project <ArrowRight size={18} weight="bold" />
            </Link>
            <Link href="/work" className="btn btn-secondary" data-cursor="link">
              See Our Work
            </Link>
          </motion.div>
        </div>

        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          aria-hidden="true"
        >
          <div className={styles.scrollLine} />
          <span className={styles.scrollText}>Scroll</span>
        </motion.div>
      </section>

      {/* ===== 2. MARQUEE TICKER ===== */}
      <section className={styles.marqueeSection} aria-label="Services ticker">
        <div className={styles.marqueeTrack}>
          <div className={styles.marqueeContent}>
            {[...marqueeServices, ...marqueeServices].map((item, i) => (
              <span key={i} className={styles.marqueeItem}>
                {item} <span className={styles.marqueeStar}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. SERVICES SNAPSHOT ===== */}
      <Section id="services-section">
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={0}
          >
            <p className="badge">
              <span>✦</span> What We Do
            </p>
            <h2 className={`${styles.sectionTitle} text-display`}>
              Everything You <span className="gradient-text">Need.</span>
            </h2>
            <p className={styles.sectionSub}>
              End-to-end creative. From first idea to final launch.
            </p>
          </motion.div>

          <motion.div
            className={styles.servicesGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {SERVICES.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <motion.div key={service.slug} variants={staggerItem}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.serviceCard}
                    data-cursor="VIEW"
                    style={{ '--card-color': `var(--color-${service.color})` }}
                  >
                    <div className={styles.serviceIconWrap}>
                      {IconComponent && <IconComponent size={28} weight="duotone" />}
                    </div>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceDesc}>{service.shortDesc}</p>
                    <span className={styles.serviceArrow}>
                      Learn More <ArrowUpRight size={14} weight="bold" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* ===== 4. WHAT MAKES ARTIST DIFFERENT ===== */}
      <Section dark>
        <div className={`container ${styles.diffSection}`}>
          <motion.div
            className={styles.diffLeft}
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className={`${styles.diffTitle} text-display`}>
              We don&apos;t just post.
              <br />
              <span className="gradient-text-blush">
                We build brands
              </span>{' '}
              that people talk about.
            </h2>
          </motion.div>

          <motion.div
            className={styles.diffRight}
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {[
              { title: 'Strategy first, always', desc: 'Every pixel and every post serves a purpose. We don\'t guess — we plan.' },
              { title: 'Bilingual creative', desc: 'India\'s market needs it. We think in two languages, create in both.' },
              { title: 'End-to-end, one team', desc: 'No handoffs, no miscommunication. From concept to launch, it\'s us.' },
              { title: 'Obsessed with results', desc: 'Beautiful work that doesn\'t convert is just decoration. We don\'t do decoration.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={styles.diffItem}
                variants={staggerItem}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <span className={styles.diffStar}>✦</span>
                <div>
                  <h4 className={styles.diffItemTitle}>{item.title}</h4>
                  <p className={styles.diffItemDesc}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ===== 5. PROCESS TEASER ===== */}
      <Section>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="badge badge-mint">
              <span>✦</span> Our Process
            </p>
            <h2 className={`${styles.sectionTitle} text-display`}>
              How We <span className="gradient-text-mint">Work.</span>
            </h2>
          </motion.div>

          <motion.div
            className={styles.processGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={i}
                className={styles.processCard}
                variants={staggerItem}
              >
                <span className={styles.processNumber}>{step.number}</span>
                <h3 className={styles.processTitle}>{step.title}</h3>
                <p className={styles.processDesc}>{step.description}</p>
                {i < PROCESS_STEPS.length - 1 && (
                  <div className={styles.processConnector} aria-hidden="true">
                    <ArrowRight size={20} weight="bold" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className={styles.processCta}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
          >
            <Link href="/process" className="btn btn-secondary" data-cursor="link">
              See Full Process <ArrowRight size={16} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ===== 6. WORK TEASER / PORTFOLIO PREVIEW ===== */}
      <Section dark className={styles.portfolioSection}>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="badge badge-blush">
              <span>✦</span> Portfolio
            </p>
            <h2 className={`${styles.sectionTitle} text-display`}>
              Selected <span className="gradient-text-blush">Work.</span>
            </h2>
          </motion.div>

          <motion.div
            className={styles.workGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {portfolioItems.map((item, i) => (
              <motion.div
                key={i}
                className={`${styles.workCard} ${item.size === 'large' ? styles.workCardLarge : ''}`}
                style={{ '--project-accent': item.color }}
                variants={scaleIn}
                data-cursor="VIEW"
              >
                <div
                  className={styles.workCardBg}
                  style={{ background: `linear-gradient(135deg, ${item.color}15, ${item.color}08)` }}
                />
                <div className={styles.workCardContent}>
                  <span
                    className={styles.workCategory}
                    style={{ color: item.color, borderColor: `${item.color}40` }}
                  >
                    {item.category}
                  </span>
                  <h3 className={styles.workTitle}>{item.title}</h3>
                  <p className={styles.workSubtitle}>{item.subtitle}</p>
                </div>
                <Link href={`/work/${item.slug}`} className={styles.workCardHit} aria-label={`Explore ${item.title}`} data-cursor="VIEW" />
                <div className={styles.workCardHover} style={{ borderColor: item.color }}>
                  <span style={{ color: item.color }}>View Project <ArrowUpRight size={16} weight="bold" /></span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className={styles.processCta}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.2}
          >
            <Link href="/work" className="btn btn-secondary" data-cursor="link">
              View All Work <ArrowRight size={16} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ===== INTERACTIVE PARTICLE REVEAL ===== */}
      <ParticleReveal />

      {/* ===== 7. TRUST / SOCIAL PROOF ===== */}
      <Section>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className={`${styles.sectionTitle} text-display`}>
              Built by creatives.{' '}
              <span className="gradient-text">Backed by expertise.</span>
            </h2>
          </motion.div>

          {/* Tools Strip */}
          <motion.div
            className={styles.toolsStrip}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            custom={0.1}
          >
            <p className={styles.toolsLabel}>Tools & Platforms We Master</p>
            <div className={styles.toolsList}>
              {tools.map((tool, i) => (
                <span key={i} className={styles.toolBadge}>
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Team Cards */}
          <motion.div
            className={styles.teamGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {TEAM.map((member, i) => (
              <motion.div
                key={i}
                className={styles.teamCard}
                variants={staggerItem}
                data-cursor="SAY HI"
                whileHover={{ rotateY: 5, rotateX: -3, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={styles.teamAvatar}>
                  <span className={styles.teamInitial}>
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <p className={styles.teamPhilosophy}>&ldquo;{member.philosophy}&rdquo;</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Strip */}
          <motion.div
            className={styles.statsStrip}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {STATS.map((stat, i) => (
              <AnimatedCounter key={i} value={stat.value} label={stat.label} />
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ===== 8. FINAL CTA ===== */}
      <section className={`${styles.ctaSection} noise-overlay`}>
        <div className={styles.ctaBlobContainer} aria-hidden="true">
          <div className={styles.ctaBlob1} />
          <div className={styles.ctaBlob2} />
        </div>

        <div className={`container ${styles.ctaContent}`}>
          <motion.h2
            className={`${styles.ctaTitle} text-display`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            Ready to be the brand{' '}
            <span className="gradient-text">everyone&apos;s talking about?</span>
          </motion.h2>
          <motion.p
            className={styles.ctaSub}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.15}
          >
            Let&apos;s build something iconic together.
          </motion.p>
          <motion.div
            className={styles.ctaButtons}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
          >
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Start a Project <ArrowRight size={18} weight="bold" />
            </Link>
            <Link href="/contact" className="btn btn-secondary" data-cursor="link">
              Talk to Us
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
