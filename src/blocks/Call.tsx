import React from 'react'
import { Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** The company's phone numbers, large, with the e-mail address for written requests. */
export async function Call({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band call-band" id="telefon">
      <div className="wrap call-grid">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <ul>
          {c.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href}>{p.label}</a>
            </li>
          ))}
          <li className="call-mail">
            <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
          </li>
        </ul>
      </div>
    </section>
  )
}
