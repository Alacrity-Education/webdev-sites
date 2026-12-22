import React from 'react'
import { A, Md } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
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
              <h2>{p.name}</h2>
              <address>
                {p.address.map((l) => (
                  <span className="line" key={l}>
                    {l}
                  </span>
                ))}
              </address>
              <p className="actions">
                <a className="btn" href={tel(p.phone ?? contact.phone)}>
                  Sunați {p.phone ?? contact.phone}
                </a>
                <A className="btn btn-line" href={directions(p)}>
                  Traseu
                </A>
              </p>
              {!!contact.mobile?.length && (
                <p>
                  Mobil:{' '}
                  {contact.mobile.map((m, i) => (
                    <React.Fragment key={m}>
                      {i > 0 && ', '}
                      <a className="nowrap" href={tel(m)}>
                        {m}
                      </a>
                    </React.Fragment>
                  ))}
                </p>
              )}
              {p.lat && p.lng && <MapFrame lat={p.lat} lng={p.lng} title={p.name} />}
            </div>
            <div className="services">
              {p.services.map((s) => (
                <div key={s.label}>
                  <h3>{s.label}</h3>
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
        Adresa și programul sunt cele de pe <A href={official.contact}>pagina oficială de contact</A>, citită la {checked}.
      </Source>
    </Section>
  )
}
