import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phones, e-mail and address, on every page but Contact. */
export async function ContactBand({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band contact-band" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <address>
          <dl>
            {c.phones.filter((p) => p.href).map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>
                  <a href={p.href}>{p.value}</a>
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
              <dt>Adresa</dt>
              {c.address.map((l) => (
                <dd key={l}>{joined(l)}</dd>
              ))}
            </div>
          </dl>
        </address>
      </div>
    </section>
  )
}
