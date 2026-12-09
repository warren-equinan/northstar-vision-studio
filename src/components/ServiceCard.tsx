import Link from 'next/link';
import type { Service } from '@/lib/site';
export function ServiceCard({ service }: { service: Service }) {
  return <article className="panel">
    <p className="eyebrow">{service.category} · {service.duration}</p>
    <h3>{service.name}</h3><p>{service.summary}</p>
    <Link className="link" href={`/services/${service.slug}`}>Explore service →</Link>
  </article>;
}
