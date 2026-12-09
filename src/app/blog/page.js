import Link from 'next/link';
import PageWrapper from '@/components/layout/PageWrapper';
import { JOURNAL } from '@/lib/journal';
import styles from './blog.module.css';

export const metadata = {
  title: 'Journal',
  description: 'Ideas on brands, content, design, and digital experiences from the Artist studio.',
};

export default function BlogPage() {
  const [featured, ...rest] = JOURNAL;
  return (
    <PageWrapper>
      <section className={`${styles.hero} noise-overlay`}>
        <div className="container">
          <div className={styles.eyebrow}><span>✳</span> The Artist Journal <span> / Notes from the studio</span></div>
          <div className={styles.heroGrid}>
            <h1 className="text-display">Ideas with<br /><em>an edge.</em></h1>
            <p>Thoughts on the things we make and the choices behind them. A place for sharper questions, stronger ideas, and work with a point of view.</p>
          </div>
          <div className={styles.issueLine}><span>ISSUE NO. 001</span><span>Scroll to explore ↓</span></div>
        </div>
      </section>
      <section className={styles.entries}>
        <div className="container">
          <div className={styles.sectionIntro}><span>01 / FEATURED STORY</span><span>STUDIO NOTES · 2026</span></div>
          <Link href={`/blog/${featured.slug}`} className={`${styles.featured} ${styles[featured.color]}`} data-cursor="link">
            <div className={styles.featuredArt} aria-hidden="true"><span className={styles.artIndex}>ARTIST / JOURNAL</span><span className={styles.artWord}>{featured.motif}</span><span className={styles.artCorner}>✳</span></div>
            <div className={styles.featuredCopy}><span className={styles.meta}>{featured.category} / {featured.readTime}</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><span className={styles.readLink}>Read the story <span>↗</span></span></div>
          </Link>
          <div className={styles.sectionIntro}><span>02 / MORE TO READ</span><span>FOUR IDEAS. NO FILLER.</span></div>
          <div className={styles.grid}>
            {rest.map((entry) => <Link href={`/blog/${entry.slug}`} className={`${styles.card} ${styles[entry.color]}`} key={entry.slug} data-cursor="link"><div className={styles.cardArt} aria-hidden="true"><span>{entry.number} / ARTIST</span><strong>{entry.motif}</strong><span className={styles.cardSpark}>✳</span></div><div className={styles.cardCopy}><span className={styles.meta}>{entry.category} / {entry.readTime}</span><h3>{entry.title}</h3><p>{entry.excerpt}</p><span className={styles.readLink}>Read the story <span>↗</span></span></div></Link>)}
          </div>
        </div>
      </section>
      <section className={styles.endNote}><div className="container"><span>AN OPEN INVITATION</span><h2 className="text-display">Have an idea worth <em>making?</em></h2><Link href="/contact" className="btn btn-primary" data-cursor="link">Let&apos;s talk <span>↗</span></Link></div></section>
    </PageWrapper>
  );
}
