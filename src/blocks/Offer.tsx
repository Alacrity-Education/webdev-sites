import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact, Lang } from '@/types'
import { STRINGS } from '@/utilities/strings'

/** How to ask for an offer: by phone or by e-mail. */
export async function Offer({ title, text, lang }: { title: string; text: string; lang: Lang }) {
  const c = await getGlobal<Contact>('contact')
  const s = STRINGS[lang]
  return (
    <section className="offer">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `${s.call} ${c.phone[lang]}`, href: c.phone.href },
            { label: s.write, href: `mailto:${c.email}` },
          ]}
        />
      </div>
    </section>
  )
}
