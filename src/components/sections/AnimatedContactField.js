'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, PaperPlaneTilt } from '@phosphor-icons/react';
import { SITE_CONFIG } from '@/lib/constants';
import styles from './AnimatedContactField.module.css';

export default function AnimatedContactField() {
  const [message, setMessage] = useState('');
  const [flying, setFlying] = useState(false);
  const [sent, setSent] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const submit = (event) => {
    event.preventDefault();
    if (!message.trim() || sent) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setFlying(true);
    const body = `Hi Artist,\n\n${message.trim()}\n\nSent from the quick note on the Artist website.`;
    const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('A quick note for Artist')}&body=${encodeURIComponent(body)}`;

    // Let the paper plane complete its 620ms flight before opening the email draft.
    timers.current.push(setTimeout(() => {
      setFlying(false);
      setSent(true);
      window.location.href = mailto;
      timers.current.push(setTimeout(() => {
        setSent(false);
        setFlying(false);
        setMessage('');
      }, 1900));
    }, 620));
  };

  return (
    <section className={styles.section} aria-labelledby="quick-note-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A SHORTCUT TO HELLO</p>
          <h2 id="quick-note-title">Just one thought?</h2>
          <p>Drop us a line and we’ll open a ready-to-send email draft.</p>
        </div>
        <form className={`${styles.field} ${flying ? styles.flying : ''} ${sent ? styles.sent : ''}`} onSubmit={submit}>
          <span className={`${styles.flightPlane} ${flying ? styles.flightActive : ''}`} aria-hidden="true">
            <PaperPlaneTilt weight="fill" />
          </span>
          <label className={styles.visuallyHidden} htmlFor="quick-note">Your message</label>
          <input
            id="quick-note"
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type a quick message…"
            required
            maxLength={240}
            disabled={flying || sent}
          />
          <button className={styles.sendButton} type="submit" aria-label="Prepare quick email" disabled={flying || sent || !message.trim()}>
            <span className={`${styles.buttonPlane} ${sent ? styles.planeAway : ''}`} aria-hidden="true"><PaperPlaneTilt weight="fill" /></span>
            <span className={`${styles.buttonCheck} ${sent ? styles.checkIn : ''}`} aria-hidden="true"><Check weight="bold" /></span>
          </button>
        </form>
        <p className={styles.hint} aria-live="polite">{sent ? 'Your email draft is ready. Send it from your email app.' : 'Your note stays editable in your email app before you send it.'}</p>
      </div>
    </section>
  );
}
