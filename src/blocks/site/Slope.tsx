import React from 'react'

import { type Common, nb, Rich, Section } from '@/components/site/ui'

const facts = [
  { value: '1200 m', label: 'lungimea pârtiei' },
  { value: '262 m', label: 'diferența de nivel, pe traseul telescaunului' },
  { value: '1000 m', label: 'telescaun' },
  { value: '300 m', label: 'teleschi, la partea de începători' },
]

/** Pylons as x, ground y, cable y. Chairs hang between them. */
const pylons = [
  [90, 320, 286],
  [280, 283, 234.500],
  [470, 212, 183],
  [660, 178, 131.500],
  [850, 114, 80],
]
const chairs = [150, 215, 345, 405, 535, 595, 725, 785]
const cable = (x: number) => 286 - ((x - 90) * 206) / 760

/** The published figures, drawn. The lift line has its real incline: 262 m over 1000 m. */
export const Slope: React.FC<Common & { source?: string }> = ({ source, ...rest }) => (
  <Section {...rest}>
    <div
      className="slope"
      role="img"
      aria-label="Schemă: telescaunul urcă 262 m pe o lungime de 1000 m. Cabana Repaș este în partea de sus, la 1252 m altitudine."
    >
      <svg viewBox="0 0 1000 360" aria-hidden="true">
        <path
          className="slope__hill"
          d="M0 326 90 320C180 314 230 300 280 283S390 222 470 212s130-14 190-34S790 118 850 114l150-4v250H0Z"
        />
        <path className="slope__level" d="M90 320H905M905 114V320M895 114h20M895 320h20" />
        <g className="slope__lift">
          <path d="M90 286 850 80" />
          {pylons.map(([x, ground, top]) => (
            <path key={x} d={`M${x} ${ground}V${top}M${x! - 9} ${top}h18`} />
          ))}
        </g>
        {chairs.map((x) => (
          <path key={x} className="slope__chair" d={`M${x} ${cable(x)}v13M${x - 6} ${cable(x) + 13}h12v8h-12z`} />
        ))}
        <path className="slope__wall" d="M928 82h54v30h-54z" />
        <path className="slope__roof" d="M920 84l12-26h46l12 26z" />
        <path className="slope__wall" d="M937 80v-10l6-7 6 7v10zM961 80v-10l6-7 6 7v10z" />
      </svg>
      <span className="slope__label slope__label--lodge">{nb('Cabana, 1252 m')}</span>
      <span className="slope__label slope__label--drop">{nb('262 m')}</span>
      <span className="slope__label slope__label--lift">{nb('Telescaun, 1000 m')}</span>
    </div>
    <dl className="facts">
      {facts.map((f) => (
        <div key={f.label}>
          <dt>{nb(f.label)}</dt>
          <dd>{nb(f.value)}</dd>
        </div>
      ))}
    </dl>
    {source && (
      <p className="small source">
        <Rich text={source} />
      </p>
    )}
  </Section>
)
