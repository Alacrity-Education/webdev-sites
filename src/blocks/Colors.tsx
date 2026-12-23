import React from 'react'
import { Section, type SectionProps } from './Section'

/** RAL colours with a sample, then the finishes that exist only by name. */
export const Colors: React.FC<SectionProps & { ral: { code: string; hex: string }[]; finishes?: string[] }> = ({ ral, finishes, ...section }) => (
  <Section {...section}>
    <ul className="colors">
      {ral.map((c) => (
        <li key={c.code}>
          <span aria-hidden="true" style={{ background: c.hex }} />
          {c.code}
        </li>
      ))}
    </ul>
    {finishes && (
      <div>
        <h3>Alte finisaje</h3>
        <ul className="finishes">
          {finishes.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    )}
  </Section>
)
