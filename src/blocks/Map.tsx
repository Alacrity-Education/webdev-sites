import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

const LABELS = [
  { text: 'Str. Doina', x: 47, y: 7 },
  { text: 'Str. 1 Decembrie 1918', x: 57, y: 63 },
  { text: 'Castelul Károlyi', x: 41, y: 80 },
  { text: 'Parcul Dendrologic', x: 13, y: 66, wide: true },
]

/** Map drawn from OpenStreetMap, where the building at number 1 is marked. The labels are HTML, so they keep their size on phones. */
export const Map: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <figure className="map">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Hartă: Strada Doina nr. 1 este în centrul orașului Carei, la nord de parcul Castelului Károlyi, aproape de Strada 1 Decembrie 1918"
          height={620}
          loading="lazy"
          src="/harta-carei-strada-doina.svg"
          width={1000}
        />
        {LABELS.map((l) => (
          <span aria-hidden="true" className={`map-label${l.wide ? ' map-wide' : ''}`} key={l.text} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
            {l.text}
          </span>
        ))}
        <span aria-hidden="true" className="map-label map-here" style={{ left: '46%', top: '38%' }}>
          Tipocar, nr.&nbsp;1
        </span>
      </div>
      <figcaption>
        <A href="https://www.openstreetmap.org/way/1309932056">Deschideți locul pe hartă</A>
        <br />
        Date de hartă: <A href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</A>
      </figcaption>
    </figure>
  </Section>
)
