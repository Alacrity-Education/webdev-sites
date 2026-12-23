import React from 'react'
import { HALF_ROUND, Profile, RECTANGULAR } from '@/components/Profile'
import { Section, type SectionProps } from './Section'

/** All profiles of one shape, drawn at one scale. */
export const Profiles: React.FC<SectionProps & { shape: 'round' | 'square' }> = ({ shape, ...section }) => (
  <Section {...section}>
    <ul className="profiles">
      {Object.keys(shape === 'round' ? HALF_ROUND : RECTANGULAR).map((s) => {
        const size = Number(s)
        const r = RECTANGULAR[size]!
        return (
          <li key={s}>
            <Profile shape={shape} size={size} />
            <b>{s} cm</b>
            <small>{shape === 'round' ? `deschidere ${HALF_ROUND[size]!.d2} mm` : `${r.b1} × ${r.a1} mm`}</small>
          </li>
        )
      })}
    </ul>
  </Section>
)
