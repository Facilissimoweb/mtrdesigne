import Link from 'next/link';

import { services } from './ServiceList';

export default function PricingTable() {
  return (
    <div className="pricing-table" data-reveal>
      <div className="pricing-table__intro">
        <span className="eyebrow">Prezzi chiari</span>
        <h3>Preventivo su quello che serve.</h3>
        <p>
          Ogni progetto nasce su misura: qui trovi il <strong>prezzo di partenza</strong> di ogni
          servizio. Il totale e cosa è incluso arrivano nel preventivo scritto, prima di decidere.
        </p>
      </div>

      <div className="pricing-table__list">
        {services.map((item) => (
          <article className="pricing-row" key={item.number}>
            <div className="pricing-row__main">
              <h4>{item.title}</h4>
              <p>{item.summary}</p>
            </div>
            <span className="pricing-row__price">{item.price}</span>
          </article>
        ))}
      </div>

      <div className="pricing-table__footer">
        <p>
          Le rate sono un esempio: numero e scadenze li fissiamo nel preventivo. Hai un budget
          preciso? Partiamo da lì e costruiamo insieme.
        </p>
        <Link className="button-link" href="/contatti">
          Richiedi un preventivo <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}