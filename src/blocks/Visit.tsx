import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { weekInShort } from '@/hours/dates'
import type { Point, Service } from '@/types'
import { tel } from '@/utilities/phone'

export const Address: React.FC<{ point: Point }> = ({ point }) =>
  point.address.map((l) => (
    <span className="line" key={l}>
      {l}
    </span>
  ))

/** Hours on one line; nothing published gives a link to the page with the hours. */
export const Time: React.FC<{ service: Service; href: string }> = ({ service: s, href }) =>
  s.time ?? ((s.hours && weekInShort(s.hours, s.unknown)) || <A href={href}>vedeți programul</A>)

/** Front page: when to come, where, and which number to call. With several collection points, one column for each. */
export const Visit: React.FC<{ title: string; note: string; more: { label: string; href: string } }> = async ({ title, note, more }) => {
  const { points, contact } = await getLab()
  return (
    <section className="visit">
      <div className="wrap">
        <h2>{title}</h2>
            <ul className="visit-points">
              {points.map((x, i) => (
                <li key={x.id}>
                  <h3>{x.name}</h3>
                  <div>
                    <Address point={x} />
                  </div>
                  <dl>
                    {x.services.map((s) => (
                      <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>
                          <Time href={`${more.href}#${x.id}`} service={s} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {(x.phone ? [x.phone] : i ? [] : [contact.phone, contact.phone2]).map(
                    (n) =>
                      n && (
                        <div key={n}>
                          <a href={tel(n)}>{n}</a>
                        </div>
                      ),
                  )}
                </li>
              ))}
            </ul>
        <p className="after">
          {note} <A href={more.href}>{more.label}</A>
        </p>
      </div>
    </section>
  )
}
