import React from 'react'

import { getFooter, getPrices } from '@/components/site/content'
import { PackageStatus, Until } from '@/components/site/Dated'
import { formatDate, formatRange } from '@/components/site/dates'
import { A, Buttons, type Common, nb, type Piece, Pieces, Section } from '@/components/site/ui'

import { PlaceTables } from './Prices'

/** Offers that have not ended yet. When the last one ends, a sentence takes their place. */
export const OfferCards: React.FC<Common> = async (props) => {
  const { packages, stays, checked } = await getPrices()
  const last = [stays.to, ...packages.map((p) => p.to)].sort().at(-1)!
  return (
    <Section {...props}>
      <Until
        day={last}
        then={
          <p>
            {nb(
              `La data ultimei verificări, ${formatDate(checked)}, nu era anunțată nicio ofertă după ${formatDate(last)}.`,
            )}
          </p>
        }
      >
        <ul className="cards">
          {packages.map((p) => (
            <Until key={p.id} day={p.to}>
              <li className="card">
                <div className="card__text">
                  <h3>
                    <A href={`/oferte-evenimente#${p.id}`}>{nb(p.title)}</A>
                  </h3>
                  <p className="card__date">{nb(`${formatRange(p.from, p.to)}, ${p.nights}`)}</p>
                  <p>{nb(p.summary)}</p>
                  <p>
                    <strong>{nb(p.lowest)}</strong>
                  </p>
                  <PackageStatus from={p.from} to={p.to} payBy={p.payBy} />
                </div>
              </li>
            </Until>
          ))}
          <Until day={stays.to}>
            <li className="card">
              <div className="card__text">
                <h3>
                  <A href="/oferte-evenimente#sejur">{nb('Sejur de 2–5 nopți')}</A>
                </h3>
                <p className="card__date">{nb(`${formatRange(stays.from, stays.to)}, duminică–joi`)}</p>
                <p>Reducere la cazare de 10% sau 15%, după numărul de nopți. Nu se aplică în perioadele cu oferte speciale.</p>
                <p>
                  <strong>{nb('de la 390 lei / noapte pentru 2 persoane, la pensiune, pentru 4 sau 5 nopți')}</strong>
                </p>
              </div>
            </li>
          </Until>
        </ul>
      </Until>
    </Section>
  )
}

/** Holiday packages in full: prices, what is included, conditions and the official leaflet. */
export const Packages: React.FC = async () => {
  const { packages } = await getPrices()
  return packages.map((p, i) => (
    <Section
      key={p.id}
      id={p.id}
      tint={i % 2 === 1}
      heading={`${p.title}: ${p.nights}, ${formatRange(p.from, p.to)}`}
    >
      <PackageStatus from={p.from} to={p.to} payBy={p.payBy} />
      <PlaceTables places={p.places} columns={['Tarif pentru pachet']} />
      <div className="columns after-table">
        <div className="prose">
          <Pieces items={[{ h: 'Ce este inclus' }, p.includes]} />
        </div>
        <div className="prose">
          <Pieces items={[{ h: 'Condiții' }, [`plata integrală: până la ${formatDate(p.payBy)}`, ...p.conditions]]} />
        </div>
      </div>
      <Buttons links={[{ label: `Pliantul ofertei (PDF)`, href: p.pdf }]} line />
    </Section>
  ))
}

export const StayOffers: React.FC<Common & { body: Piece[]; included: Piece[]; terms: Piece[] }> = async ({ body, included, terms, ...rest }) => {
  const { stays } = await getPrices()
  const { reception } = (await getFooter()).contact
  return (
    <Section {...rest} heading={`Sejur de 2–5 nopți, ${formatRange(stays.from, stays.to)}`}>
      <Until
        day={stays.to}
        then={
          <p className="notice">
            <strong>{nb(`Oferta s-a încheiat la ${formatDate(stays.to)}.`)}</strong> Pentru ofertele de acum sunați la
            recepție: <a href={reception.href}>{nb(reception.number)}</a>.
          </p>
        }
      >
        {null}
      </Until>
      <div className="prose before-table">
        <Pieces items={body} />
      </div>
      <PlaceTables places={stays.places} columns={stays.columns} />
      <div className="columns after-table">
        <div className="prose">
          <Pieces items={included} />
        </div>
        <div className="prose">
          <Pieces items={terms} />
        </div>
      </div>
      <Buttons links={stays.pdfs} line />
    </Section>
  )
}
