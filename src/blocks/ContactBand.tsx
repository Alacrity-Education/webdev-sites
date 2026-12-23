import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone, e-mail and address, on every page but Contact. */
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
          <a className="big-phone" href={c.phone.href}>
            {c.phone.value}
          </a>
          {c.emails.map((e) => (
            <a href={`mailto:${e}`} key={e}>
              {e}
            </a>
          ))}
          {c.address.map((l) => (
            <span key={l}>{joined(l)}</span>
          ))}
        </address>
      </div>
    </section>
  )
}
