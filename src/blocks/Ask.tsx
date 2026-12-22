import React from 'react'
import { getCompany } from '@/data/site'
import { joined } from '@/components/Md'
import { tel } from '@/utilities/siteMetadata'

/** Closing strip: what to tell the company, and the reminder that the published data has a date. */
export const Ask = async ({
  title,
  text,
  note,
  subject,
  phone,
}: {
  title: string
  text: string
  note?: string
  subject: string
  phone?: string
}) => {
  const c = await getCompany()
  const number = phone ?? c.phones[0]!
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{joined(text)}</p>
          {note && <p className="ask-note">{joined(note)}</p>}
        </div>
        <p className="actions">
          <a className="btn" href={tel(number)}>
            {joined(`Sunați ${number}`)}
          </a>
          <a
            className="btn btn-line"
            href={`mailto:${c.email}?subject=${encodeURIComponent(subject)}`}
          >
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
