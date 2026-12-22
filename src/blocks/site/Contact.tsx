import React from 'react'

import { getFooter, tel } from '@/components/site/content'
import { A, nb, Section, type Common } from '@/components/site/ui'

/** Address, telephone, e-mail. From footer.json, so the details are written once. */
export const Contact: React.FC<Common> = async (rest) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          {contact.phones.map((p) => (
            <dd key={p.number}>
              {p.label === 'Fax' ? nb(p.number) : <a href={tel(p.number)}>{nb(p.number)}</a>}
              {p.label !== 'Tel.' && <span className="contact__kind"> {p.label.toLowerCase()}</span>}
            </dd>
          ))}
        </div>
        <div>
          <dt>E-mail</dt>
          {contact.emails.map((e) => (
            <dd key={e.address}>
              <a href={`mailto:${e.address}`}>{e.address}</a>
              <span className="contact__kind"> {e.label.toLowerCase()}</span>
            </dd>
          ))}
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
      </dl>
    </Section>
  )
}
