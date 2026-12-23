import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type County = { name: string; works: string }

/** Where the names stand on the map in public/images/judete.svg (borders: Natural Earth, public domain). */
const LABELS: Record<string, { code: string; at: [number, number]; lines?: [string, number][] }> = {
  'Satu Mare': { code: 'SM', at: [246, 97], lines: [['Satu', 260], ['Mare', 242]] },
  Bihor: { code: 'BH', at: [182, 192] },
  Sălaj: { code: 'SJ', at: [276, 163] },
  'Bistrița-Năsăud': { code: 'BN', at: [412, 160], lines: [['Bistrița-', 412], ['Năsăud', 412]] },
  Cluj: { code: 'CJ', at: [312, 222] },
  Timiș: { code: 'TM', at: [112, 362] },
  Iași: { code: 'IS', at: [672, 158] },
  Brașov: { code: 'BV', at: [480, 354] },
  Buzău: { code: 'BZ', at: [628, 404] },
}
const MAP = '/images/judete.svg'

/** Map of the counties named in the company's list of works, with a job from each. */
export const Counties: React.FC<SectionProps & { counties: County[]; note?: string; actions?: Action[] }> = ({ counties, note, actions, ...section }) => (
  <Section {...section}>
    <div className="counties">
      <svg aria-label={`Harta României cu județele: ${counties.map((c) => c.name).join(', ')}.`} role="img" viewBox="0 0 900 638">
        <use href={`${MAP}#alte`} />
        <use href={`${MAP}#lucrari`} />
        {counties.map(({ name }) => {
          const { code, at, lines } = LABELS[name]!
          const [x, y] = at
          return (
            <React.Fragment key={name}>
              <text className="full" textAnchor="middle" x={x} y={lines ? y - 9 : y}>
                {lines
                  ? lines.map(([word, wx], i) => (
                      <tspan dy={i ? '1.1em' : 0} key={word} x={wx}>
                        {word}
                      </tspan>
                    ))
                  : name}
              </text>
              <text className="code" textAnchor="middle" x={x} y={y + 6}>
                {code}
              </text>
            </React.Fragment>
          )
        })}
      </svg>
      <dl>
        {counties.map((c) => (
          <div key={c.name}>
            <dt>
              {c.name}
              <span className="code"> ({LABELS[c.name]!.code})</span>
            </dt>
            <dd>{joined(c.works)}</dd>
          </div>
        ))}
      </dl>
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
