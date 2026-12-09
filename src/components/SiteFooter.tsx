import Link from 'next/link';
import { site } from '@/lib/site';
import styles from './SiteShell.module.css';
export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={`container ${styles.footerInner}`}>
      <div><strong>{site.name}</strong><p>Fictional demonstration site · Not a real clinic.</p></div>
      <Link href="/contact">Contact the studio</Link>
    </div>
  </footer>;
}
