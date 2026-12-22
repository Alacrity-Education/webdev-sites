import React from 'react'

import { getFooter } from '@/components/serafim/content'
import { CopyIban } from '@/components/serafim/CopyIban'
import { A, Buttons, Missing, nb, Section, type Common } from '@/components/serafim/ui'

/** Bank accounts, from content/globals/footer.json. */
export const Accounts = async (section: Common) => {
  const { accounts, bank } = await getFooter()
  return (
    <Section {...section}>
      <dl className="accounts">
        {accounts.map((a) => (
          <div key={a.iban}>
            <dt>{a.label}</dt>
            <dd>
              <CopyIban iban={a.iban} label={a.label} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="accounts__bank">
        Titular: <strong>{bank.holder}</strong>, CIF {bank.cif}. {bank.name}, cod SWIFT {bank.swift}.
      </p>
    </Section>
  )
}

/** Address, phone and e-mail, from content/globals/footer.json. */
export const Contact = async ({
  id,
  tint,
  heading,
  short,
  missing,
}: Common & {
  /** On the home page: with a button to /contact. */
  short?: boolean
}) => {
  const { contact } = await getFooter()
  return (
    <section id={id} className={tint ? 'section section--tint' : 'section'}>
      <div className="wrap split split--top">
        <div>
          {heading && <h2 className="heading">{heading}</h2>}
          <p className="contact__phone">
            <a href={contact.phoneHref}>{contact.phone}</a>
          </p>
          {!short && (
            <p className="contact__line">
              Al doilea număr: <a href={contact.phone2Href}>{contact.phone2}</a>
            </p>
          )}
          <p className="contact__line">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p className="contact__line">
            Asistență socială și proiecte:{' '}
            <a href={`mailto:${contact.socialEmail}`}>{contact.socialEmail}</a>
          </p>
        </div>
        <div>
          <h3>Sediul administrativ</h3>
          <address>
            {contact.address.map((l) => (
              <React.Fragment key={l}>
                {nb(l)}
                <br />
              </React.Fragment>
            ))}
          </address>
          <p>Președinte: {contact.president}</p>
          <Missing text={missing} />
          {short ? (
            <Buttons links={[{ label: 'Toate datele de contact', href: '/contact' }]} line />
          ) : (
            <p className="contact__line">
              <A href={contact.map}>Caută strada pe hartă</A>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
