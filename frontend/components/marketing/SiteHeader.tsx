'use client';

import Image from 'next/image';
import Link from 'next/link';
import ReadingPreferencesButton from './ReadingPreferencesButton';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createWhatsAppLink, PHONE_LINK } from '@/lib/contact';

const links = [
  { href: '/', label: 'Home' },
  { href: '/chi-sono', label: 'Chi sono' },
  { href: '/servizi', label: 'Servizi' },
  { href: '/blog', label: 'Blog / News' },
];

const whatsappHref = createWhatsAppLink(
  'Ciao Teresa, arrivo dal sito e vorrei parlare di un possibile progetto.',
);

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    // Il pannello copre lo schermo sotto la barra: blocchiamo lo scroll della
    // pagina e lo chiudiamo se il viewport torna alla larghezza desktop.
    const desktop = window.matchMedia('(min-width: 820px)');
    const onDesktop = () => {
      if (desktop.matches) {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('menu-open');
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${menuOpen ? ' site-header--menu-open' : ''}${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="shell nav-wrap">
        <Link className="brand site-header__brand" href="/" onClick={closeMenu}>
          <Image
            alt="Logo M. Teresa Rogani"
            className="site-header__logo"
            height={48}
            priority
            src="/images/brand/logo-tipo.webp"
            width={48}
          />
          <span className="site-header__brand-text">
            M. Teresa Rogani
            <small>Web Designer & AI Developer</small>
          </span>
        </Link>
        <button
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
          className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {menuOpen ? (
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          ) : (
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="6" r="1.9" />
              <circle cx="12" cy="12" r="1.9" />
              <circle cx="12" cy="18" r="1.9" />
            </svg>
          )}
        </button>
        <nav
          aria-label="Navigazione principale"
          className={`nav-menu${menuOpen ? ' nav-menu--open' : ''}`}
          id="site-navigation"
        >
          <ul className="nav-menu__list">
            {links.map((link, index) => (
              <li key={link.href}>
                <Link
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
                >
                  <span aria-hidden="true" className="nav-link__index">
                    {`0${index + 1}`}
                  </span>
                  <span className="nav-link__label">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            aria-current={pathname === '/contatti' ? 'page' : undefined}
            className="nav-cta"
            href="/contatti"
            onClick={closeMenu}
          >
            Parliamone <span aria-hidden="true">↗</span>
          </Link>
          <div className="nav-menu__contact">
            <p>Preferisci scrivere subito?</p>
            <a href={`tel:${PHONE_LINK}`}>379 360 3321</a>
            <a href={whatsappHref} rel="noopener noreferrer" target="_blank">
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <ReadingPreferencesButton onOpen={closeMenu} />
            </div>
        </nav>
        <ReadingPreferencesButton className="nav-reading-button" onOpen={closeMenu} />
        </div>
    </header>
  );
}
