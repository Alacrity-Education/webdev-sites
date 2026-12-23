import React from 'react'
import { Section, type SectionProps } from './Section'

type Kind = 'steel' | 'concrete' | 'timber'

/** The cross-section of each material, as drawn in structural plans. */
const PROFILE: Record<Kind, React.ReactNode> = {
  steel: <path className="fill" d="M22 8h76v13H67v78h31v13H22V99h31V21H22z" />,
  concrete: (
    <>
      <path d="M22 8h76v104H22z" />
      <path d="M32 24a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v72a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6z" />
      <g className="fill">
        {[
          [39, 25],
          [81, 25],
          [39, 95],
          [60, 95],
          [81, 95],
        ].map(([x, y]) => (
          <circle cx={x} cy={y} key={`${x}-${y}`} r="6" />
        ))}
      </g>
    </>
  ),
  timber: (
    <>
      <path d="M22 8h76v104H22z" />
      <path d="M22 84c18-22 58-22 76 0M22 62c18-26 58-26 76 0M22 40c18-28 58-28 76 0M30 112c10-18 50-18 60 0M46 112c6-8 22-8 28 0" />
    </>
  ),
}

export const Types: React.FC<SectionProps & { items: { kind: Kind; title: string }[] }> = ({
  items,
  ...section
}) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="types">
        {items.map((i) => (
          <li key={i.kind}>
            <svg aria-hidden="true" height="120" viewBox="0 0 120 120" width="120">
              {PROFILE[i.kind]}
            </svg>
            <H>{i.title}</H>
          </li>
        ))}
      </ul>
    </Section>
  )
}
