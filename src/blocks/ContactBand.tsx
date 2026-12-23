import React from 'react'
import { getCompany } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

export async function ContactBand({ lang }: { lang: Lang }) {
  const c = await getCompany()
  const t = UI[lang]
  return (
    <section className="contact-band">
      <div className="wrap">
        <div>
          <h2>{t.offer}</h2>
          <p>{t.offerText}</p>
        </div>
        <p className="band-phone">
          <a className="nowrap" href={`tel:${c.phoneHref}`}>
            {c.phone[lang]}
          </a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
      </div>
    </section>
  )
}
