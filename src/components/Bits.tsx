import React from 'react'
import { Week } from '@/components/Hours'
import { stations, type Phone, type Station } from '@/site/company'

export const Tel = ({ to, className }: { to: Phone; className?: string }) => (
  <a className={className} href={to.href}>
    <span className="nb">{to.show}</span> <span className="who">{to.who}</span>
  </a>
)

export const Phones = ({ station }: { station: Station }) => (
  <ul className="phones">
    {station.phones.map((p) => (
      <li key={p.show}>
        <Tel to={p} />
      </li>
    ))}
  </ul>
)

/** The street, with the house number painted large, as on the wall of a hall. */
export const Sign = ({ station, as: As = 'h2' }: { station: Station; as?: 'h2' | 'h3' }) => (
  <As className="sign">
    <span className="street">{station.street}</span> <span className="number">{station.number}</span>
  </As>
)

/** Something the firm still has to supply. */
export const Missing = ({ children }: { children: React.ReactNode }) => (
  <p className="missing">
    <strong>De completat de firmă:</strong> {children}
  </p>
)

export const HolidayNote = () => <p className="small">În preajma sărbătorilor, sunați înainte să veniți.</p>

/** An inner page: the text, and beside it the telephones and hours of both stations. */
export const Page = ({ title, lead, children }: { title: string; lead?: React.ReactNode; children: React.ReactNode }) => (
  <div className="wrap page">
    <div className="text">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
    <aside aria-labelledby="programare">
      <h2 id="programare">Programare la telefon</h2>
      {stations.map((s) => (
        <section key={s.id}>
          <Sign as="h3" station={s} />
          <Phones station={s} />
          <Week hours={s.hours} name={`${s.street} ${s.number}`} />
        </section>
      ))}
      <HolidayNote />
    </aside>
  </div>
)
