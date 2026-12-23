import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** End of a page: how to ask for an offer. */
export async function Ask({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  const phone = c.phones[0]!
  return (
    <section className="band tone-pale">
      <div className="wrap prose">
        <h2>{joined(title)}</h2>
        <p>{joined(text)}</p>
        <Buttons
          actions={[
            { label: 'Cereți ofertă', href: '/oferta' },
            { label: `Sunați la ${phone.label}`, href: phone.href },
          ]}
        />
      </div>
    </section>
  )
}
