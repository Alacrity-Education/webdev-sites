import React from 'react'
import { company, itpHours, priceColumns, prices, readOn, serviceHours, type Phone } from '@/site/company'

export const Tel = ({ to, className, children }: { to: Phone; className?: string; children?: React.ReactNode }) => (
  <a className={className} href={to.href}>
    {children}
    <span className="nb">{to.show}</span>
  </a>
)

/** A fact the company has not published. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

const Times = ({ title, rows }: { title: string; rows: readonly (readonly [string, string])[] }) => (
  <div>
    <h3>{title}</h3>
    <dl className="times">
      {rows.map(([day, time]) => (
        <div key={day}>
          <dt>{day}</dt>
          <dd className="nb">{time}</dd>
        </div>
      ))}
    </dl>
  </div>
)
export const ServiceHours = () => <Times rows={serviceHours} title="Service" />
export const ItpHours = () => <Times rows={itpHours} title="Stația ITP" />
export const HoursNote = () => (
  <p className="source">Program preluat de pe site-ul firmei, unde apare fără dată. Sunați înainte să veniți.</p>
)

export const Address = () => (
  <address>
    {company.street}
    <br />
    {company.town}
  </address>
)

export const MapLink = ({ className = 'more' }: { className?: string }) => (
  <a className={className} href={company.map}>
    Căutați intersecția în Google Maps
  </a>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    {children}
  </div>
)

/** All tariffs, or only the inspection itself. On a phone the full table stacks its rows. */
export const Prices = ({ short }: { short?: boolean }) => {
  const columns = short ? priceColumns.slice(0, 1) : priceColumns
  return (
    <table className={short ? 'prices' : 'prices full'}>
      <caption>Tarife în lei, cu TVA inclus</caption>
      <thead>
        <tr>
          <th scope="col">Tip autovehicul</th>
          {columns.map((c) => (
            <th className="num" key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {prices.map((p) => (
          <tr key={p.type}>
            <th scope="row">{p.type}</th>
            {columns.map((c, i) => (
              <td className="num" data-label={c} key={c}>
                {p.lei[i]}
                <span className="unit"> lei</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
export const PricesNote = () => (
  <p className="source">
    Tarife preluate de pe site-ul firmei la {readOn}; pagina nu are dată. Confirmați tariful la telefon.
  </p>
)
