import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

const TALLEST = 4
const height = (metres: number) => ({ height: `${(metres / TALLEST) * 100}%` })

/** Crosses of several heights beside a person, all at one scale. The drawing shows heights only, not a model. */
export const CrossScale: React.FC<SectionProps & { heights: number[]; person: number; note: string }> = ({ heights, person, note, ...section }) => (
  <Section {...section}>
    <figure className="scale">
      <ul>
        {heights.map((h) => (
          <li key={h}>
            <span className="scale-box">
              <svg aria-hidden="true" style={height(h)} viewBox="0 0 56 100">
                <path d="M25.5 6v94M30.5 6v94M6 35.500h44M6 40.500h44" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <g fill="currentColor">
                  <circle cx="28" cy="5" r="5" />
                  <circle cx="5" cy="38" r="5" />
                  <circle cx="51" cy="38" r="5" />
                  <circle cx="28" cy="38" r="6.5" />
                  <circle cx="28" cy="78" r="5" />
                </g>
              </svg>
            </span>
            {h.toLocaleString('ro-RO')}&nbsp;m
          </li>
        ))}
        <li className="scale-person">
          <span className="scale-box">
            <svg aria-hidden="true" style={height(person)} viewBox="0 0 34 100">
              <circle cx="17" cy="8" fill="currentColor" r="8" />
              <path d="M8 20h18q6 0 6 6v28q0 3-3 3t-3-3V32v65q0 3-3.5 3T19 97V62h-4v35q0 3-3.5 3T8 97V32v22q0 3-3 3t-3-3V26q0-6 6-6z" fill="currentColor" />
            </svg>
          </span>
          om de {person.toLocaleString('ro-RO')}&nbsp;m
        </li>
      </ul>
      <figcaption>{joined(note)}</figcaption>
    </figure>
  </Section>
)
