import React from 'react'
import { A, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact, Lang } from '@/types'

/** How to ask for an offer: e-mail and the marketing department. */
export async function Offer({ title, text, more }: { lang: Lang; title: string; text: string; more?: { label: string; href: string } }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <p className="actions">
          <a className="btn" href={`mailto:${c.email}`}>
            {c.email}
          </a>
          <a className="btn btn-line" href={c.marketing.href}>
            {c.marketing.label}
          </a>
          {more && (
            <A className="offer-more" href={more.href}>
              {more.label}
            </A>
          )}
        </p>
      </div>
    </section>
  )
}
