import React from 'react'
import { joined } from '@/components/Md'

/** Phones and e-mail on the brand colour: on the home page and at the end of every product page. */
export const Contact: React.FC<{ title?: string }> = ({ title = 'Cereți oferta' }) => (
  <section className="call">
    <div className="wrap call-row">
      <div>
        <h2>{joined(title)}</h2>
        <p>Depozit funerar în Craiova. Sunați înainte să veniți.</p>
      </div>
      <p className="call-phones">
        <a href="tel:+40724571173">0724 571 173</a>
        <a href="tel:+40766492103">0766 492 103</a>
      </p>
      <p className="call-links">
        <a href="mailto:contact@tunef.ro">contact@tunef.ro</a>
        <a href="/contact#cerere">Cererea mea</a>
      </p>
    </div>
  </section>
)
