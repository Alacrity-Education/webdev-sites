import React from 'react'
import { getCompany } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

/** The last band of every page except Contact. */
export async function ContactBand({ lang }: { lang: Lang }) {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <h2>{UI[lang].ask}</h2>
        <p>
          <a className="nowrap" href={`tel:${c.phoneHref}`}>
            {c.phone}
          </a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
      </div>
    </section>
  )
}
