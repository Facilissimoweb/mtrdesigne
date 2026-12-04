'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/chi-sono', label: 'Chi sono' },
  { href: '/servizi', label: 'Servizi' },
  { href: '/progetti', label: 'Progetti' },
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
              {link.label}
            </Link>
          ))}
          <Link
            aria-current={pathname === '/contatti' ? 'page' : undefined}
            className="nav-link nav-cta"
            href="/contatti"
            onClick={() => setMenuOpen(false)}
          >
            Parliamone <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
