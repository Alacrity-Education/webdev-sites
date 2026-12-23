import React from 'react'
import { Buttons } from '@/components/Md'
import { getCompany } from '@/data/site'

/** The last band of every page except Contact. */
export async function ContactBand() {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <div>
          <h2>Vorbiți cu un arhitect</h2>
          <p>
            {c.phones.map((p, i) => (
              <React.Fragment key={p.href}>
                {i > 0 && ' sau '}
                <a href={p.href}>{p.label}</a>
              </React.Fragment>
            ))}
          </p>
          <p>
            {c.street}, București
          </p>
        </div>
        <Buttons actions={[{ label: 'Contact', href: '/contact' }]} />
      </div>
    </section>
  )
}
