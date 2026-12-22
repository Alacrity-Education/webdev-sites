import React from 'react'
import type { Company } from '@/types'
import { tel } from '@/utilities/siteMetadata'

/** Address, phones and e-mails, as in the footer and on the contact page. */
export const ContactLines: React.FC<{ company: Company }> = ({ company: c }) => (
  <address>
    <p>
      <span className="line">Punct de lucru:</span>
      <span className="line">{c.street}</span>
      <span className="line">{c.city}</span>
    </p>
    <p>
      {c.mobiles.map((p) => (
        <a className="phone" href={tel(p)} key={p}>
          <span className="phone-kind">Mobil</span> {p}
        </a>
      ))}
      <a className="phone" href={tel(c.landline)}>
        <span className="phone-kind">Tel./fax</span> {c.landline}
      </a>
    </p>
    <p>
      {c.emails.map((e) => (
        <a className="phone" href={`mailto:${e}`} key={e}>
          {e}
        </a>
      ))}
    </p>
  </address>
)
