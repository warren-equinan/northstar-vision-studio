import Link from 'next/link';
import { ServiceCard } from '@/components/ServiceCard';
import { services, site } from '@/lib/site';
import styles from './home.module.css';
export default function HomePage() {
  return <>
    <section className={styles.hero}><div className={`container ${styles.heroInner}`}>
      <div><p className="eyebrow">Independent eye care · Demo studio</p><h1>{site.tagline}</h1>
        <p className="lead">Thoughtful eye care and everyday eyewear, with a more personal studio experience.</p>
        <Link className="button" href="/services">Explore our services</Link></div>
      <div className={styles.art} aria-hidden="true"><span/><span/><span/><div>FOCUS<br/>ON YOU.</div></div>
    </div></section>
    <section className="section container"><p className="eyebrow">What we do</p><h2>Care for every day</h2>
      <div className="grid">{services.slice(0,3).map(service=><ServiceCard key={service.slug} service={service}/>)}</div>
    </section>
    <section className="container section"><div className="panel"><h2>Find your studio</h2><p>Explore three fictional studio locations in Metro Manila.</p><Link className="link" href="/locations">View locations →</Link></div></section>
  </>;
}
