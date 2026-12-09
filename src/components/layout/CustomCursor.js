'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './CustomCursor.module.css';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  const lerp = (start, end, factor) => start + (end - start) * factor;

  const animate = useCallback(() => {
    posRef.current.x = lerp(posRef.current.x, targetRef.current.x, 0.15);
    posRef.current.y = lerp(posRef.current.y, targetRef.current.y, 0.15);

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
    }
    if (cursorDotRef.current) {
      cursorDotRef.current.style.transform = `translate3d(${targetRef.current.x}px, ${targetRef.current.y}px, 0)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Check touch device
    if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const handleMouseEnter = () => setIsHidden(false);
    const handleMouseLeave = () => setIsHidden(true);

    // Detect hover targets
    const handleElementHover = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const cursorType = target.getAttribute('data-cursor');
        setIsHovering(true);
        setCursorText(cursorType === 'link' ? '' : cursorType);
      }
    };

    const handleElementLeave = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        setIsHovering(false);
        setCursorText('');
      }
    };

    // Also detect generic interactive elements
    const handleGenericHover = (e) => {
      const interactive = e.target.closest('a, button, [role="button"], input, textarea, select, label');
      if (interactive && !e.target.closest('[data-cursor]')) {
        setIsHovering(true);
      }
    };

    const handleGenericLeave = (e) => {
      const interactive = e.target.closest('a, button, [role="button"], input, textarea, select, label');
      if (interactive && !e.target.closest('[data-cursor]')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleElementHover, { passive: true });
    document.addEventListener('mouseout', handleElementLeave, { passive: true });
    document.addEventListener('mouseover', handleGenericHover, { passive: true });
    document.addEventListener('mouseout', handleGenericLeave, { passive: true });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleElementHover);
      document.removeEventListener('mouseout', handleElementLeave);
      document.removeEventListener('mouseover', handleGenericHover);
      document.removeEventListener('mouseout', handleGenericLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Outer ring — lerped, soft follow */}
      <div
        ref={cursorRef}
        className={`${styles.cursor} ${isHovering ? styles.hovering : ''} ${isHidden ? styles.hidden : ''} ${cursorText ? styles.hasText : ''}`}
        aria-hidden="true"
      >
        {cursorText && <span className={styles.cursorText}>{cursorText}</span>}
      </div>

      {/* Inner dot — instant follow */}
      <div
        ref={cursorDotRef}
        className={`${styles.cursorDot} ${isHovering ? styles.dotHovering : ''} ${isHidden ? styles.hidden : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
