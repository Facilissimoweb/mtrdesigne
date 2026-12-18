import Image from 'next/image';
import Link from 'next/link';
import FaqAccordion from '@/components/marketing/FaqAccordion';
import ProjectShowcase from '@/components/marketing/ProjectShowcase';
import Pillars from '@/components/marketing/Pillars';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Web design, siti e identità visiva',
  description:
    'Siti web, web app e identità visive progettati con ascolto e cura: il digitale più umano di M. Teresa Rogani, web e graphic designer a Macerata.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div aria-hidden="true" className="hero-stage">
          <span className="hero-shape hero-shape--orb" />
          <span className="hero-shape hero-shape--ring" />
          <span className="hero-shape hero-shape--square" />
          <span className="hero-shape hero-shape--square hero-shape--square-alt" />
          <span className="hero-shape hero-shape--pill" />
          <span className="hero-shape hero-shape--plus hero-shape--plus-a" />
          <span className="hero-shape hero-shape--plus hero-shape--plus-b" />
          <span className="hero-shape hero-shape--plus hero-shape--plus-c" />
          <span className="hero-shape hero-shape--dot hero-shape--dot-a" />
          <span className="hero-shape hero-shape--dot hero-shape--dot-b" />
        </div>
        <div className="shell hero__grid">
          <div className="hero__content" data-reveal>
            <div className="hero-brand">
              <Image
                alt=""
                className="hero-brand__logo"
                height={88}
                priority
                src="/mtrdesign-symbol.png"
                width={88}
              />
              <div className="hero-brand__copy">
                <span className="hero-brand__name">M. Teresa Rogani</span>
                <span className="hero-brand__role">Web Graphic Design</span>
                <span aria-hidden="true" className="hero-brand__divider" />
                <span className="hero-brand__motto">Umanesimo Digitale</span>
              </div>
            </div>
            <span className="eyebrow">Macerata · Online ovunque</span>
            <h1 className="display-title">
              Il digitale, <em>più umano.</em>
            </h1>
            <p className="hero__copy">
              Sono M.Teresa, web e graphic designer. Aiuto professionisti e piccole realtà a trasformare idee
              in <strong>esperienze digitali chiare, belle da vivere e semplici da usare</strong>.
            </p>
            <div className="hero__actions">
              <Link className="button-link" href="/contatti">
                Raccontami il tuo progetto <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/progetti">
                Guarda i progetti <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="hero-art-wrap" data-reveal>
            <span aria-hidden="true" className="hero-art__frame" />
            <span aria-hidden="true" className="hero-art__sphere" />
            <span aria-hidden="true" className="hero-art__ring" />
            <div className="hero-art">
              <Image
                alt="Scrivania di lavoro con laptop, appunti e bozzetti di progettazione"
                className="hero-art__image"
                fill
                sizes="(min-width: 900px) 42vw, (min-width: 700px) 38vw, 100vw"
                src="/images/mtr-hero.jpg"
              />
              <div aria-hidden="true" className="hero-art__signature">
                <Image
                  alt=""
                  className="hero-art__signature-logo"
                  height={30}
                  src="/mtrdesign-symbol.png"
                  width={30}
                />
                <div className="hero-art__signature-copy">
                  <span className="hero-art__signature-name">M. Teresa Rogani</span>
                  <span className="hero-art__signature-motto">Umanesimo Digitale</span>
                </div>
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
            <Link className="text-link" href="/progetti">
              Tutti i progetti <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ProjectShowcase />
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

      <section className="section section--border section--muted">
        <div className="shell blog-preview" data-reveal>
          <div>
            <span className="eyebrow">Blog & News</span>
            <h2 className="section-title">Intelligenza artificiale e <em>design umano.</em></h2>
            <p className="blog-preview__copy">
              Nel primo articolo esploro come l’AI può affiancare il lavoro di design senza sostituire ascolto,
              sensibilità e scelte consapevoli.
            </p>
          </div>
          <Link className="text-link" href="/blog/intelligenza-artificiale-design">
            Leggi il primo articolo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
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
      </section>
    </>
  );
}
