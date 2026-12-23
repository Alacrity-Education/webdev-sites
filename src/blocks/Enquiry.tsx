import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Lang } from '@/types'

type Props = { title: string; id?: string; text: string[]; subject: string; fields: string[]; lang: Lang }

/** Phone, or an e-mail that already lists what to fill in. There is no form behind this site. */
export async function Enquiry({ title, id, text, subject, fields, lang }: Props) {
  const { phone, mail } = await getGlobal<{ phone: string; mail: string }>('company')
  const ro = lang === 'ro'
  const body = [ro ? 'Bună ziua,' : 'Hello,', '', ...fields.map((f) => `${f}: `)].join('\r\n')
  return (
    <section className="enquiry" id={id}>
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <Buttons
          actions={[
            { label: `${ro ? 'Sunați la' : 'Call'} ${phone.replace(/ /g, '\u00a0')}`, href: `tel:${phone.replace(/ /g, '')}` },
            { label: ro ? 'Scrieți un e\u2011mail' : 'Write an e\u2011mail', href: `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
          ]}
        />
      </div>
    </section>
  )
}
