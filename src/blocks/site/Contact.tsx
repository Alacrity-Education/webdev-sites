import React from 'react'

import { getFooter } from '@/components/site/content'
import { A, nb, Section, type Common } from '@/components/site/ui'

/** Telephone, e-mail, address. From footer.json, so the details are written once. */
export const Contact: React.FC<Common> = async (rest) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={contact.mobileHref}>{nb(contact.mobile)}</a> (mobil)
            <br />
            <a href={contact.phoneHref}>{nb(contact.phone)}</a> (fix)
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Sediu</dt>
          <dd>
            <address>
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
            <A href={contact.map.href} className="small">
              {contact.map.label}
            </A>
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd>{nb(contact.fax)}</dd>
        </div>
      </dl>
    </Section>
  )
}
