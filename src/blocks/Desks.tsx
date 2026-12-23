import React from 'react'
import { getGlobal } from '@/data/site'
import { Md } from '@/components/Md'
import type { Contact } from '@/types'

/** How to ask for an offer: a line of text and the company's three contacts, on the dark area above the footer. */
export async function Desks({ title, text, id }: { title: string; text: string; id?: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="desks" id={id}>
      <div className="wrap">
        <h2>{title}</h2>
        <p className="desks-text">
          <Md>{text}</Md>
        </p>
        <ul>
          {c.desks.map((d) => (
            <li key={d.name}>
              <h3>{d.name}</h3>
              <p>
                <a className="desk-phone" href={d.phone.href}>
                  {d.phone.label}
                </a>
              </p>
              <p>
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </p>
              {d.fax && <p>Fax {d.fax}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
