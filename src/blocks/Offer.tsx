import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order: the two phones and the e-mail address. */
export async function Offer({ title, text }: { title: string; text: string }) {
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
        <Buttons actions={[...c.phones.map((p) => ({ label: p.label, href: p.href })), { label: 'Scrieți un e-mail', href: `mailto:${c.email}` }]} />
      </div>
    </section>
  )
}
