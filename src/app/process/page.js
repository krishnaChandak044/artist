'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, MagnifyingGlass, PaintBrush, Checks, RocketLaunch, ChartLineUp, ArrowsClockwise, Strategy } from '@phosphor-icons/react';
import styles from './process.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const phases = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    subtitle: 'We learn everything about your brand, audience, and goals.',
    color: 'var(--color-lavender)',
    icon: MagnifyingGlass,
    deliverables: [
      { icon: Phone, text: 'Onboarding call (60 min deep-dive)' },
      { icon: MagnifyingGlass, text: 'Brand audit — what\'s working, what\'s not' },
      { icon: Strategy, text: 'Competitor research & market positioning' },
      { icon: Checks, text: 'Strategy document delivery' },
    ],
    duration: 'Week 1',
  },
  {
    number: '02',
    title: 'Creative Development',
    subtitle: 'We build the creative arsenal — moodboards, calendars, designs.',
    color: 'var(--color-blush)',
    icon: PaintBrush,
    deliverables: [
      { icon: PaintBrush, text: 'Moodboarding & visual direction' },
      { icon: Checks, text: 'Content planning / Calendar creation' },
      { icon: PaintBrush, text: 'Design drafts & script writing' },
      { icon: ArrowsClockwise, text: 'Revision rounds (2 included)' },
    ],
    duration: 'Week 2-3',
  },
  {
    number: '03',
    title: 'Execute & Launch',
    subtitle: 'We produce, quality-check, and launch. Zero half-measures.',
    color: 'var(--color-mint)',
    icon: RocketLaunch,
    deliverables: [
      { icon: RocketLaunch, text: 'Production (shoot / design / develop)' },
      { icon: Checks, text: 'Internal quality check & review' },
      { icon: RocketLaunch, text: 'Launch / Go-live deployment' },
      { icon: ChartLineUp, text: 'Ad campaign activation (if applicable)' },
    ],
    duration: 'Week 3-4',
  },
  {
    number: '04',
    title: 'Grow & Optimise',
    subtitle: 'We don\'t set and forget. We track, test, and improve — relentlessly.',
    color: 'var(--color-butter)',
    icon: ChartLineUp,
    deliverables: [
      { icon: ChartLineUp, text: 'Weekly performance reports' },
      { icon: ArrowsClockwise, text: 'A/B testing on creative & copy' },
      { icon: Strategy, text: 'Monthly strategy review call' },
      { icon: ArrowsClockwise, text: 'Iterative improvement cycle' },
    ],
    duration: 'Ongoing',
  },
];

export default function ProcessPage() {
  return (
    <main id="main-content">
      {/* ===== HERO ===== */}
      <section className={`${styles.hero} noise-overlay`}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <motion.p className="badge badge-mint" variants={fadeUp} initial="hidden" animate="visible" custom={0.2}>
            <span>✦</span> How We Work
          </motion.p>
          <motion.h1
            className={`${styles.heroTitle} text-display`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            How <span className={styles.heroLogoInline}>
              <span className={styles.logoEn}>Art</span>
              <span className={styles.logoHi}>तिस्ट</span>
            </span>{' '}Works.
          </motion.h1>
          <motion.p className={styles.heroSub} variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            Structured. Creative. Relentless. Four phases that take brands from concept to conversion.
          </motion.p>
        </div>
      </section>

      {/* ===== PHASES ===== */}
      <section className={`${styles.phasesSection} noise-overlay`}>
        <div className="container">
          {/* Timeline line */}
          <div className={styles.timeline} aria-hidden="true" />

          {phases.map((phase, i) => {
            const PhaseIcon = phase.icon;
            return (
              <motion.div
                key={i}
                className={styles.phaseBlock}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Timeline dot */}
                <div className={styles.timelineDot} style={{ background: phase.color, boxShadow: `0 0 20px ${phase.color}40` }} />

                {/* Duration badge */}
                <div className={styles.phaseDuration} style={{ color: phase.color }}>
                  {phase.duration}
                </div>

                {/* Card */}
                <div className={styles.phaseCard}>
                  {/* Background number */}
                  <span className={styles.phaseBgNumber}>{phase.number}</span>

                  <div className={styles.phaseHeader}>
                    <div className={styles.phaseIcon} style={{ color: phase.color, background: `${phase.color}12` }}>
                      <PhaseIcon size={28} weight="duotone" />
                    </div>
                    <div>
                      <span className={styles.phaseNumber} style={{ color: phase.color }}>Phase {phase.number}</span>
                      <h2 className={styles.phaseTitle}>{phase.title}</h2>
                    </div>
                  </div>

                  <p className={styles.phaseSubtitle}>{phase.subtitle}</p>

                  <div className={styles.phaseDeliverables}>
                    <h4 className={styles.deliverablesLabel}>Deliverables</h4>
                    {phase.deliverables.map((d, j) => {
                      const DIcon = d.icon;
                      return (
                        <div key={j} className={styles.deliverableItem}>
                          <DIcon size={16} weight="bold" style={{ color: phase.color, flexShrink: 0 }} />
                          <span>{d.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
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
            Ready to start your <span className="gradient-text">journey?</span>
          </motion.h2>
          <motion.p className={styles.ctaSub} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.1}>
            Every great brand transformation starts with a single conversation.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.2}>
            <Link href="/contact" className="btn btn-primary" data-cursor="link">
              Start a Project <ArrowRight size={18} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
