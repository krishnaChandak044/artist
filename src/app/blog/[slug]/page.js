import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageWrapper from '@/components/layout/PageWrapper';
import { JOURNAL, getJournalEntry } from '@/lib/journal';
import styles from '../blog.module.css';

export function generateStaticParams() { return JOURNAL.map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }) {
  const entry = getJournalEntry(params.slug);
  return entry ? { title: `${entry.title} — Journal`, description: entry.excerpt } : {};
}
export default function JournalArticle({ params }) {
  const entry = getJournalEntry(params.slug);
  if (!entry) notFound();
  const next = JOURNAL[(JOURNAL.indexOf(entry) + 1) % JOURNAL.length];
  return <PageWrapper><article>
    <header className={`${styles.articleHero} ${styles[entry.color]}`}><div className="container"><Link href="/blog" className={styles.backLink} data-cursor="link">← Back to journal</Link><div className={styles.articleMeta}><span>ARTIST / JOURNAL / {entry.number}</span><span>{entry.category} · {entry.readTime}</span></div><h1 className="text-display">{entry.title}</h1><p>{entry.excerpt}</p><span className={styles.articleMotif} aria-hidden="true">{entry.motif}</span></div></header>
    <div className={styles.articleBody}><div className="container"><aside><span>AN ARTIST PERSPECTIVE</span><span>✳</span></aside><div className={styles.prose}>{entry.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}<blockquote>{entry.takeaway}</blockquote></div></div></div>
    <footer className={styles.articleFooter}><div className="container"><div><span>KEEP READING</span><Link href={`/blog/${next.slug}`} data-cursor="link">{next.title} <span>↗</span></Link></div><Link href="/contact" className="btn btn-primary" data-cursor="link">Start a project ↗</Link></div></footer>
  </article></PageWrapper>;
}
