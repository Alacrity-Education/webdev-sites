import React from 'react'
import { A, Md } from '@/components/Md'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import type { Point } from '@/types'
import { tel } from '@/utilities/phone'
import { Missing, Section, type SectionProps, Source } from './Section'

export const directions = (p: Point) =>
  `https://www.google.com/maps/dir/?api=1&destination=${p.lat && p.lng ? `${p.lat},${p.lng}` : encodeURIComponent(p.address.join(', '))}`

/** Every collection point: address, hours for each service, phone, directions, map. */
export const PointsBlock: React.FC<SectionProps & { missing?: string }> = async ({ missing, ...section }) => {
  const { points, contact, official, checked } = await getLab()
  const several = points.length > 1
  const gap = missing && (
    <Missing>
      <Md>{missing}</Md>
    </Missing>
  )
  return (
    <Section {...section}>
      <ul className="points">
        {points.map((p) => (
          <li className="point" id={p.id} key={p.id}>
            <div className="stack">
              <h3>{p.name}</h3>
              <address>
                {p.address.map((l) => (
                  <span className="line" key={l}>
                    {l}
                  </span>
                ))}
              </address>
              <p className="actions">
                <a className="btn" href={tel(p.phone ?? contact.phone)}>
                  {p.phone || p.services.length > 1 ? 'Sunați' : 'Sunați la clinică:'} {(p.phone ?? contact.phone).replaceAll(' ', '\u00a0')}
                </a>
                <A className="btn btn-line" href={directions(p)}>
                  Traseu
                </A>
              </p>
            </div>
            <div className="services">
              {p.services.map((s) => (
                <div key={s.label}>
                  <h4>{s.label}</h4>
                  {s.hours ? <WeekHours hours={s.hours} unknown={s.unknown} /> : <p className={s.time && 'time'}>{s.time ?? 'Program nepublicat, sunați înainte.'}</p>}
                </div>
              ))}
              {p.note && (
                <p>
                  <Md>{p.note}</Md>
                </p>
              )}
              {!p.services.length && <Missing>programul acestui punct.</Missing>}
              {!several && gap}
            </div>
          </li>
        ))}
      </ul>
      {several && gap && <div className="after">{gap}</div>}
      <Source>
        Adresa și programul sunt cele de pe <A href={official.contact}>prima pagină a site-ului oficial</A>, citită la {checked}.
      </Source>
    </Section>
  )
}
