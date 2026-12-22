import React from 'react'

import { getFooter } from '@/components/site/content'
import { A, nb, Section, type Common } from '@/components/site/ui'

/** Address, telephone, e-mail. From footer.json, so the details are written once. */
export const Contact: React.FC<Common> = async (rest) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={contact.phoneHref}>{nb(contact.phone)}</a>
            <br />
            <span className="small">Fax: {nb(contact.fax)}</span>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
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
          <dt>Online</dt>
          <dd>
            {contact.social.map((s) => (
              <React.Fragment key={s.href}>
                <A href={s.href}>{s.label}</A>
                <br />
              </React.Fragment>
            ))}
          </dd>
        </div>
      </dl>
    </Section>
  )
}
