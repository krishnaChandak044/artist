'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight, FunnelSimple } from '@phosphor-icons/react';
import styles from './work.module.css';
import { PROJECTS } from '@/lib/projects';

/* ── Animation Variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
};

/* ── Categories ── */
const CATEGORIES = ['All', 'Branding', 'Social Media', 'Ads', 'Websites', 'Video'];

/* ── Portfolio Data ── */

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  const filtered = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <main id="main-content">
      {/* ── HERO ── */}
      <section className={`${styles.hero} noise-overlay`}>
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.blob1} />
          <div className={styles.blob2} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <motion.p className="badge badge-blush" variants={fadeUp} initial="hidden" animate="visible" custom={0.2}>
            <span>✦</span> Portfolio
          </motion.p>
          <motion.h1 className={`${styles.heroTitle} text-display`} variants={fadeUp} initial="hidden" animate="visible" custom={0.35}>
            Selected <span className={styles.heroAccent}>Work.</span>
          </motion.h1>
          <motion.p className={styles.heroSub} variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            Projects that define us. Concepts that prove what we&apos;re capable of. Real work incoming as we grow.
          </motion.p>
        </div>
      </section>

      {/* ── FILTER + GRID ── */}
      <section className={`${styles.gridSection} noise-overlay`}>
        <div className="container">
          {/* Filter Tabs */}
          <motion.div
            className={styles.filterBar}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <FunnelSimple size={16} className={styles.filterIcon} />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterBtnActive : ''}`}
                onClick={() => setActiveFilter(cat)}
                data-cursor="link"
              >
                {cat}
                {activeFilter === cat && (
                  <motion.div className={styles.filterPill} layoutId="filterPill" />
                )}
              </button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <LayoutGroup>
            <motion.div className={styles.grid} layout>
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`
                      ${styles.card}
                      ${project.size === 'featured' ? styles.cardFeatured : ''}
                      ${project.size === 'large' ? styles.cardLarge : ''}
                    `}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{ '--project-color': project.color }}
                    data-cursor="VIEW"
                  >
                    {/* Card background */}
                    <div className={styles.cardBg} style={{ background: project.bg }} />

                    {/* Decorative pattern */}
                    <div className={styles.cardPattern} aria-hidden="true">
                      <span className={styles.patternStar}>✦</span>
                    </div>

                    {/* Content */}
                    <div className={styles.cardContent}>
                      <div className={styles.cardTop}>
                        <div className={styles.cardMeta}>
                          <span
                            className={styles.categoryBadge}
                            style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}
                          >
                            {project.category}
                          </span>
                          <span className={styles.conceptBadge}>{project.badge}</span>
                        </div>
                        <span className={styles.cardYear}>{project.year}</span>
                      </div>

                      <div className={styles.cardBody}>
                        <h2 className={styles.cardTitle}>{project.title}</h2>
                        <p className={styles.cardClient}>{project.client}</p>
                        <p className={styles.cardDesc}>{project.desc}</p>

                        <div className={styles.cardTags}>
                          {project.tags.map((tag, i) => (
                            <span key={i} className={styles.tag}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Link href={`/work/${project.slug}`} className={styles.cardHit} aria-label={`Explore ${project.title}`} data-cursor="VIEW" />

                    {/* Hover overlay */}
                    <motion.div
                      className={styles.cardOverlay}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ borderColor: project.color }}
                    >
                      <div className={styles.overlayContent}>
                        <span className={styles.overlayText} style={{ color: project.color }}>
                          View Case Study <ArrowUpRight size={20} weight="bold" />
                        </span>
                        <p className={styles.overlaySoon}>Explore this project</p>
                      </div>
                    </motion.div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>

          {/* Empty state */}
          {filtered.length === 0 && (
            <motion.div
              className={styles.emptyState}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No projects in this category yet. <Link href="/contact" data-cursor="link">Hire us to change that →</Link></p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── COLLABORATION STRIP ── */}
      <section className={`${styles.collab} noise-overlay`}>
        <div className="container">
          <motion.div
            className={styles.collabInner}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className={styles.collabLeft}>
              <p className="badge"><span>✦</span> Your Brand Next</p>
              <h2 className={`${styles.collabTitle} text-display`}>
                Want to see <span className="gradient-text-blush">your project</span> here?
              </h2>
            </div>
            <div className={styles.collabRight}>
              <p className={styles.collabSub}>
                We&apos;re actively looking for brands to partner with. Every project we take on gets our full obsession.
              </p>
              <Link href="/contact" className="btn btn-primary" data-cursor="link">
                Start a Project <ArrowUpRight size={18} weight="bold" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
