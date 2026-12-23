import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { STRINGS } from '@/strings'
import type { Contact, Lang } from '@/types'

/** How to ask for an offer. */
export async function Offer({ title, text, lang }: { title: string; text: string; lang: Lang }) {
  const c = await getGlobal<Contact>('contact', lang)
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
            { label: s.write, href: c.mail },
            { label: `${s.call} ${c.phones[0]!.label}`, href: c.phones[0]!.href },
          ]}
        />
      </div>
    </section>
  )
}
