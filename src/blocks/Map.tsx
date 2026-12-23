import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

const LABELS = [
  { text: 'Calea Torontalului', x: 24, y: 9 },
  { text: 'Strada Orșova', x: 64, y: 40, wide: true },
  { text: 'Strada Liege', x: 80, y: 66 },
  { text: 'Strada Bucovinei', x: 40, y: 94, wide: true },
]

/** Street map drawn from OpenStreetMap, where building 72 has its number. The labels are HTML, so they keep their size on phones. */
export async function Map(section: SectionProps) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <p>{joined(c.address.join(', '))}</p>
      <Buttons actions={[c.route, c.officialMap]} quiet />
      <figure className="map">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Hartă: clădirea de la Calea Torontalului nr. 72, între Strada Felix și Strada Bucovinei" height={612} loading="lazy" src="/harta-torontalului-72.svg" width={1000} />
          {LABELS.map((l) => (
            <span aria-hidden="true" className={`map-label${l.wide ? ' map-wide' : ''}`} key={l.text} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
              {l.text}
            </span>
          ))}
          <span aria-hidden="true" className="map-label map-here">
            Nr.&nbsp;72
          </span>
        </div>
        <figcaption>
          Date de hartă: <A href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</A>
        </figcaption>
      </figure>
    </Section>
  )
}
