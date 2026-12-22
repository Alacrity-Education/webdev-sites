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

/** The numbers of one point, each on its own line. */
export const Phones: React.FC<{ point: Point }> = ({ point }) =>
  [point.phone, point.mobile].map(
    (n) =>
      n && (
        <a className="phone" href={tel(n)} key={n}>
          {n}
        </a>
      ),
  )

/** Hours on one line; nothing published gives a link to the page with the hours. */
export const Time: React.FC<{ service: Service; href: string }> = ({ service: s, href }) =>
  s.time ?? ((s.hours && weekInShort(s.hours, s.unknown).replace(/(?<=\d)–(?=\d)/g, '\u2060–\u2060')) || <A href={href}>vedeți programul</A>)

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
                    <div key={s.label}>
                      {s.label}: <Time href={`${more.href}#${x.id}`} service={s} />
                    </div>
                  ))}
                  {x.phone && (
                    <div className="visit-numbers">
                      <Phones point={x} />
                    </div>
                  )}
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
        <p>
          {note} <A href={more.href}>{more.label}</A>
        </p>
      </div>
    </section>
  )
}
