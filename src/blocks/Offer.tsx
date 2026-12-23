import React from 'react'
import { mailTo } from '@/components/mail'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Lang } from '@/types'
import { T } from '@/utilities/labels'

/** How to ask for an offer: an e-mail that already lists what to fill in, or the phone. */
export async function Offer({ lang, title, id, text, subject, fields }: { lang: Lang; title: string; id?: string; text: string[]; subject: string; fields: string[] }) {
  const c = await getCompany(lang)
  return (
    <section className="band offer" id={id}>
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs lang={lang} text={text} />
        </div>
        <Buttons
          actions={[
            { label: T[lang].offer, href: mailTo(lang, c.email, subject, fields) },
            { label: c.phone, href: `tel:${c.tel}` },
          ]}
          lang={lang}
        />
      </div>
    </section>
  )
}
