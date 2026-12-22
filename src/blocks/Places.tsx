import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Place } from '@/types'
import { Section, type SectionProps } from './Section'

/** The three shops and the workshop, from content/globals/places.json. */
export async function Places({ actions, note, ...section }: SectionProps & { note: string; actions?: Action[] }) {
  const { places } = await getGlobal<{ places: Place[] }>('places')
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards cards-4">
        {places.map((p) => (
          <li className="card place" id={p.id} key={p.id}>
            <p className="kind">{p.kind}</p>
            <H className="as-h3">{p.name}</H>
            <p>
              {joined(p.address)}
              {p.hint && <span className="line muted">{joined(p.hint)}</span>}
            </p>
            <dl className="hours">
              {p.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <dl className="phones">
              {p.phones.map((t) => (
                <div key={t.tel}>
                  <dt>{t.label}</dt>
                  <dd>
                    <a href={`tel:${t.tel}`}>{t.number}</a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="map-link">
              <A href={p.map.href}>
                {p.map.label}
                <span className="sr">: {p.name}</span>
              </A>
            </p>
          </li>
        ))}
      </ul>
      <p className="note">
        <Md>{note}</Md>
      </p>
      <Buttons actions={actions} />
    </Section>
  )
}
