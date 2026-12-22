import React from 'react'
import { A, Section, tel } from '@/components/ui'
import { getCompany, getProducts } from '@/data/site'
import type { L, Lang } from '@/types'
import { OfferForm } from './OfferForm'

export const Contact: React.FC<{ lang: Lang; others: L<string[]> }> = async ({ lang, others }) => {
  const ro = lang === 'ro'
  const c = await getCompany()
  const products = (await getProducts()).map((p) => ({
    id: p.id,
    name: p.name[lang],
    grains: p.grains.flatMap((g) => g.values[lang].split('; ')),
  }))
  return (
    <>
      <Section>
        <div className="contact-grid">
          <div>
            <h2>{ro ? 'Telefon și e-mail' : 'Phone and e-mail'}</h2>
            <dl className="spec">
              <dt>{ro ? 'Telefon și WhatsApp' : 'Phone and WhatsApp'}</dt>
              <dd>
                <a className="big" href={tel(c.phone)}>
                  {c.phone}
                </a>
              </dd>
              <dt>{ro ? 'Secretariat și vânzări' : 'Office and sales'}</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
              <dt>Marketing</dt>
              <dd>
                <a href={`mailto:${c.emailMarketing}`}>{c.emailMarketing}</a>
              </dd>
              <dt>{ro ? 'Conducere' : 'Management'}</dt>
              <dd>
                <a href={tel(c.phone2)}>{c.phone2}</a>
              </dd>
            </dl>
          </div>
          <div>
            <h2>{ro ? 'Adresă' : 'Address'}</h2>
            <address>
              {c.name}
              {c.address[lang].map((l) => (
                <React.Fragment key={l}>
                  <br />
                  {l}
                </React.Fragment>
              ))}
            </address>
            <p>GPS: {c.gps}</p>
            <p>
              <A className="button button-line" href={c.mapUrl} lang={lang}>
                {ro ? 'Deschide harta' : 'Open the map'}
              </A>
            </p>
            <p className="gap">
              <strong>{ro ? 'De completat: ' : 'To be completed: '}</strong>
              {ro ? 'programul de lucru. Pagina oficială de contact nu îl publică.' : 'opening hours. The official contact page does not publish them.'}
            </p>
          </div>
        </div>
      </Section>
      <Section id="oferta" tint title={ro ? 'Cere ofertă' : 'Ask for an offer'}>
        <p className="prose">
          {ro
            ? 'Completați ce știți. Butonul deschide programul dumneavoastră de e-mail, cu mesajul gata scris; nimic nu se trimite de pe această pagină.'
            : 'Fill in what you know. The button opens your own e-mail program with the message ready; nothing is sent from this page.'}
        </p>
        <OfferForm email={c.email} lang={lang} others={others[lang]} products={products} />
      </Section>
    </>
  )
}
