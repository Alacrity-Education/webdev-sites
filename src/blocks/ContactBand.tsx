import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: what sets the price, and every way to reach the company. */
export async function ContactBand({ title, text }: { title: string; text: string[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <Paragraphs text={text} />
        </div>
        <dl>
          {c.phones.map((p) => (
            <div key={p.href}>
              <dt>{p.label}</dt>
              <dd>
                <a className="offer-phone" href={p.href}>
                  {p.value}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
          <div>
            <dt>Punct de lucru</dt>
            {c.address.map((l) => (
              <dd key={l}>{joined(l)}</dd>
            ))}
          </div>
        </dl>
      </div>
    </section>
  )
}
