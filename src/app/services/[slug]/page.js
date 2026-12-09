import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICES } from '@/lib/constants';
import styles from './slug.module.css';
import ServicePageClient from './ServicePageClient';

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: service.title,
    description: `${service.shortDesc} — Artist Creative Agency`,
  };
}

export default function ServicePage({ params }) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return <ServicePageClient slug={params.slug} service={service} />;
}
