import React from 'react'
import { joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** Address, e-mail, phones and the missing opening hours. */
export async function ContactBlock() {
  const c = await getGlobal<Contact>('contact')
  const [office, ...people] = c.phones
  return (
    <section className="wrap band contact">
      <dl className="phones">
        <div>
          <dt>Sediu</dt>
          <dd className="postal">
            {[c.company, ...c.address].map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
      </dl>
      <div>
        <Phones groups={[office!]} />
        <h2>Persoane de contact</h2>
        <Phones groups={people} />
      </div>
      <aside className="placeholder">
        <strong>De completat: programul de lucru</strong>
        <p>Sunați înainte de a veni.</p>
      </aside>
    </section>
  )
}
