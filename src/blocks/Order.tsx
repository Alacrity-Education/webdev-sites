import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer. Closes every page except Contact. */
export async function Order({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band order">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
          <Buttons
            actions={[
              { label: 'Scrieți un e-mail', href: c.mail },
              { label: 'Adresă și hartă', href: '/contact' },
            ]}
          />
        </div>
        <Phones groups={c.phones} />
      </div>
    </section>
  )
}
