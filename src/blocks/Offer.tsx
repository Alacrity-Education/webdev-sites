import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer. `subject` fills in the subject of the e-mail. */
export async function Offer({ title, text, subject }: { title: string; text: string; subject: string }) {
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
            ...c.phones.slice(0, 2).map((p) => ({ label: p.label, href: p.href })),
            { label: c.email, href: `mailto:${c.email}?subject=${encodeURIComponent(subject)}` },
          ]}
        />
      </div>
    </section>
  )
}
