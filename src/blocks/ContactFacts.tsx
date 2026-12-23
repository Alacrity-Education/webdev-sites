import React from 'react'
import { A } from '@/components/Md'
import { getContact } from '@/data/site'
import { type Lang, T } from '@/i18n'

/** Address, phone, fax and e-mail, from content/globals/contact.json. */
export async function ContactFacts({ lang }: { lang: Lang }) {
  const c = await getContact()
  const t = T[lang]
  return (
    <section className="wrap contact">
      <dl className="facts">
        <div>
          <dt>{t.phone}</dt>
          <dd>
            <a className="big" href={c.phoneHref}>
              {c.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>{t.email}</dt>
          <dd>
            <a className="big" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>
            {c.address}, {c.town}
          </dd>
          <dd>
            <A href={c.map} note={t.external}>
              {t.map}
            </A>
          </dd>
        </div>
        <div>
          <dt>{t.fax}</dt>
          <dd>{c.fax}</dd>
        </div>
      </dl>
    </section>
  )
}
