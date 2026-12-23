import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'

/** The phone numbers and the e-mail address, large, at the end of a page. */
export async function ContactStrip({ title, text }: { title: string; text: string[] }) {
  const { phones, mail } = await getGlobal<{ phones: string[]; mail: string }>('company')
  return (
    <section className="contact-strip">
      <div className="wrap">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <ul>
          {phones.map((p) => (
            <li key={p}>
              <a href={`tel:${p.replace(/ /g, '')}`}>{p.replace(/ /g, '\u00a0')}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${mail}`}>{mail}</a>
          </li>
        </ul>
      </div>
    </section>
  )
}
