import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

const LABELS = [
  { text: 'DN1 spre Borș', x: 17, y: 27 },
  { text: 'DN1 spre Oradea', x: 84, y: 82 },
  { text: 'Parc Industrial Borș', x: 73, y: 14, wide: true },
]

/** Map drawn from OpenStreetMap, where the company's building is marked. The labels are HTML, so they keep their size on phones. */
export const Map: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <figure className="map">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Hartă: clădirea Eurotag este în Parcul Industrial Borș, la nord de drumul DN1 dintre Borș și Oradea"
          height={620}
          loading="lazy"
          src="/harta-parc-industrial-bors.svg"
          width={1000}
        />
        {LABELS.map((l) => (
          <span aria-hidden="true" className={`map-label${l.wide ? ' map-wide' : ''}`} key={l.text} style={{ left: `clamp(4.5rem, ${l.x}%, 100% - 4.75rem)`, top: `${l.y}%` }}>
            {l.text}
          </span>
        ))}
        <span aria-hidden="true" className="map-label map-here" style={{ left: '51.7%', top: '47%' }}>
          Eurotag, nr.&nbsp;4/A
        </span>
      </div>
      <figcaption>
        <A href="https://www.openstreetmap.org/way/999816041">Deschideți locul pe hartă</A>
        <br />
        Date de hartă: <A href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</A>
      </figcaption>
    </figure>
  </Section>
)
