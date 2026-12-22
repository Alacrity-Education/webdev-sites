import React from 'react'
import { A, Md } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import type { Point } from '@/types'
import { tel } from '@/utilities/siteMetadata'
import { Missing, Section, type SectionProps, Source } from './Section'

export const directions = (p: Point) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`

/** Every collection point: address, hours for each service, phone, directions, map. */
export const PointsBlock: React.FC<SectionProps & { missing?: string }> = async ({ missing, ...section }) => {
  const { points, official, checked } = await getLab()
  return (
    <Section {...section}>
      <ul className="points">
        {points.map((p) => (
          <li className="point" id={p.id} key={p.id}>
            <div className="stack">
              <h2>{p.name}</h2>
              <address>
                {p.address.map((l) => (
                  <span className="line" key={l}>
                    {l}
                  </span>
                ))}
              </address>
              <p className="actions">
                <a className="btn" href={tel(p.phone)}>
                  Sunați {p.phone}
                </a>
                <A className="btn btn-line" href={directions(p)}>
                  Traseu
                </A>
              </p>
              <MapFrame lat={p.lat} lng={p.lng} title={p.name} />
            </div>
            <div className="services">
              {p.services.map((s) => (
                <div key={s.label}>
                  <h3>{s.label}</h3>
                  {s.hours ? <WeekHours hours={s.hours} unknown={s.unknown} /> : <p className="time">{s.time}</p>}
                </div>
              ))}
              {p.note && (
                <p>
                  <Md>{p.note}</Md>
                </p>
              )}
              {missing && (
                <Missing>
                  <Md>{missing}</Md>
                </Missing>
              )}
            </div>
          </li>
        ))}
      </ul>
      <Source>
        Adresa și programul sunt cele de pe <A href={official.contact}>pagina oficială de contact</A>, citită la {checked}.
      </Source>
    </Section>
  )
}
