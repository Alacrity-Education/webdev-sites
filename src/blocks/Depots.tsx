import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** The two depots, the hours and the map (content/globals/contact.json). */
export async function Depots({ map, ...section }: SectionProps & { map?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="depots">
        {c.depots.map((d, i) => (
          <div className="depot" key={d.address}>
            <h3>
              <span aria-hidden="true" className="pin">
                {i + 1}
              </span>
              {d.name}
            </h3>
            <p>
              <strong>{joined(d.address.split(', ')[0]!)}</strong>
              <br />
              {joined(d.address.split(', ')[1]!)}
              <br />
              {d.hint}
            </p>
            <p>
              <A href={`https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lon}`}>Deschideți pe hartă</A>
            </p>
          </div>
        ))}
        <div className="depot">
          <h3>Program</h3>
          <dl className="hours">
            {c.hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="muted">
            <Md>{c.hoursNote}</Md>
          </p>
        </div>
      </div>
      {map && (
        <figure className="map">
          <div className="map-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Schiță de hartă: ambele depozite se află pe Bulevardul Nicolae Iorga (Calea Craiovei), în aceeași zonă, lângă stația OMV." height={722} loading="lazy" src="/harta.svg" width={864} />
            {c.depots.map((d, i) => (
              <span aria-hidden="true" className="pin" key={d.address} style={{ left: `${d.x}%`, top: `${d.y}%` }}>
                {i + 1}
              </span>
            ))}
            {c.labels.map((l) => (
              <span aria-hidden="true" className="map-label" key={l.text} style={{ left: `${l.x}%`, top: `${l.y}%`, rotate: l.turn ? `${l.turn}deg` : undefined }}>
                {l.text}
              </span>
            ))}
          </div>
          <figcaption>
            <Md>{c.mapNote}</Md>
          </figcaption>
        </figure>
      )}
    </Section>
  )
}
