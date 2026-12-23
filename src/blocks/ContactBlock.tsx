import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Map } from './Map'

/** E-mail, workshop, registered office, the map and what is still missing. */
export async function ContactBlock() {
  const c = await getGlobal<Contact>('contact')
  const lines = (l: string[]) => l.map((x) => <span key={x}>{joined(x)}</span>)
  return (
    <section className="band first">
      <div className="wrap">
        <dl className="contact">
          <div>
            <dt>E-mail</dt>
            <dd>
              <a className="mail" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </dd>
          </div>
          <div>
            <dt>Punct de lucru</dt>
            <dd className="lines">{lines(c.workshop)}</dd>
          </div>
          <div>
            <dt>Sediu social</dt>
            <dd className="lines">{lines([c.name, c.cui, ...c.office])}</dd>
          </div>
        </dl>
        <div className="contact-missing">
          <aside className="placeholder">
            <strong>De completat: numărul de telefon</strong>
          </aside>
          <aside className="placeholder">
            <strong>De completat: programul de lucru</strong>
            <p>Scrie-ne înainte de a veni.</p>
          </aside>
        </div>
        <Map />
      </div>
    </section>
  )
}
