import React from 'react'
import { A } from '@/components/Md'
import { getFirm, getPrices } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Published lists, so the date is part of every heading and nothing is called today's rate. */
const RateTable: React.FC<{ label: string }> = async ({ label }) => (
  <table aria-label={label} className="prices">
    <thead>
      <tr>
        <th scope="col">Valută</th>
        <th scope="col">Cumpărare</th>
        <th scope="col">Vânzare</th>
      </tr>
    </thead>
    <tbody>
      {(await getPrices()).exchange.rows.map((r) => (
        <tr key={r.code}>
          <th scope="row">
            <strong>{r.code}</strong> <span>{r.name}</span>
          </th>
          <td>{r.buy}</td>
          <td>{r.sell}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

const GoldTable: React.FC<{ label: string }> = async ({ label }) => (
  <table aria-label={label} className="prices">
    <thead>
      <tr>
        <th scope="col">Carataj</th>
        <th scope="col">Preț / 1 gram</th>
      </tr>
    </thead>
    <tbody>
      {(await getPrices()).gold.rows.map((r) => (
        <tr key={r.carat}>
          <th scope="row">
            <strong>{r.carat}</strong>
          </th>
          <td>{r.price}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

/** Front page: the two halves of the house, exchange in red and pawn in black and gold. */
export const PricePanels: React.FC = async () => {
  const [{ exchange, gold }, { phone }] = await Promise.all([getPrices(), getFirm()])
  const call = (
    <a className="phone" href={tel(phone)}>
      {phone}
    </a>
  )
  return (
    <section className="band">
      <div className="wrap panels">
        <div className="panel">
          <h2>Curs valutar din {exchange.date}</h2>
          <RateTable label={`Curs valutar din ${exchange.date}, în lei`} />
          <p>În lei, pentru sume mai mari de 500&nbsp;de&nbsp;euro sau echivalentul, în limita disponibilității. Pentru cursul de azi, sună la {call}.</p>
          <p>
            <A className="btn" href="/curs-valutar">
              Toate valutele
            </A>
          </p>
        </div>
        <div className="panel panel-gold">
          <h2>Prețul aurului din {gold.date}</h2>
          <GoldTable label={`Prețul aurului din ${gold.date}`} />
          <p>Pentru prețul de azi, sună la {call}.</p>
          <p>
            <A className="btn" href="/amanet">
              Condiții de amanet
            </A>
          </p>
        </div>
      </div>
    </section>
  )
}

export const Rates: React.FC<SectionProps> = async (props) => {
  const title = `Curs din ${(await getPrices()).exchange.date}`
  return (
    <Section {...props} title={title}>
      <RateTable label={`${title}, în lei`} />
    </Section>
  )
}

export const Gold: React.FC<SectionProps> = async (props) => {
  const title = `Prețul aurului din ${(await getPrices()).gold.date}`
  return (
    <Section {...props} title={title}>
      <GoldTable label={title} />
    </Section>
  )
}
