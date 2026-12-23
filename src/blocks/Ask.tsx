import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to reach the workshop, at the end of a page. */
export const Ask: React.FC<{ title: string; text: string[] }> = async ({ title, text }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="ask">
      <div className="wrap ask-row">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <p>
            <Md>{`${c.address} ([vedeți pe hartă](${c.map}))`}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone}`, href: c.phoneHref },
            { label: 'Scrieți un e-mail', href: `mailto:${c.email}` },
          ]}
        />
      </div>
    </section>
  )
}
