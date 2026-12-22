import React from 'react'

import { getFooter } from '@/components/site/content'
import { A, nb, Section, type Common } from '@/components/site/ui'

/** Telephone, address, registration. From footer.json, so the details are written once. */
export const Contact: React.FC<Common> = async (rest) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={contact.phoneHref}>{nb(contact.phone)}</a>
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
          <dt>Cod unic de înregistrare (CUI)</dt>
          <dd>{contact.cui}</dd>
        </div>
        <div>
          <dt>Înregistrare, așa cum apare pe pagina de contact</dt>
          <dd>{contact.register}</dd>
        </div>
      </dl>
    </Section>
  )
}
