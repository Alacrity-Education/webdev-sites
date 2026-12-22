import fs from 'node:fs'
import path from 'node:path'
import React from 'react'

/** The drawing's inside, from public/cladire.svg: the same file gives the details on "Servicii". */
const drawing = fs
  .readFileSync(path.join(process.cwd(), 'public/cladire.svg'), 'utf8')
  .replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')

/** Text lines, where the text starts or ends, and the line that leads to the part it names. */
const LABELS: { text: string[]; x: number; y: number; end?: boolean; line: string }[] = [
  { text: ['Energii', 'regenerative'], x: 132, y: 84, end: true, line: 'M138 88H188' },
  { text: ['Încălzire'], x: 132, y: 226, end: true, line: 'M138 221H196' },
  { text: ['Sanitare'], x: 132, y: 338, end: true, line: 'M138 333H196' },
  { text: ['Tratarea apei'], x: 132, y: 397, end: true, line: 'M138 392H281' },
  { text: ['Ventilație'], x: 628, y: 99, line: 'M622 94H588' },
  { text: ['Aer condiționat'], x: 628, y: 191, line: 'M622 186H560V178' },
  { text: ['Protecție', 'împotriva', 'incendiilor'], x: 628, y: 394, line: 'M622 390H598' },
]

/** Section through a building with the installations the company lists. The ring of the logo is the fan on the roof. */
export const Building: React.FC = () => (
  <svg
    aria-label="Desen: secțiune printr-o clădire cu panouri solare și ventilație pe acoperiș, radiator, aer condiționat, instalații sanitare, tratarea apei, instalație de stingere a incendiilor și conducte de apă și canalizare în pământ."
    className="building"
    role="img"
    viewBox="0 40 760 560"
  >
    <g dangerouslySetInnerHTML={{ __html: drawing }} />
    <g className="building-labels">
      {LABELS.map((l) => (
        <g key={l.line}>
          <path d={l.line} />
          <text textAnchor={l.end ? 'end' : 'start'} x={l.x} y={l.y}>
            {l.text.map((t, i) => (
              <tspan dy={i ? 19 : 0} key={t} x={l.x}>
                {t}
              </tspan>
            ))}
          </text>
        </g>
      ))}
      <text className="on-ground" x="346" y="516">
        Alimentări cu apă și canalizare
      </text>
    </g>
  </svg>
)
