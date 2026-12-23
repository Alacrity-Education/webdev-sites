import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** Every way to reach the company. */
export async function ContactBand({ title, text }: { title: string; text: string[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <dl>
          <div>
            <dt>Telefon</dt>
            {c.phones.map((p) => (
              <dd key={p.href}>
                <a className="offer-phone" href={p.href}>
                  {p.value}
                </a>
              </dd>
            ))}
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
