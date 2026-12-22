import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getLab } from '@/data/site'
import { weekInShort } from '@/hours/dates'
import type { Point, Service } from '@/types'
import { tel } from '@/utilities/phone'
import { directions } from './Points'

export const Address: React.FC<{ point: Point }> = ({ point }) =>
  point.address.map((l) => (
    <span className="line" key={l}>
      {joined(l)}
    </span>
  ))

/** Hours on one line; nothing published gives a link to the page with the hours. */
export const Time: React.FC<{ service: Service; href: string }> = ({ service: s, href }) =>
  s.time ?? ((s.hours && weekInShort(s.hours, s.unknown)) || <A href={href}>vedeți programul</A>)

/** Front page: when to come, where, and which number to call. With several collection points, one column for each. */
export const Visit: React.FC<{ note: string; more: { label: string; href: string } }> = async ({ note, more }) => {
  const { points, contact } = await getLab()
  const [p] = points
  return (
    <section aria-label="Program și adresă" className="visit">
      <div className="wrap">
        {points.length > 1 ? (
          <>
            {!points.every((x) => x.phone) && (
              <p className="big visit-phone">
                <a href={tel(contact.phone)}>{contact.phone}</a>
              </p>
            )}
            <ul className="visit-points">
              {points.map((x) => (
                <li key={x.id}>
                  <h2>{x.name}</h2>
                  <div>
                    <Address point={x} />
                  </div>
                  {x.services.map((s) => (
                    <div className="visit-time" key={s.label}>
                      <span className="sr">{s.label}: </span>
                      <Time href={`${more.href}#${x.id}`} service={s} />
                    </div>
                  ))}
                  <p className="actions">
                    {x.phone && (
                      <a className="btn" href={tel(x.phone)}>
                        <span className="sr">Sunați la </span>
                        {x.phone}
                      </a>
                    )}
                    <A className="btn btn-line" href={directions(x)}>
                      Traseu
                    </A>
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <dl>
            {p!.services.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd className={s.time && 'big'}>
                  <Time href={more.href} service={s} />
                </dd>
              </div>
            ))}
            <div>
              <dt>Telefon</dt>
              <dd className="big">
                <a href={tel(p!.phone ?? contact.phone)}>{p!.phone ?? contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address point={p!} />
              </dd>
            </div>
          </dl>
        )}
        <p className="visit-note">
          <Md>{note}</Md> <A href={more.href}>{more.label}</A>
        </p>
      </div>
    </section>
  )
}
