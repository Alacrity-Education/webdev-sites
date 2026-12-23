import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to reach the company: the mobile number and the e-mail address it publishes. */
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
        <Buttons
          actions={[
            { label: `Sunați: ${c.mobile.label}`, href: c.mobile.href },
            { label: c.email, href: `mailto:${c.email}` },
          ]}
        />
      </div>
    </section>
  )
}
