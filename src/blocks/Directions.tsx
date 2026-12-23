import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'
import { Sketch } from './Sketch'

type Props = SectionProps & { routes: { title: string; text: string }[]; distances: { label: string; value: string }[]; map: Action }

export const Directions: React.FC<Props> = ({ routes, distances, map, ...section }) => (
  <Section {...section}>
    <div className="directions">
      <figure>
        <Sketch />
        <figcaption>Schiță, nu este la scară.</figcaption>
      </figure>
      <div className="prose">
        {routes.map((r) => (
          <React.Fragment key={r.title}>
            <h3>{r.title}</h3>
            <p>{joined(r.text)}</p>
          </React.Fragment>
        ))}
        <h3>Distanțe până la depozit</h3>
        <dl className="distances">
          {distances.map((d) => (
            <div key={d.label}>
              <dt>{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
        <p>
          <A href={map.href}>{map.label}</A>
        </p>
      </div>
    </div>
  </Section>
)
