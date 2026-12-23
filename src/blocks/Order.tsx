import React from 'react'
import { PhoneIcon } from '@/components/Icons'
import { Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'

type Contact = { phones: { label: string; href: string }[]; lines: string[] }

/** How to order or ask for an offer: the phone numbers in large type, e-mail and address. The numbers are in content/globals/contact.json. */
export async function Order({ title, text }: { title: string; text: string[] }) {
  const { phones, lines } = await getGlobal<Contact>('contact')
  return (
    <section className="order">
      <div className="wrap">
        <div className="order-text">
          <h2>{title}</h2>
          <Paragraphs text={text} />
        </div>
        <div>
          <ul className="phones">
            {phones.map((p) => (
              <li key={p.href}>
                <a href={p.href}>
                  <PhoneIcon />
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
          <Paragraphs text={lines} />
        </div>
      </div>
    </section>
  )
}
