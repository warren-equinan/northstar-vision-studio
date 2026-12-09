import { locations } from '@/lib/site';
export const metadata = { title: 'Locations' };
export default function LocationsPage() {
  return <section className="container section"><p className="eyebrow">Visit us</p><h1>Find a studio</h1><p className="lead">Our fictional locations for testing only.</p>
    <div className="grid">{locations.map(location=><article className="panel" key={location.id}>
      <p className="eyebrow">{location.city}</p><h2>{location.name}</h2><p>{location.address}</p><p>{location.hours}</p>
    </article>)}</div>
  </section>;
}
