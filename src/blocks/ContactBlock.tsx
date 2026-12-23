import React from 'react'
import { joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** Phones, e-mail, address and the missing opening hours. */
export async function ContactBlock() {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="wrap band contact">
      <Phones groups={c.phones} />
      <dl className="phones">
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd className="postal">
            {[c.name, ...c.address].map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </dd>
        </div>
      </dl>
      <aside className="placeholder">
        <strong>De completat: programul de lucru</strong>
        <p>Nu apare pe site-ul oficial. Sunați înainte de a veni.</p>
      </aside>
    </section>
  )
}
