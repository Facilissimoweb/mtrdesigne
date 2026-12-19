import Image from 'next/image';
import Link from 'next/link';
import FaqAccordion from '@/components/marketing/FaqAccordion';
import ProjectShowcase from '@/components/marketing/ProjectShowcase';
import PhotoSlot from '@/components/marketing/PhotoSlot';
import Pillars from '@/components/marketing/Pillars';
import { homeGallery } from '@/lib/home-gallery';
import { pageMetadata } from '@/lib/seo';
import { sitePhotos } from '@/lib/site-photos';

export const metadata = pageMetadata({
  title: 'Web design, siti e identità visiva',
  description:
    'Siti web, web app e identità visive progettati con ascolto e cura: il digitale più umano di M. Teresa Rogani, Web Designer & AI Developer a Macerata.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div aria-hidden="true" className="hero-stage">
          <span className="hero-shape hero-shape--orb" />
          <span className="hero-shape hero-shape--ring" />
          <span className="hero-shape hero-shape--plus hero-shape--plus-a" />
          <span className="hero-shape hero-shape--plus hero-shape--plus-b" />
        </div>
        <div className="shell hero__grid">
          <div className="hero__content" data-reveal>
            <div className="hero-brand">
              <div className="hero-brand__copy">
                <Image
                  alt="Logo M. Teresa Rogani"
                  className="hero-brand__logo"
                  height={72}
                  priority
                  src="/images/brand/logo-tipo.webp"
                  width={72}
                />
                <span className="hero-brand__name">M. Teresa Rogani</span>
                <span className="hero-brand__role">Web Designer & AI Developer</span>
                <span aria-hidden="true" className="hero-brand__divider" />
                <span className="hero-brand__motto">Umanesimo Digitale</span>
              </div>
            </div>
            <span className="eyebrow">Macerata · Online ovunque</span>
            <h1 className="display-title">
              Il digitale, <em>più umano.</em>
            </h1>
            <p className="hero__copy">
              Sono M.Teresa, Web Designer & AI Developer. Aiuto professionisti e piccole realtà a trasformare idee
              in <strong>esperienze digitali chiare, belle da vivere e semplici da usare</strong>.
            </p>
            <div className="hero__actions">
              <Link className="button-link" href="/contatti">
                Raccontami il tuo progetto <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="hero-art-wrap" data-reveal>
            <span aria-hidden="true" className="hero-art__frame" />
            <span aria-hidden="true" className="hero-art__sphere" />
            <span aria-hidden="true" className="hero-art__ring" />
            <div className="hero-art">
              <Image
                alt="Designer sorridente con grembiule viola mostra un sito web sul tablet nel suo laboratorio di sartoria"
                className="hero-art__image"
                fill
                sizes="(min-width: 900px) 42vw, (min-width: 700px) 38vw, 100vw"
                src="/images/hero-designer.webp"
              />
            </div>
            <div aria-hidden="true" className="hero-art__signature">
              <div className="hero-art__signature-copy">
                <span className="hero-art__signature-name">M. Teresa Rogani</span>
                <span className="hero-art__signature-motto">Umanesimo Digitale</span>
              </div>
            </div>
            <div aria-hidden="true" className="hero-chips">
              <span className="hero-chip hero-chip--strategy">
                <span className="hero-chip__dot" />
                Strategia
              </span>
              <span className="hero-chip hero-chip--design">
                <span className="hero-chip__dot" />
                Design
              </span>
              <span className="hero-chip hero-chip--code">
                <span className="hero-chip__dot" />
                Codice
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--border section--muted">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">Il mio modo di lavorare</span>
              <h2 className="section-title">Un buon progetto parte <em>dalle domande giuste.</em></h2>
            </div>
            <p className="section-heading__aside">
              <strong>Strategia, design e tecnologia lavorano insieme.</strong> Il risultato deve avere senso per la tua attività e per le persone che vuoi raggiungere.
            </p>
          </div>
          <Pillars />
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">Un progetto, tre tappe</span>
              <h2 className="section-title">Idee che prendono <em>forma.</em></h2>
            </div>
          </div>
          <ProjectShowcase />
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">Per chi lavoro</span>
              <h2 className="section-title">Ogni mestiere, <em>la sua vetrina.</em></h2>
            </div>
            <p className="section-heading__aside">
              <strong>Gelaterie, pizzerie, negozi, laboratori:</strong> ogni attività ha bisogno di un sito che la faccia trovare e la racconti bene.
            </p>
          </div>
          <div className="home-gallery">
            {homeGallery.map((photo) => (
              <figure className={`home-gallery__item home-gallery__item--${photo.shape}${photo.clean ? ' home-gallery__item--clean' : ''}`} data-reveal key={photo.src}>
                {photo.label ? <span className="home-gallery__label">{photo.label}</span> : null}
                <Image
                  alt={photo.alt}
                  className="home-gallery__image"
                  fill
                  sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw"
                  src={photo.src}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
          <div className="with-photo with-photo--right">
            <PhotoSlot alt={sitePhotos.homeFaq.alt} shape="oval" src={sitePhotos.homeFaq.src} />
            <div>
              <div className="section-heading" data-reveal>
                <div>
                  <span className="eyebrow">FAQ</span>
                  <h2 className="section-title">Qualche risposta, <em>prima di iniziare.</em></h2>
                </div>
                <Link className="text-link" href="/faq">
                  Tutte le FAQ <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div aria-label="Domande frequenti" className="faq-list faq-list--home">
                <FaqAccordion grouped={true} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="cta-panel" data-reveal>
          <div className="cta-panel__content">
            <span className="eyebrow">Hai un’idea in mente?</span>
            <h2>Facciamole spazio, insieme.</h2>
            <p>
              Partiamo da una chiacchierata senza impegno: <strong>mettiamo a fuoco le tue esigenze</strong> e capiamo quale strada può funzionare.
            </p>
            <Link className="button-link button-link--light" href="/contatti">
              Richiedi una consulenza <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
