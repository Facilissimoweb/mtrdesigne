import Link from 'next/link';
import { CookiePreferencesButton } from './CookieConsent';
import ReadingPreferencesButton from './ReadingPreferencesButton';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-wrap">
        <Link className="brand" href="/">
          M. Teresa Rogani
          <small>Idee chiare, esperienze migliori.</small>
        </Link>
        <div className="footer-meta">
          <span>Macerata · Lavoro online in tutta Italia</span>
          <Link href="/contatti">Contatti <span aria-hidden="true">↗</span></Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/blog">Blog & News</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/cookie-policy">Cookie</Link>
          <CookiePreferencesButton />
          <ReadingPreferencesButton className="cookie-preferences-button" />
          <span>© {new Date().getFullYear()} M. Teresa Rogani</span>
        </div>
      </div>
    </footer>
  );
}
