import React from 'react'
import { getCompany } from '@/data/site'
import { t } from '@/strings'
import type { Lang } from '@/types'
import { tel } from '@/utilities/siteMetadata'

/** Closing strip: phone, and an e-mail with the questions already written in it. */
export const Ask = async ({ lang, title, text, subject, mail }: { lang: Lang; title: string; text: string; subject: string; mail: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(c.phone)}>
            {t(lang).call} {c.phone.replaceAll(' ', ' ')}
          </a>
          <a className="btn btn-line" href={`mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mail)}`}>
            {t(lang).mail}
          </a>
        </p>
      </div>
    </section>
  )
}
