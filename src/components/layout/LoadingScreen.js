'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState('typing'); // typing → glow → exit

  useEffect(() => {
    // Check if already visited this session
    if (typeof window !== 'undefined') {
      const hasVisited = sessionStorage.getItem('artist-visited');
      if (hasVisited) {
        setIsVisible(false);
        return;
      }
    }

    // Phase: typing → glow → exit
    const glowTimer = setTimeout(() => setPhase('glow'), 1600);
    const exitTimer = setTimeout(() => {
      setPhase('exit');
      sessionStorage.setItem('artist-visited', 'true');
    }, 2400);
    const hideTimer = setTimeout(() => setIsVisible(false), 3200);

    return () => {
      clearTimeout(glowTimer);
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.loader}
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className={styles.content}>
            {/* Glow background */}
            <motion.div
              className={styles.glow}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                phase === 'glow' || phase === 'exit'
                  ? { opacity: 0.6, scale: 1.2 }
                  : { opacity: 0.2, scale: 1 }
              }
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />

            {/* Logo */}
            <div className={styles.logoContainer}>
              <motion.span
                className={styles.logoEnglish}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Art
              </motion.span>
              <motion.span
                className={styles.logoHindi}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                तिस्ट
              </motion.span>
            </div>

            {/* Tagline */}
            <motion.p
              className={styles.tagline}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'glow' || phase === 'exit' ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              Creative Studio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
