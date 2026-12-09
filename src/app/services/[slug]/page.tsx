import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findService, services } from '@/lib/site';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({slug})=>({slug})); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  return service ? { title: service.name, description: service.summary } : { title: 'Service not found' };
}
export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return <section className="container section"><Link className="link" href="/services">← All services</Link>
    <p className="eyebrow" style={{marginTop:24}}>{service.category} · {service.duration}</p>
    <h1>{service.name}</h1><p className="lead">{service.summary}</p><p>{service.description}</p>
    <Link className="button" href="/contact">Ask about this service</Link>
  </section>;
}
