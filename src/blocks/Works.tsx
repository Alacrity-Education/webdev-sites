import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export type Place = {
  id: string
  name: string
  county?: string
  works: { where: string; with?: string; kit?: string; photos?: string }[]
}

/** Signalled junctions by locality: streets on the left, equipment on the right, stacked on phones. */
export const Works: React.FC<SectionProps & { places: Place[] }> = ({ places, ...section }) => (
  <Section {...section}>
    <div className="works">
      {places.map((p) => (
        <section aria-labelledby={p.id} key={p.id}>
          <h3 id={p.id}>
            {p.name}
            {p.county && <small>jud. {p.county}</small>}
          </h3>
          <ul>
            {p.works.map((w) => (
              <li key={w.where}>
                <p>
                  {joined(w.where)}
                  {w.with && <span>{joined(w.with)}</span>}
                  {w.photos && (
                    <A className="photos-link" href={w.photos}>
                      Vedeți pozele<span className="sr"> din {p.name}, {w.where}</span>
                    </A>
                  )}
                </p>
                {w.kit && <b>{joined(w.kit)}</b>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </Section>
)
