import type { Metadata } from 'next';
import ChatWidget from '@/components/marketing/ChatWidget';
import { CookieConsentProvider } from '@/components/marketing/CookieConsent';
import ScrollReveal from '@/components/marketing/ScrollReveal';
import SiteFooter from '@/components/marketing/SiteFooter';
import SiteHeader from '@/components/marketing/SiteHeader';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'M. Teresa Rogani — Web & Graphic Designer',
    template: '%s | M. Teresa Rogani',
  },
  description:
    'Progetto esperienze digitali, siti web e identità visive per brand che vogliono comunicare con chiarezza.',
};

// Attiva lo scroll reveal prima del primo paint per evitare il flash dei contenuti.
// Senza JS, con IntersectionObserver assente o con movimento ridotto la classe non
// viene aggiunta: i contenuti restano visibili e indicizzabili.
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
    <html lang="it">
      <body>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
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
