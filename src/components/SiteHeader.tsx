import Link from 'next/link';
import { site } from '@/lib/site';
import styles from './SiteShell.module.css';
export function SiteHeader() {
  return <header className={styles.header}>
    <div className={`container ${styles.headerInner}`}>
      <Link href="/" className={styles.brand}><span aria-hidden="true" className={styles.mark}>✳</span>{site.name}</Link>
      <nav aria-label="Main navigation" className={styles.nav}>
        {site.navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
    </div>
  </header>;
}
