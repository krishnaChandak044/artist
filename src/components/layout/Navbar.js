'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { List, X } from '@phosphor-icons/react';
import { NAV_LINKS } from '@/lib/constants';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isLightHero = ['/', '/about', '/services', '/process', '/work', '/blog', '/contact'].includes(pathname) || pathname.startsWith('/services/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isMobileMenuOpen]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isLightHero && !isScrolled ? styles.onLight : ''}`}
        role="banner"
      >
        <nav className={`${styles.navInner} container`} aria-label="Main navigation">
          {/* Logo */}
          <Link href="/" className={styles.logo} data-cursor="link" aria-label="Artist - Home">
            <span className={styles.logoEn}>Art</span>
            <span className={styles.logoHi}>तिस्ट</span>
          </Link>

          {/* Desktop Links */}
          <ul className={styles.navLinks}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
                  data-cursor="link"
                >
                  {pathname === link.href && (
                    <motion.span
                      className={styles.activeMarker}
                      layoutId="activeNavMarker"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button (Desktop) */}
          <Link href="/contact" className={`${styles.navCta} btn btn-primary`} data-cursor="link">
            Start a Project
          </Link>

          {/* Hamburger (Mobile) */}
          <button
            className={styles.hamburger}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X size={28} weight="bold" /> : <List size={28} weight="bold" />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            className={styles.mobileMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsMobileMenuOpen(false);
            }}
          >
            <motion.div
              className={styles.mobileMenuInner}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.mobileMenuHeader}>
                <Link
                  href="/"
                  className={styles.logo}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Artist - Home"
                >
                  <span className={styles.logoEn}>Art</span>
                  <span className={styles.logoHi}>तिस्ट</span>
                </Link>
                <button
                  type="button"
                  className={styles.mobileCloseBtn}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={26} weight="bold" />
                </button>
              </div>

              <nav className={styles.mobileNav}>
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileLinkActive : ''}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className={styles.mobileLinkNumber}>0{i + 1}</span>
                      {link.label}
                      {pathname === link.href && <span className={styles.mobileStar}>✦</span>}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className={styles.mobileFooter}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <Link
                  href="/contact"
                  className="btn btn-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Start a Project →
                </Link>
                <p className={styles.mobileEmail}>hello@artistagency.in</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
