'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
} from '@phosphor-icons/react';
import { SITE_CONFIG, NAV_LINKS, SERVICES } from '@/lib/constants';
import styles from './Footer.module.css';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};



export default function Footer() {
  return (
    <footer className={`${styles.footer} noise-overlay`}>
      {/* Big decorative background text */}
      <div className={styles.bgText} aria-hidden="true">ARTIST</div>

      <div className={`${styles.footerInner} container`}>
        {/* Top — Logo */}
        <motion.div
          className={styles.footerTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          custom={0}
          variants={fadeUpVariant}
        >
          <Link href="/" className={styles.logo} aria-label="Artist - Home">
            <span className={styles.logoEn}>Art</span>
            <span className={styles.logoHi}>तिस्ट</span>
          </Link>
          <p className={styles.tagline}>{SITE_CONFIG.description}</p>
        </motion.div>

        {/* Columns */}
        <div className={styles.columns}>
          {/* About */}
          <motion.div
            className={styles.column}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={1}
            variants={fadeUpVariant}
          >
            <h4 className={styles.columnTitle}>Navigate</h4>
            <ul className={styles.columnList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.columnLink} data-cursor="link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            className={styles.column}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={2}
            variants={fadeUpVariant}
          >
            <h4 className={styles.columnTitle}>Services</h4>
            <ul className={styles.columnList}>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.columnLink}
                    data-cursor="link"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            className={styles.column}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={3}
            variants={fadeUpVariant}
          >
            <h4 className={styles.columnTitle}>Connect</h4>
            <ul className={styles.columnList}>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className={styles.columnLink}
                  data-cursor="link"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <Link href="/contact" className={styles.columnLink} data-cursor="link">
                  Start a Project <ArrowUpRight size={14} weight="bold" />
                </Link>
              </li>
            </ul>


          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className={styles.bottomBar}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          custom={4}
          variants={fadeUpVariant}
        >
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Artist. Crafted with obsession.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/pricing" className={styles.bottomLink} data-cursor="link">Working together</Link>
            <a href="#main-content" className={styles.bottomLink} data-cursor="link">Back to top ↑</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
