import React from 'react'

import type { Court } from './content'

/** Label centres on public/harta.svg (1000 units wide), one entry per line of text. `out`: beside a district too narrow for its name. */
const LABELS: Record<string, { x: number; y: number; lines: string[]; out?: boolean }> = {
  pitesti: { x: 653, y: 590, lines: ['Pitești'] },
  'curtea-de-arges': { x: 640, y: 250, lines: ['Curtea', 'de Argeș'] },
  campulung: { x: 858, y: 225, lines: ['Câmpulung'] },
  topoloveni: { x: 958, y: 625, lines: ['Topoloveni'], out: true },
  costesti: { x: 790, y: 850, lines: ['Costești'] },
  'ramnicu-valcea': { x: 430, y: 455, lines: ['Râmnicu', 'Vâlcea'] },
  horezu: { x: 240, y: 400, lines: ['Horezu'] },
  dragasani: { x: 446, y: 745, lines: ['Drăgășani'], out: true },
  balcesti: { x: 202, y: 700, lines: ['Bălcești'] },
  brezoi: { x: 370, y: 175, lines: ['Brezoi'] },
}

/** The ten court districts. `link` gives the address behind each one. */
export const CourtMap: React.FC<{ courts: Court[]; link: (c: Court) => string; label: string }> = ({
  courts,
  link,
  label,
}) => (
  <figure className="map">
    <svg viewBox="-3 -3 1146 1002" role="group" aria-label={label}>
      {courts.map((c) => {
        const l = LABELS[c.slug]!
        return (
          <a key={c.slug} href={link(c)} aria-label={`Judecătoria ${c.name}`} data-county={c.county}>
            <use href={`/harta.svg#${c.slug}`} />
            <text x={l.x} y={l.y} className={l.out ? 'map__out' : undefined}>
              {l.lines.map((t, i) => (
                <tspan key={t} x={l.x} dy={i === 0 ? (l.lines.length > 1 ? '-0.2em' : '0.35em') : '1.1em'}>
                  {t}
                </tspan>
              ))}
            </text>
          </a>
        )
      })}
    </svg>
    <figcaption>
      <span className="map__key" data-county="Argeș">
        Județul Argeș
      </span>
      <span className="map__key" data-county="Vâlcea">
        Județul Vâlcea
      </span>
      <span>
        Contururi orientative, ©{' '}
        <a href="https://www.openstreetmap.org/copyright" rel="noopener">
          OpenStreetMap
        </a>
      </span>
    </figcaption>
  </figure>
)
