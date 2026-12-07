import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import ChatWidget from '@/components/marketing/ChatWidget';
import { CookieConsentProvider } from '@/components/marketing/CookieConsent';
import ScrollReveal from '@/components/marketing/ScrollReveal';
import SiteFooter from '@/components/marketing/SiteFooter';
import SiteHeader from '@/components/marketing/SiteHeader';
import JsonLd from '@/components/seo/JsonLd';
import { siteDescription, siteName, siteTitle, siteUrl, socialImage } from '@/lib/seo';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: '/',
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
    images: [socialImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#teresa`,
      name: siteName,
      jobTitle: 'Web & Graphic Designer',
      url: `${siteUrl}/chi-sono`,
      image: `${siteUrl}${socialImage.url}`,
      telephone: '+393793603321',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Macerata',
        addressRegion: 'Marche',
        addressCountry: 'IT',
      },
      knowsAbout: ['Web design', 'Graphic design', 'UX/UI design', 'Identità visiva'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#studio`,
      name: `${siteName} — Web & Graphic Design`,
      description: siteDescription,
      url: siteUrl,
      image: `${siteUrl}${socialImage.url}`,
      telephone: '+393793603321',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Macerata',
        addressRegion: 'Marche',
        addressCountry: 'IT',
      },
      areaServed: { '@type': 'Country', name: 'Italia' },
      founder: { '@id': `${siteUrl}/#teresa` },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#sito`,
      url: siteUrl,
      name: siteName,
      inLanguage: 'it',
      publisher: { '@id': `${siteUrl}/#teresa` },
    },
  ],
};

// Attiva lo scroll reveal prima del primo paint per evitare il flash dei contenuti.
// Senza JS, con IntersectionObserver assente o con movimento ridotto la classe non
// viene aggiunta: i contenuti restano visibili e indicizzabili.
// Applica le preferenze di lettura prima del primo paint per evitare il flash
// dei testi a dimensione normale. Lo script in ChatWidget le riprende in mano
// dopo l'idratazione.
const readingPrefsScript = [
  '(function(){try{',
  "var s=window.localStorage.getItem('mtrdesign-reading-prefs');",
  'if(!s)return;',
  'var p=JSON.parse(s),d=document.documentElement;',
  "if(p&&(p.size==='large'||p.size==='x-large'||p.size==='xx-large'))d.setAttribute('data-reading-size',p.size);",
  "if(p&&p.bold===true)d.setAttribute('data-reading-bold','true');",
  '}catch(e){}})();',
].join('');

const revealScript = [
  '(function(){try{',
  "var d=document.documentElement;",
  "if(!('IntersectionObserver' in window))return;",
  "if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;",
  "d.classList.add('reveal-active');",
  'window.__revealFallbackTimer=setTimeout(function(){d.classList.remove(\'reveal-active\')},3000);',
  '}catch(e){}})();',
].join('');

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${display.variable} ${sans.variable}`} lang="it">
      <body>
        <script dangerouslySetInnerHTML={{ __html: readingPrefsScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        <JsonLd data={structuredData} />
        <CookieConsentProvider>
          <SiteHeader />
          <ScrollReveal />
          <main id="contenuto" className="site-main">{children}</main>
          <SiteFooter />
          <ChatWidget />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
