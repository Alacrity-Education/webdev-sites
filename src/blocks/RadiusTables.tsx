import React from 'react'
import { LEVELS } from '@/data/prevectron'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The four published tables, whole. */
export const RadiusTables: React.FC<SectionProps & { note?: string }> = ({ note, ...section }) => (
  <Section {...section}>
    <div className="radius-tables">
      {LEVELS.map((l) => (
        <table key={l.name}>
          <caption>
            <strong>
              Nivel {l.name} ({l.kind})
            </strong>
            , sfera fictivă D&nbsp;=&nbsp;{l.sphere}&nbsp;m
          </caption>
          <thead>
            <tr>
              <th scope="col">h&nbsp;(m)</th>
              {l.heights.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(l.radii).map(([model, row]) => (
              <tr key={model}>
                <th scope="row">{model.replace(' ', '\u00a0')}</th>
                {row.map((r, i) => (
                  <td key={l.heights[i]}>{r}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
