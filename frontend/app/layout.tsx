import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import ChatWidget from '@/components/marketing/ChatWidget';
import { CookieConsentProvider } from '@/components/marketing/CookieConsent';
import ScrollReveal from '@/components/marketing/ScrollReveal';
import SiteFooter from '@/components/marketing/SiteFooter';
import SiteHeader from '@/components/marketing/SiteHeader';
import JsonLd from '@/components/seo/JsonLd';
import {
  alternateNames,
  contactPhone,
  country,
  fullName,
  jobTitle,
  knowsAbout,
  locality,
  personId,
  region,
  serviceCatalog,
  slogan,
  studioId,
  tarotItaliaId,
  tarotItaliaUrl,
  websiteId,
} from '@/lib/ai';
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
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: locality,
  addressRegion: region,
  addressCountry: country,
};

const logoImage = {
  '@type': 'ImageObject',
  url: `${siteUrl}${socialImage.url}`,
  width: socialImage.width,
  height: socialImage.height,
  caption: socialImage.alt,
};

/**
 * Grafo di entità del sito: persona, studio e progetto Tarot Italia. Ogni nodo
 * porta i fatti verificabili una volta sola e rimanda agli altri tramite @id,
 * così gli assistenti AI capiscono che è sempre la stessa persona.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: fullName,
      alternateName: alternateNames,
      jobTitle,
      description: siteDescription,
      url: `${siteUrl}/chi-sono`,
      image: logoImage,
      telephone: contactPhone,
      address: postalAddress,
      knowsAbout,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Accademia di Belle Arti di Macerata' },
      worksFor: [{ '@id': studioId }, { '@id': tarotItaliaId }],
    },
    {
      '@type': 'ProfessionalService',
      '@id': studioId,
      name: `MTR Design — ${fullName}`,
      slogan,
      description: siteDescription,
      url: siteUrl,
      image: logoImage,
      telephone: contactPhone,
      address: postalAddress,
      founder: { '@id': personId },
      areaServed: { '@type': 'Country', name: 'Italia' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servizi di web e graphic design',
        itemListElement: serviceCatalog.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.description,
            url: `${siteUrl}/servizi`,
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: siteName,
      alternateName: 'MTR Design',
      inLanguage: 'it',
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfessionalService',
      '@id': tarotItaliaId,
      name: 'Tarot Italia',
      url: tarotItaliaUrl,
      description:
        'Consulenze simboliche, evolutive e previsionali con i tarocchi come operatore olistico, a cura di Maria Teresa Rogani.',
      founder: { '@id': personId },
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
        {/* Rende scopribile /llms.txt anche a chi legge solo l'HTML della pagina. */}
        <link href="/llms.txt" rel="alternate" title="llms.txt" type="text/plain" />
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
