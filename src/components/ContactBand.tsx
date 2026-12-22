import React from 'react'
import { getCompany } from '@/data/site'
import { T, tel } from '@/site/strings'
import type { Lang } from '@/types'
import { A, joined } from './Md'

/** The green band before the footer: how to ask for an offer. */
export const ContactBand: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const { phone, email } = await getCompany()
  const t = T[lang]
  return (
    <section className="band">
      <div className="wrap">
        <div>
          <h2>{t.bandTitle}</h2>
          <p>{t.bandText}</p>
        </div>
        <p className="band-ways">
          <a className="band-main" href={tel(phone)}>
            {joined(phone)}
          </a>
          <a className="band-main" href={`mailto:${email}`}>
            {email}
          </a>
          <A href={t.contact} lang={lang}>
            {t.bandLink}
          </A>
        </p>
      </div>
    </section>
  )
}
