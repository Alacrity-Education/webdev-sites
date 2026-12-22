import React from 'react'

import type { Court } from './content'

/** Label centres on public/harta.svg (1000 units wide), one entry per line of text. */
const LABELS: Record<string, { x: number; y: number; lines: string[]; out?: boolean }> = {
  'targu-mures': { x: 278, y: 375, lines: ['Târgu Mureș'] },
  sighisoara: { x: 392, y: 610, lines: ['Sighișoara'] },
  reghin: { x: 430, y: 180, lines: ['Reghin'] },
  tarnaveni: { x: 168, y: 530, lines: ['Târnăveni'] },
  ludus: { x: 76, y: 432, lines: ['Luduș'] },
  'sangeorgiu-de-padure': { x: 140, y: 636, lines: ['Sângeorgiu', 'de Pădure'], out: true },
  'miercurea-ciuc': { x: 835, y: 560, lines: ['Miercurea', 'Ciuc'] },
  'odorheiu-secuiesc': { x: 580, y: 490, lines: ['Odorheiu', 'Secuiesc'] },
  gheorgheni: { x: 670, y: 295, lines: ['Gheorgheni'] },
  toplita: { x: 660, y: 135, lines: ['Toplița'] },
}

/** The ten court districts. `link` gives the address behind each one. */
export const CourtMap: React.FC<{ courts: Court[]; link: (c: Court) => string; label: string }> = ({
  courts,
  link,
  label,
}) => (
  <figure className="map">
    <svg viewBox="-2 -2 1004 692" role="group" aria-label={label}>
      {courts.map((c) => {
        const l = LABELS[c.slug]!
        return (
          <a key={c.slug} href={link(c)} aria-label={`Judecătoria ${c.name}`} data-county={c.county}>
            <use href={`/harta.svg#${c.slug}`} />
            {l.out && <path className="map__lead" d="M252 640 L300 640 L300 540" />}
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
      <span className="map__key" data-county="Mureș">
        Județul Mureș
      </span>
      <span className="map__key" data-county="Harghita">
        Județul Harghita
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
