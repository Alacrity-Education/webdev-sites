import React from 'react'
import { A, Buttons } from '@/components/Md'
import { getLab } from '@/data/site'
import type { Action, Point } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** A search by address: the laboratory publishes no confirmed point on a map. */
export const mapSearch = (p: Point) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.address}, ${p.town}`.replace(/\u00a0/g, ' '))}`

/** Every working point. `short`: only place, address and phone. */
export const PointsBlock: React.FC<SectionProps & { short?: boolean; actions?: Action[] }> = async ({ short, actions, ...section }) => {
  const { points } = await getLab()
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="points">
        {points.map((p) => (
          <li className="stack" id={short ? undefined : p.id} key={p.id}>
            <H>{p.name}</H>
            <address>
              {p.address}
              {!short && <span className="line">{p.town}</span>}
            </address>
            <p>
              <a className="phone" href={tel(p.phone)}>
                {p.phone}
              </a>
              {!short && p.email && (
                <a className="phone" href={`mailto:${p.email}`}>
                  {p.email}
                </a>
              )}
            </p>
            {!short && p.note && <p>{p.note}</p>}
            {!short && (
              <p>
                <A href={mapSearch(p)}>
                  Căutați adresa pe hartă<span className="sr">: {p.name}</span>
                </A>
              </p>
            )}
          </li>
        ))}
      </ul>
      {actions && (
        <div className="after">
          <Buttons actions={actions} />
        </div>
      )}
    </Section>
  )
}
