import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

const LABELS = [
  { text: 'Piața Petru Maior', x: 64.5, y: 9 },
  { text: 'Str. Mihai Viteazul (DN16)', x: 26, y: 52, wide: true },
  { text: 'Str. Iernuțeni (DN15)', x: 71, y: 85, wide: true },
  { text: 'râul Mureș', x: 89, y: 58 },
]

/** Street map drawn from OpenStreetMap. The labels are HTML, so they keep their size on phones. */
export const Map: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <figure className="map">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="Hartă: strada Crinului din Reghin, la sud-vest de Piața Petru Maior, lângă strada Mihai Viteazul" height={626} loading="lazy" src="/map-reghin.svg" width={1000} />
        {LABELS.map((l) => (
          <span aria-hidden="true" className={`map-label${l.wide ? ' map-wide' : ''}`} key={l.text} style={{ left: `min(${l.x}%, 100% - 3.5rem)`, top: `${l.y}%` }}>
            {l.text}
          </span>
        ))}
        <span aria-hidden="true" className="map-label map-here" style={{ left: '38.5%', top: '77%' }}>
          Str. Crinului
        </span>
      </div>
      <figcaption>
        Harta arată strada, nu clădirea de la nr.&nbsp;24. <A href="https://www.openstreetmap.org/way/222474973">Deschideți strada pe hartă</A>
        <br />
        Date de hartă: <A href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</A>
      </figcaption>
    </figure>
  </Section>
)
