import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's own location sketch, redrawn. Not to scale, as in the original. */
export const Map: React.FC<SectionProps & { caption: string; actions?: Action[] }> = ({ caption, actions, ...section }) => (
  <Section {...section}>
    <figure className="map">
      <svg aria-label="Schiță: Str. Industriilor pornește din Str. Râmnicu Vâlcea. Alfa Con este pe un drum lateral din Str. Industriilor, dincolo de SC ARPO SA." role="img" viewBox="0 0 378 239">
        <rect fill="#e6f1f6" height="239" width="378" />
        <g fill="none" stroke="#fff" strokeWidth="28">
          <path d="M0 183H378M264 183L184 -6M205 46L150 36" />
        </g>
        <rect fill="#cfdfe7" height="40" width="104" x="6" y="114" />
        <text fill="#1b2a33" fontSize="14" textAnchor="middle" x="58" y="139">SC ARPO SA</text>
        <rect fill="#0b6690" height="50" width="118" x="34" y="8" />
        <text fill="#fff" fontSize="19" fontWeight="700" textAnchor="middle" x="93" y="40">Alfa Con</text>
        <text fill="#1b2a33" fontSize="14" textAnchor="middle" x="110" y="188">Str. Râmnicu Vâlcea</text>
        <text fill="#1b2a33" fontSize="14" textAnchor="middle" transform="translate(228 112) rotate(67)" y="1">Str. Industriilor</text>
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
    <Buttons actions={actions} />
  </Section>
)
