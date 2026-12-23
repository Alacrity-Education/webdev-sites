import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order: the one red area of an inner page. */
export const Ask: React.FC<{ title: string; text: string[]; subject?: string }> = async ({ title, text, subject }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="ask">
      <div className="wrap ask-row">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phones[0]!.number}`, href: c.phones[0]!.href },
            { label: 'Scrieți un e-mail', href: `mailto:${c.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}` },
          ]}
        />
      </div>
    </section>
  )
}
