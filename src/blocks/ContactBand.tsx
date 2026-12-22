import React from 'react'
import { getCompany } from '@/data/site'
import { Buttons } from '@/components/Md'

/** The last band of every page except Contact: how to reach the studio. */
export async function ContactBand() {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <div>
          <h2>Aveți un proiect?</h2>
          <p>
            Scrieți studioului la <a href={`mailto:${c.email}`}>{c.email}</a>. Biroul este în {c.street}, {c.city}.
          </p>
        </div>
        <Buttons actions={[{ label: 'Contact', href: '/contact' }]} />
      </div>
    </section>
  )
}
