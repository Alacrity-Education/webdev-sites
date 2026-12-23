import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/* Drawn in millimetres: a 600 x 1000 mm piece of panel seen from the front, and its edge seen from the side.
   Vertical wires every 50 mm. The bent panel has one horizontal wire per row and folds with closer rows;
   the straight one has a pair of horizontal wires every 200 mm. */
const BENT = [0, 200, 300, 400, 600, 800, 900, 1000]
const FLAT = [0, 200, 400, 600, 800, 1000]
const FOLDS = [300, 900]

const Drawing: React.FC<{ bent: boolean; label: string }> = ({ bent, label }) => (
  <svg aria-label={label} className="panel-drawing" role="img" viewBox="-150 -50 1100 1220">
    <g className="wire">
      {Array.from({ length: 13 }, (_, i) => (
        <line key={i} x1={i * 50} x2={i * 50} y1={-30} y2={1000} />
      ))}
    </g>
    <g className={bent ? 'wire' : 'wire wire-double'}>
      {(bent ? BENT : FLAT).map((y) => (
        <line key={y} x1={-12} x2={612} y1={y} y2={y} />
      ))}
    </g>
    <g className="wire wire-edge">
      {bent ? (
        <polyline points={`760,-30 ${FOLDS.map((y) => `760,${y - 100} 815,${y} 760,${y + 100}`).join(' ')}`} />
      ) : (
        <line x1={760} x2={760} y1={-30} y2={1000} />
      )}
    </g>
    <g className="dot">
      {bent
        ? BENT.map((y) => <circle cx={FOLDS.includes(y) ? 827 : 774} cy={y} key={y} r={11} />)
        : FLAT.flatMap((y) => [<circle cx={743} cy={y} key={`a${y}`} r={12} />, <circle cx={777} cy={y} key={`b${y}`} r={12} />])}
    </g>
    <g className="measure">
      <path d={bent ? 'M-45 400V600M-60 400h30M-60 600h30' : 'M-45 200V400M-60 200h30M-60 400h30'} />
      <text textAnchor="middle" transform={`translate(-80 ${bent ? 500 : 300}) rotate(-90)`}>
        200 mm
      </text>
      <path d="M300 1040H350M300 1025v30M350 1025v30" />
      <text x={370} y={1064}>
        {bent ? '50–55 mm' : '50 mm'}
      </text>
      <text textAnchor="middle" x={300} y={1150}>
        din față
      </text>
      <text textAnchor="middle" x={790} y={1150}>
        din profil
      </text>
    </g>
  </svg>
)

type Kind = { title: string; text: string[]; bent?: boolean; alt: string }

/** The two shapes in which welded panels are made, bent and straight, side by side. */
export const PanelTypes: React.FC<SectionProps & { kinds: Kind[] }> = ({ kinds, ...section }) => (
  <Section {...section}>
    <ul className="kinds">
      {kinds.map((k) => (
        <li key={k.title}>
          <Drawing bent={!!k.bent} label={k.alt} />
          <div>
            <h3>{joined(k.title)}</h3>
            {k.text.map((t) => (
              <p key={t}>
                <Md>{t}</Md>
              </p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
