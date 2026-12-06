'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home', description: 'Il digitale, più umano.' },
  { href: '/chi-sono', label: 'Chi sono', description: 'Progetto il digitale con sguardo umano.' },
  { href: '/servizi', label: 'Servizi', description: 'Le idee migliori meritano la forma giusta.' },
  { href: '/progetti', label: 'Progetti', description: 'Progetti pensati per farsi ricordare.' },
  { href: '/blog', label: 'Blog / News', description: 'Appunti su design, web e progetti.' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link className="brand site-header__brand" href="/" onClick={() => setMenuOpen(false)}>
          <Image
            alt=""
            className="site-header__logo"
            height={44}
            priority
            src="/mtrdesign-symbol.png"
            width={44}
          />
          <span className="site-header__brand-text">
            M. Teresa Rogani
            <small>Web & Graphic Designer</small>
          </span>
        </Link>
        <button
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav
          aria-label="Navigazione principale"
          className={`nav-menu${menuOpen ? ' nav-menu--open' : ''}`}
          id="site-navigation"
        >
          {links.map((link) => (
            <Link
              aria-current={pathname === link.href ? 'page' : undefined}
              className="nav-link"
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true" className="nav-link__marker" />
              <span className="nav-link__copy">
                <span className="nav-link__label">{link.label}</span>
                <small className="nav-link__description">{link.description}</small>
              </span>
            </Link>
          ))}
          <Link
            aria-current={pathname === '/contatti' ? 'page' : undefined}
            className="nav-link nav-cta"
            href="/contatti"
            onClick={() => setMenuOpen(false)}
          >
            <span aria-hidden="true" className="nav-link__marker" />
            <span className="nav-link__copy">
              <span className="nav-link__label">Parliamone / Contatti</span>
              <small className="nav-link__description">Un primo confronto sul tuo progetto.</small>
            </span>
            <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
