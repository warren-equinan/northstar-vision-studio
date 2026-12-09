import { ServiceCard } from '@/components/ServiceCard';
import { services } from '@/lib/site';
export const metadata = { title: 'Services' };
export default function ServicesPage() {
  return <section className="container section"><p className="eyebrow">Our services</p><h1>Care and eyewear</h1>
    <p className="lead">Explore our eye care and eyewear services.</p>
    <div className="grid">{services.map(service=><ServiceCard key={service.slug} service={service}/>)}</div>
  </section>;
}
