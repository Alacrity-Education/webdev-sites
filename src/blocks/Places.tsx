import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'

/** Head office and the two showrooms: address, phone, map. Pale green on the front page, plain on the contact page. */
export async function Places({ title, tone, note }: { title: string; tone?: 'wall'; note?: string }) {
  const { places, email } = await getContact()
  return (
    <section className={`places${tone ? ' places-wall' : ' band'}`} id="adrese">
      <div className="wrap">
        <h2>{title}</h2>
        <ul>
          {places.map((p) => (
            <li key={p.name}>
              <h3>{joined(p.name)}</h3>
              <address>
                {p.address.map((l) => (
                  <span className="line" key={l}>
                    {joined(l)}
                  </span>
                ))}
              </address>
              <p className="tel">
                {p.phones.map((t) => (
                  <a href={t.href} key={t.href}>
                    {t.label}
                  </a>
                ))}
              </p>
              <p>
                <A href={p.map}>
                  Caută pe hartă<span className="sr">: {p.name}</span>
                </A>
              </p>
            </li>
          ))}
        </ul>
        <p className="places-mail">
          E-mail: <a href={`mailto:${email}`}>{email}</a>
          {note && <span className="line">{note}</span>}
        </p>
      </div>
    </section>
  )
}
