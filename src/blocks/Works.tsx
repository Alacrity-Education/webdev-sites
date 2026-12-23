import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Works of one kind: the places in large type, and what was done at each of them. */
export const Works: React.FC<SectionProps & { places: string[]; scope?: string[] }> = ({ places, scope, ...section }) => (
  <Section {...section}>
    <div className={scope ? 'works' : undefined}>
      <ul className="places">
        {places.map((p) => (
          <li key={p}>{joined(p)}</li>
        ))}
      </ul>
      {scope && (
        <div>
          <h3>Ce am executat</h3>
          <ul className="bullets">
            {scope.map((s) => (
              <li key={s}>{joined(s)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </Section>
)
