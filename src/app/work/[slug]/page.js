import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageWrapper from '@/components/layout/PageWrapper';
import { PROJECTS } from '@/lib/projects';
import styles from './project.module.css';

export function generateStaticParams() { return PROJECTS.map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }) { const project = PROJECTS.find((item) => item.slug === params.slug); return project ? { title: `${project.title} — Work`, description: project.desc } : {}; }

export default function ProjectPage({ params }) {
 const project = PROJECTS.find((item) => item.slug === params.slug);
 if (!project) notFound();
 const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
 return <PageWrapper><article style={{ '--accent': project.color }}>
  <header className={styles.hero}><div className="container"><Link href="/work" className={styles.back} data-cursor="link">← All work</Link><div className={styles.meta}><span>ARTIST / WORK / 0{project.id}</span><span>{project.badge} · {project.year}</span></div><h1 className="text-display">{project.title}</h1><p>{project.desc}</p><div className={styles.heroBottom}><span>{project.category}</span><span>↓ EXPLORE THE THINKING</span></div></div><span className={styles.decor} aria-hidden="true">✳</span></header>
  <section className={styles.details}><div className="container"><div className={styles.side}><span>01 / PROJECT NOTES</span><strong>Made to make<br />a mark.</strong></div><div className={styles.main}><p className={styles.lead}>{project.desc}</p><div className={styles.facts}><div><span>PROJECT TYPE</span><p>{project.badge}</p></div><div><span>DISCIPLINE</span><p>{project.category}</p></div><div><span>FOCUS</span><p>{project.tags.join(' · ')}</p></div></div><h2>What this explores</h2><p>{project.badge === 'Concept' ? 'This is a self-initiated concept: a way to explore an idea and show how we think. It is presented as creative exploration rather than a commissioned client result.' : project.badge === 'Own Brand' ? 'Our own identity is a living example of the way we approach creative work. The system brings together type, color, motion, and a recognizable point of view.' : 'This is an internal framework that helps structure the creative process. It is shared here as an example of our approach, not as a claim about client outcomes.'}</p><div className={styles.tags}>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div></section>
  <section className={styles.poster} aria-label={`${project.title} visual study`}><div className="container"><div className={styles.posterTop}><span>ARTIST / VISUAL STUDY</span><span>0{project.id} — 06</span></div><strong>{project.title.split(': ').pop().split(' ').slice(0,2).join(' ')}</strong><span className={styles.posterMark}>✳</span></div></section>
  <footer className={styles.footer}><div className="container"><div><span>NEXT PROJECT</span><Link href={`/work/${next.slug}`} data-cursor="link">{next.title} ↗</Link></div><Link href="/contact" className="btn btn-primary" data-cursor="link">Have a project? Let&apos;s talk ↗</Link></div></footer>
 </article></PageWrapper>;
}
