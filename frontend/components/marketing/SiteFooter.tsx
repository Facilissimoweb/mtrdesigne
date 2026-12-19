import Image from 'next/image';
import Link from 'next/link';
import { createWhatsAppLink, PHONE_LINK } from '@/lib/contact';
import { CookiePreferencesButton } from './CookieConsent';

const whatsappHref = createWhatsAppLink(
  'Ciao Teresa, arrivo dal sito e vorrei parlare di un possibile progetto.',
);

const exploreLinks = [
  { href: '/', label: 'Home' },
  { href: '/chi-sono', label: 'Chi sono' },
  { href: '/servizi', label: 'Servizi' },
  { href: '/sito-in-codice', label: 'Sito in codice' },
  { href: '/blog', label: 'Blog & News' },
  { href: '/faq', label: 'FAQ' },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Image
        alt=""
        aria-hidden="true"
        className="footer-mascot"
        height={657}
        src="/images/brand/chat-mascot.webp"
        width={640}
      />
      <div className="shell footer-wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-eyebrow">Hai un progetto in mente?</p>
            <h2 className="footer-title">
              Mettiamolo a fuoco, <em>insieme.</em>
            </h2>
            <p className="footer-copy">
              Web e graphic design da Macerata, con progetti seguiti online in tutta Italia.
            </p>
            <div className="footer-actions">
              <Link className="footer-cta" href="/contatti">
                Raccontami la tua idea <span aria-hidden="true">↗</span>
              </Link>
              <a
                className="footer-whatsapp"
                href={whatsappHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                Oppure scrivimi su WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <nav aria-label="Collegamenti del sito" className="footer-nav">
            <div className="footer-nav__group">
              <p className="footer-nav__title">Esplora</p>
              <ul className="footer-nav__list">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-nav__group">
              <p className="footer-nav__title">Contatti</p>
              <ul className="footer-nav__list">
                <li>
                  <a href={`tel:${PHONE_LINK}`}>379 360 3321</a>
                </li>
                <li>
                  <a href={whatsappHref} rel="noopener noreferrer" target="_blank">
                    WhatsApp <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <Link href="/contatti">Modulo di contatto</Link>
                </li>
                <li>
                  <span>Macerata, Marche</span>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <Image
            alt="Logo M. Teresa Rogani"
            className="footer-logo"
            height={56}
            src="/images/brand/logo-tipo.webp"
            width={56}
          />
          <p className="footer-credit">
            © {new Date().getFullYear()} M. Teresa Rogani · Web Designer &amp; AI Developer
          </p>
          <div className="footer-legal">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/cookie-policy">Cookie</Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
