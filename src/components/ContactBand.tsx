import React from 'react'
import { getCompany } from '@/data/site'
import { T, tel } from '@/site/strings'
import type { Lang } from '@/types'
import { joined } from './Md'

/** The strip before the footer: how to ask for an offer. */
export const ContactBand: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const { phone, email, offer } = await getCompany()
  const t = T[lang]
  return (
    <section className="band">
      <div className="wrap">
        <div>
          <h2>{t.bandTitle}</h2>
          <p>{t.bandText}</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(phone)}>
            <span className="sr">{t.call}: </span>
            {joined(phone)}
          </a>
          <a className="btn btn-line" href={`mailto:${email}?${offer[lang]}`}>
            {t.bandWrite}
          </a>
        </p>
      </div>
    </section>
  )
}
