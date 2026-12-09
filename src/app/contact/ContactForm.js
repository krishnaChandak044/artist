'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from '@phosphor-icons/react';
import { SERVICES, SITE_CONFIG } from '@/lib/constants';
import AnimatedContactField from '@/components/sections/AnimatedContactField';
import styles from './contact.module.css';

const initial = { name: '', email: '', brand: '', services: [], budget: '', timeline: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [prepared, setPrepared] = useState(false);
  const update = (key, value) => { setForm((current) => ({ ...current, [key]: value })); setPrepared(false); };
  const toggleService = (title) => update('services', form.services.includes(title) ? form.services.filter((service) => service !== title) : [...form.services, title]);
  const submit = (event) => {
    event.preventDefault();
    const subject = `Project enquiry from ${form.name}${form.brand ? ` / ${form.brand}` : ''}`;
    const body = [
      `Hi Artist,`, '', `I'd like to talk about a project.`, '',
      `Name: ${form.name}`, `Email: ${form.email}`, `Brand / company: ${form.brand || 'Not provided'}`,
      `Services: ${form.services.join(', ') || 'Not sure yet'}`, `Budget: ${form.budget || 'To discuss'}`,
      `Timeline: ${form.timeline || 'To discuss'}`, '', 'About the project:', form.message, '', 'Looking forward to speaking.'
    ].join('\n');
    setPrepared(true);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return <main id="main-content">
    <section className={styles.hero}><div className="container"><div className={styles.topline}><span>ARTIST / CONTACT</span><span>OPEN FOR THE RIGHT IDEAS ✳</span></div><div className={styles.heroGrid}><h1 className="text-display">Let&apos;s make<br /><em>some noise.</em></h1><div><span className={styles.asterisk}>✳</span><p>Tell us what you have in mind. The half formed ideas, ambitious plans, and impossible briefs are all welcome.</p></div></div><div className={styles.heroBottom}><span>THE FIRST STEP IS A CONVERSATION</span><span>↓</span></div></div></section>
    <AnimatedContactField />
    <section className={styles.main}><div className="container"><div className={styles.columns}><aside className={styles.sidebar}><span className={styles.kicker}>01 / GET IN TOUCH</span><h2 className="text-display">Every great thing starts somewhere.</h2><p>Share a few details and your email app will open with everything ready to send. You can edit it before sending.</p><div className={styles.direct}><span>KEEP IT SIMPLE?</span><a href={`mailto:${SITE_CONFIG.email}`} data-cursor="link">{SITE_CONFIG.email} <ArrowUpRight size={20} /></a></div><div className={styles.sideMark} aria-hidden="true">A✳</div></aside>
      <form className={styles.form} onSubmit={submit}>
        <div className={styles.formHeader}><span>PROJECT ENQUIRY</span><span>* REQUIRED</span></div>
        <div className={styles.twoCols}><label>Your name *<input required type="text" autoComplete="name" placeholder="What should we call you?" value={form.name} onChange={(e) => update('name', e.target.value)} /></label><label>Email address *<input required type="email" autoComplete="email" placeholder="you@yourbrand.com" value={form.email} onChange={(e) => update('email', e.target.value)} /></label></div>
        <label>Brand or company<input type="text" autoComplete="organization" placeholder="Your brand name (if you have one)" value={form.brand} onChange={(e) => update('brand', e.target.value)} /></label>
        <fieldset className={styles.services}><legend>What can we help with?</legend><div className={styles.chips}>{SERVICES.map((service) => <button type="button" key={service.slug} aria-pressed={form.services.includes(service.title)} onClick={() => toggleService(service.title)} className={form.services.includes(service.title) ? styles.selected : ''} data-cursor="link">{form.services.includes(service.title) ? '✳ ' : '+ '}{service.title}</button>)}</div></fieldset>
        <div className={styles.twoCols}><label>Approximate budget<select value={form.budget} onChange={(e) => update('budget', e.target.value)}><option value="">Select a range</option><option>Under ₹50,000</option><option>₹50,000–₹1,00,000</option><option>₹1,00,000–₹3,00,000</option><option>₹3,00,000+</option><option>Let&apos;s discuss</option></select></label><label>Ideal timeline<select value={form.timeline} onChange={(e) => update('timeline', e.target.value)}><option value="">Select a timeline</option><option>As soon as possible</option><option>Within a month</option><option>1–3 months</option><option>Just exploring</option></select></label></div>
        <label>Tell us about the project *<textarea required rows="5" placeholder="What are you making, changing, or dreaming up?" value={form.message} onChange={(e) => update('message', e.target.value)} /></label>
        <div className={styles.submitRow}><p>Submitting opens your email app with a prepared message. Please press send there to reach us.</p><button type="submit" className="btn btn-primary" data-cursor="link">Prepare email <ArrowRight size={18} /></button></div>
        {prepared && <p role="status" className={styles.status}>Your email draft is ready. Send it from your email app to complete the enquiry. If it didn&apos;t open, email us directly at <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.</p>}
      </form></div></div></section>
    <section className={styles.after}><div className="container"><span className={styles.kicker}>02 / WHAT HAPPENS NEXT</span><div className={styles.steps}><div><strong>01</strong><h3>Send the brief.</h3><p>A few lines are enough to begin. We can work out the details together.</p></div><div><strong>02</strong><h3>Find the angle.</h3><p>We&apos;ll talk through your goals, audience, and what a good result looks like.</p></div><div><strong>03</strong><h3>Make it real.</h3><p>Once the scope feels right, we&apos;ll shape a plan and get creating.</p></div></div><Link href="/services" className={styles.servicesLink} data-cursor="link">Explore what we do <ArrowUpRight size={22} /></Link></div></section>
  </main>;
}
