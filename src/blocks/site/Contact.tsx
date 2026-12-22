import React from 'react'

import { getFooter, type Phone } from '@/components/site/content'
import { A, type Common, Email, nb, Section } from '@/components/site/ui'

const Tel: React.FC<{ phone: Phone }> = ({ phone }) => (
  <a className="tel" href={phone.href}>
    {nb(phone.number)}
  </a>
)

/** Phones, e-mail and address, from footer.json. `full` adds the second e-mail address. */
export const Contact: React.FC<Common & { full?: boolean }> = async ({ full, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        {[contact.mobile, contact.phone].map((p) => (
          <div key={p.number}>
            <dt>{p.use}</dt>
            <dd>
              <Tel phone={p} />
            </dd>
          </div>
        ))}
        <div>
          <dt>E-mail</dt>
          <dd>
            <Email address={contact.email} />
          </dd>
          {full && (
            <>
              <dt className="contact__second">E-mail manager</dt>
              <dd>
                <Email address={contact.emailManager} />
              </dd>
            </>
          )}
        </div>
        <div>
          <dt>Adresa</dt>
          <dd>
            {contact.place.map((l) => (
              <React.Fragment key={l}>
                {nb(l)}
                <br />
              </React.Fragment>
            ))}
            {contact.maps.map((m) => (
              <A key={m.href} href={m.href}>
                {m.label}
              </A>
            ))}
          </dd>
        </div>
      </dl>
    </Section>
  )
}
