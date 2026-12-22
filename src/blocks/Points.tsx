import React from 'react'
import { A, Md, Phone } from '@/components/Md'
import { getLab } from '@/data/site'
import { type Lang, UI } from '@/i18n'
import type { Point } from '@/types'
import { joined } from '@/utilities/text'
import { Missing, Section, type SectionProps } from './Section'

const directions = (route: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(route)}`

const Card: React.FC<{ point: Point; lang: Lang }> = ({ point: p, lang }) => {
  const ui = UI[lang]
  return (
    <li className="point" id={p.id}>
      <h2>{p.name}</h2>
      {p.status && <p className="status">{p.status}</p>}
      <address>
        {p.address.map((l) => (
          <span className="line" key={l}>
            {joined(l)}
          </span>
        ))}
      </address>
      {(p.hours || p.phone || p.mobile) && (
        <dl className="facts">
          {p.hours?.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{joined(h.time)}</dd>
            </div>
          ))}
          {p.phone && (
            <div>
              <dt>{ui.phone}</dt>
              <dd>
                <Phone>{p.phone}</Phone>
              </dd>
            </div>
          )}
          {p.mobile && (
            <div>
              <dt>{ui.mobile}</dt>
              <dd>
                <Phone>{p.mobile}</Phone>
              </dd>
            </div>
          )}
        </dl>
      )}
      {p.note && (
        <p>
          <Md lang={lang}>{p.note}</Md>
        </p>
      )}
      {p.missing && <Missing lang={lang}>{p.missing}</Missing>}
      {p.route && (
        <p className="actions">
          <A className="btn btn-line" href={directions(p.route)} lang={lang}>
            {ui.route}
          </A>
        </p>
      )}
    </li>
  )
}

/** Collection points as cards. `only` picks some of them by id. */
export const PointsBlock: React.FC<SectionProps & { only?: string[] }> = async ({ only, ...section }) => {
  const { points } = await getLab(section.lang)
  return (
    <Section {...section}>
      <ul className="points">
        {points
          .filter((p) => !only || only.includes(p.id))
          .map((p) => (
            <Card key={p.id} lang={section.lang} point={p} />
          ))}
      </ul>
    </Section>
  )
}
