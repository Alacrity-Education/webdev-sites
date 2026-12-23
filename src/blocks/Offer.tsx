import React from 'react'
import { joined, Md } from '@/components/Md'
import { getContact } from '@/data/site'
import type { Lang } from '@/types'

/** Ask for an offer: one sentence, the phone number and the e-mail address, on the gold of the logo's site. */
export const Offer = async ({ title, text, id, lang }: { title: string; text: string; id?: string; lang: Lang }) => {
  const c = await getContact(lang)
  return (
    <section className="offer" id={id}>
      <div className="wrap offer-row">
        <div>
          <h2>{joined(title)}</h2>
          <p>
            <Md lang={lang}>{text}</Md>
          </p>
        </div>
        <ul>
          <li>
            <span>{c.phoneLabel}</span>
            <a href={c.phone.href}>{c.phone.label}</a>
          </li>
          <li>
            <span>{c.emailLabel}</span>
            <a href={`mailto:${c.email}?subject=${encodeURIComponent(c.mailSubject)}`}>{c.email}</a>
          </li>
        </ul>
      </div>
    </section>
  )
}
