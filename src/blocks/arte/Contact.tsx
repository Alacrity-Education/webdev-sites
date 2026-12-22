import React from 'react'

import { getFooter } from '@/components/arte/content'
import { Button, nb } from '@/components/arte/ui'

/** Address, phone, e-mail and secretariat hours, all from content/globals/footer.json. */
export const Contact = async ({
  tint,
  heading,
  short,
}: {
  tint?: boolean
  heading: string
  /** On the home page: with a button to /contact. */
  short?: boolean
}) => {
  const { contact, hours } = await getFooter()
  return (
    <section id="secretariat" className={tint ? 'section section--tint' : 'section'}>
      <div className="wrap split split--top">
        <div>
          <h2 className="heading">{heading}</h2>
          <address className="contact">
            {contact.address.map((l) => (
              <React.Fragment key={l}>
                {l}
                <br />
              </React.Fragment>
            ))}
            <a href={contact.phoneHref}>{contact.phone}</a> (telefon și fax)
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
          <p className="buttons">
            {short && <Button link={{ label: 'Contact', href: '/contact' }} />}
            <Button link={{ label: 'Traseu pe hartă', href: contact.map }} line />
          </p>
        </div>
        <div>
          <h3>Program cu publicul, secretariat</h3>
          <dl className="hours">
            {hours.map(([d, t]) => (
              <div key={d}>
                <dt>{nb(d)}</dt>
                <dd>{t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
