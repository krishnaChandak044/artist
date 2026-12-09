'use client';

import { useEffect, useRef } from 'react';
import styles from './ParticleReveal.module.css';

export default function ParticleReveal() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!host || !canvas || !context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let frame = 0;
    let pointerEntered = false;
    let touchPointer = false;
    let pointer = { x: 0, y: 0 };
    let easedPointer = { x: 0, y: 0 };
    const start = performance.now();

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const step = Math.max(9, Math.min(width, height) / 22);
      particles = [];
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          particles.push({ homeX: x, homeY: y, x, y, vx: 0, vy: 0, radius: 1 + Math.random() * 1.6 });
        }
      }
      pointer = { x: width / 2, y: height / 2 };
      easedPointer = { ...pointer };
    };

    const setPointer = (event) => {
      const rect = host.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (event.pointerType === 'touch') touchPointer = true;
    };
    const onEnter = (event) => { pointerEntered = true; setPointer(event); };
    const onMove = (event) => { pointerEntered = true; setPointer(event); };
    const onLeave = (event) => {
      if (event.pointerType === 'touch' || touchPointer) {
        touchPointer = true;
        pointerEntered = false;
      } else pointerEntered = false;
    };

    const draw = (now) => {
      const elapsed = (now - start) / 1000;
      if (!pointerEntered || touchPointer) {
        pointer = {
          x: width * (0.5 + 0.23 * Math.sin(elapsed * 0.47)),
          y: height * (0.5 + 0.2 * Math.sin(elapsed * 0.63 + 1.1)),
        };
      }
      easedPointer.x += (pointer.x - easedPointer.x) * 0.16;
      easedPointer.y += (pointer.y - easedPointer.y) * 0.16;
      context.clearRect(0, 0, width, height);
      const radius = 0.34 * Math.min(width, height);

      for (const particle of particles) {
        const dx = particle.x - easedPointer.x;
        const dy = particle.y - easedPointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < radius && distance > 0) {
          const force = (1 - distance / radius) ** 2 * 3.4;
          particle.vx += (dx / distance) * force;
          particle.vy += (dy / distance) * force;
        }
        particle.vx += (particle.homeX - particle.x) * 0.024;
        particle.vy += (particle.homeY - particle.y) * 0.024;
        particle.vx *= 0.86;
        particle.vy *= 0.86;
        particle.x += particle.vx;
        particle.y += particle.vy;

        const displacement = Math.hypot(particle.x - particle.homeX, particle.y - particle.homeY);
        const alpha = Math.max(0, 0.72 - displacement / 70);
        if (alpha > 0) {
          context.beginPath();
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.fillStyle = `rgba(201, 184, 255, ${alpha})`;
          context.fill();
        }
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener('pointerenter', onEnter);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section className={styles.section} aria-label="Interactive particle reveal">
      <div className={styles.plate} ref={hostRef}>
        <div className={styles.content}>
          <p className={styles.kicker}>A CREATIVE STUDIO, IN FOCUS</p>
          <h2 className={styles.headline}>Make room<br />for <span>remarkable.</span></h2>
          <p className={styles.caption}>MOVE TO REVEAL &nbsp;·&nbsp; IDEAS TAKE SHAPE</p>
        </div>
        <canvas className={styles.canvas} ref={canvasRef} aria-hidden="true" />
      </div>
    </section>
  );
}
