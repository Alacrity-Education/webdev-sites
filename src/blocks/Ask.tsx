import React from 'react'
import { joined } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'

/** The way to order, at the end of a page. */
export async function Ask({ title, text, person }: { title: string; text: string; person?: string }) {
  const c = await getCompany()
  const phone = c.people.find((p) => p.name === person)?.phone ?? c.phone
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(phone)}>
            Sunați {phone}
          </a>
          <a className="btn btn-line" href={`mailto:${c.email}`}>
            {c.email}
          </a>
        </p>
      </div>
    </section>
  )
}
