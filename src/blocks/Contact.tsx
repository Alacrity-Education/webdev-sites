import React from 'react'
import { A, joined } from '@/components/Md'
import { getCompany } from '@/data/site'
import { askHref, tel } from '@/utilities/siteMetadata'
import { Section } from './Section'

/** Everything a visitor needs to reach the company. */
export async function Contact() {
  const c = await getCompany()
  return (
    <Section>
      <div className="contact">
        <div>
          <h2>Showroom</h2>
          <address>{joined(c.address)}</address>
          <p>Vă invităm să ne vizitați, din orice colț al țării veniți. Sunați înainte de vizită.</p>
          <p>
            <A href={c.map}>Harta Funeris</A>
          </p>
        </div>
        <div>
          <h2>Telefon și e-mail</h2>
          <p>
            <a className="big" href={tel(c.phone)}>
              {c.phone}
            </a>
          </p>
          <p>
            <a className="big" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
          <p>Relații clienți: {c.contact}</p>
        </div>
        <div>
          <h2>Cerere de ofertă</h2>
          <p>Scrieți-ne modelul sau piatra dorită, localitatea și cimitirul, dacă monumentul este simplu sau dublu și ce accesorii doriți.</p>
          <p className="actions">
            <a className="btn" href={askHref(c.email)}>
              Scrieți un e-mail
            </a>
          </p>
          <p>
            Preferați un formular? Folosiți <A href={c.form}>formularul de contact Funeris</A>.
          </p>
        </div>
      </div>
    </Section>
  )
}
