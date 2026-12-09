import Link from 'next/link';
import PageWrapper from '@/components/layout/PageWrapper';
import styles from './pricing.module.css';

export const metadata = {
  title: 'Pricing',
  description: 'Explore ways to work with Artist, from focused creative projects to ongoing brand partnerships.',
};

const ways = [
  { number: '01', title: 'One clear thing.', type: 'Focused project', color: 'butter', intro: 'For a specific launch, film, identity, or website that needs a sharp creative team.', includes: ['A defined brief and deliverables', 'Creative direction and production', 'A clear project timeline', 'Review rounds agreed up front'], ideal: 'Best for a focused goal with a finish line.' },
  { number: '02', title: 'Keep showing up.', type: 'Monthly partnership', color: 'lavender', intro: 'For brands that need a steady rhythm of thoughtful content and creative support.', includes: ['Monthly planning and priorities', 'Content production and design', 'Ongoing collaboration', 'Regular review and refinement'], ideal: 'Best for building momentum over time.' },
  { number: '03', title: 'Build the whole world.', type: 'Full creative partner', color: 'mint', intro: 'For ambitious brands ready to align strategy, identity, content, digital, and campaigns.', includes: ['Discovery and brand direction', 'Connected creative across channels', 'A joined-up production plan', 'Long-term iteration and support'], ideal: 'Best for a bigger transformation.' },
];

export default function PricingPage() {
  return <PageWrapper><section className={styles.hero}><div className="container"><div className={styles.topline}><span>ARTIST / WORKING TOGETHER</span><span>GOOD WORK STARTS WITH A GOOD FIT</span></div><div className={styles.heroGrid}><h1 className="text-display">Big ideas.<br /><em>Clear plans.</em></h1><p>Every brand has a different brief. We shape the scope around the work you actually need, then agree on a clear proposal before anything begins.</p></div><div className={styles.bottomline}><span>THREE WAYS TO BEGIN</span><span>↓</span></div></div></section>
    <section className={styles.models}><div className="container"><div className={styles.intro}><span>01 / THE OPTIONS</span><h2 className="text-display">Choose your<br />starting point.</h2></div><div className={styles.grid}>{ways.map((way) => <article className={`${styles.card} ${styles[way.color]}`} key={way.number}><div className={styles.cardTop}><span>{way.number} / 03</span><span>✳</span></div><div className={styles.cardBody}><p className={styles.type}>{way.type}</p><h3>{way.title}</h3><p className={styles.description}>{way.intro}</p><ul>{way.includes.map((item) => <li key={item}>{item}</li>)}</ul><p className={styles.ideal}>{way.ideal}</p><Link href="/contact" className={styles.cardLink} data-cursor="link">Talk about this <span>↗</span></Link></div></article>)}</div><p className={styles.note}>Every proposal is tailored. We&apos;ll outline deliverables, timing, and cost after we understand your brief.</p></div></section>
    <section className={styles.how}><div className="container"><div className={styles.howTitle}><span>02 / NO GUESSWORK</span><h2 className="text-display">Here&apos;s how<br />we scope it.</h2></div><div className={styles.howList}><div><span>01</span><h3>Tell us the ambition.</h3><p>What are you building, who is it for, and what needs to change?</p></div><div><span>02</span><h3>We find the right shape.</h3><p>We recommend the services and approach that fit your goals.</p></div><div><span>03</span><h3>You get a clear proposal.</h3><p>Scope, deliverables, timeline, and cost are agreed before work begins.</p></div></div></div></section>
    <section className={styles.cta}><div className="container"><span>START WITH A CONVERSATION</span><h2 className="text-display">Your next move<br /><em>starts here.</em></h2><Link href="/contact" className="btn btn-primary" data-cursor="link">Tell us about your project ↗</Link></div></section>
  </PageWrapper>;
}
