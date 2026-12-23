import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** The last section of the inner pages: how to ask for an offer. */
export async function Order({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band tone-cyan">
      <div className="wrap order">
        <div>
          <h2>{title}</h2>
          <p>{joined(text)}</p>
        </div>
        <Buttons
          actions={[
            { label: 'Cere o ofertă', href: '/contact#oferta' },
            { label: c.email, href: `mailto:${c.email}` },
          ]}
        />
      </div>
    </section>
  )
}
