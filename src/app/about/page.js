'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Fire,
  Target,
  Handshake,
  Rocket,
  ArrowRight,
} from '@phosphor-icons/react';
import { TEAM } from '@/lib/constants';
import styles from './about.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const values = [
  { icon: Fire, title: 'Obsession over adequacy', desc: 'Good enough is never enough. We push every project to its absolute limit.', color: 'var(--color-blush)' },
  { icon: Target, title: 'Strategy before execution', desc: 'We never create blindly. Every post, every ad, every pixel has a purpose behind it.', color: 'var(--color-mint)' },
  { icon: Handshake, title: 'Honest collaboration', desc: 'We tell you what you need to hear, not what you want to hear. That\'s how greatness is built.', color: 'var(--color-butter)' },
  { icon: Rocket, title: 'Results that matter', desc: 'Beautiful work that doesn\'t convert is just decoration. We don\'t do decoration.', color: 'var(--color-lavender)' },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      {/* ===== HERO ===== */}
      <section className={`${styles.hero} noise-overlay`}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <motion.p className="badge" variants={fadeUp} initial="hidden" animate="visible" custom={0.2}>
            <span>✦</span> Our Story
          </motion.p>
          <motion.h1 className={`${styles.heroTitle} text-display`} variants={fadeUp} initial="hidden" animate="visible" custom={0.35}>
            We Are{' '}
            <span className={styles.heroLogoInline}>
              <span className={styles.logoEn}>Art</span>
              <span className={styles.logoHi}>तिस्ट</span>
            </span>
          </motion.h1>
          <motion.p className={styles.heroSub} variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            Three creatives who decided that mediocre branding shouldn&apos;t exist. So we built a studio to prove it.
          </motion.p>
        </div>
      </section>

      {/* ===== THE STORY ===== */}
      <section className={`${styles.storySection} noise-overlay`}>
        <div className={`container ${styles.storyGrid}`}>
          <motion.div
            className={styles.storyQuote}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className={styles.pullQuote}>
              &ldquo;Every brand has a story. We make sure it&apos;s one worth telling.&rdquo;
            </blockquote>
          </motion.div>

          <motion.div
            className={styles.storyText}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className={`${styles.storyHeading} text-heading`}>The Origin</h2>
            <p>
              Artist was born from a simple frustration — watching brilliant brands get buried by generic content, cookie-cutter ads, and forgettable visuals. We knew there had to be a better way.
            </p>
            <p>
              Founded by Abhishek Pandey, a cinematographer who sees the world through frames, Artist is a full-service creative agency that treats every brand like a masterpiece in progress. We don&apos;t just manage accounts — we build identities that make people stop scrolling.
            </p>
            <p>
              Our name says it all. <strong>&ldquo;Art&rdquo;</strong> — the universal language of creativity. <strong>&ldquo;तिस्ट&rdquo;</strong> — rooted in India, rooted in culture. Together, they form <em>Artist</em> — a studio where global creative standards meet Indian storytelling instinct.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== MEET THE TEAM ===== */}
      <section className={`${styles.teamSection} section-padding noise-overlay`}>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="badge"><span>✦</span> The People</p>
            <h2 className={`${styles.sectionTitle} text-display`}>
              Meet the <span className="gradient-text">Team.</span>
            </h2>
            <p className={styles.sectionSub}>
              Small team, big obsession. Every project gets all of us.
            </p>
          </motion.div>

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
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={styles.teamAvatarLarge}>
                  <span className={styles.teamInitial}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className={styles.teamInfo}>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                  <p className={styles.teamPhilosophy}>&ldquo;{member.philosophy}&rdquo;</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className={`${styles.valuesSection} section-padding noise-overlay`}>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="badge badge-mint"><span>✦</span> Our DNA</p>
            <h2 className={`${styles.sectionTitle} text-display`}>
              What We <span className="gradient-text-mint">Stand For.</span>
            </h2>
          </motion.div>

          <motion.div
            className={styles.valuesGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div key={i} className={styles.valueCard} variants={staggerItem}>
                  <div className={styles.valueIcon} style={{ color: val.color, background: `${val.color}12` }}>
                    <Icon size={28} weight="duotone" />
                  </div>
                  <h3 className={styles.valueTitle}>{val.title}</h3>
                  <p className={styles.valueDesc}>{val.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== BILINGUAL BRAND MOMENT ===== */}
      <section className={`${styles.brandSection} noise-overlay`}>
        <div className={`container ${styles.brandContent}`}>
          <motion.div
            className={styles.brandLogo}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={styles.brandEn}>Art</span>
            <span className={styles.brandHi}>तिस्ट</span>
          </motion.div>

          <motion.div
            className={styles.brandExplain}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={0.2}
          >
            <p className={styles.brandText}>
              <strong>&ldquo;Art&rdquo;</strong> — the universal language of creativity, set in sharp Latin geometry.
            </p>
            <p className={styles.brandText}>
              <strong>&ldquo;तिस्ट&rdquo;</strong> — Devanagari script that phonetically completes &ldquo;Artist&rdquo;, rooted in Indian culture.
            </p>
            <p className={styles.brandStatement}>
              Two scripts. One baseline. One creative studio that speaks both languages.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className={`${styles.ctaSection} noise-overlay`}>
        <div className={`container ${styles.ctaContent}`}>
          <motion.h2
            className={`${styles.ctaTitle} text-display`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Want to work with us?
          </motion.h2>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.15}
          >
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Start a Project <ArrowRight size={18} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
