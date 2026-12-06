import type { Metadata } from 'next';
import ChatWidget from '@/components/marketing/ChatWidget';
import { CookieConsentProvider } from '@/components/marketing/CookieConsent';
import PageReveal from '@/components/marketing/PageReveal';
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body>
        <CookieConsentProvider>
          <SiteHeader />
          <PageReveal />
          <main id="contenuto" className="site-main">{children}</main>
          <SiteFooter />
          <ChatWidget />
        </CookieConsentProvider>
      </body>
    </html>
  );
}