import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'

type Company = { phone: string; tel: string; email: string }

/** How to get in touch: an e-mail that already lists what to fill in, or the phone. */
export const Request = async ({ title, id, text, subject, fields }: { title: string; id?: string; text: string[]; subject: string; fields: string[] }) => {
  const { phone, tel, email } = await getGlobal<Company>('company')
  const body = ['Buongiorno,', '', ...fields.map((f) => `${f}: `), ''].join('\r\n')
  return (
    <section className="request" id={id}>
      <div className="wrap">
        <div className="patch">
          <h2>{title}</h2>
          <Paragraphs text={text} />
          <Buttons
            actions={[
              { label: 'Scrivete un’e-mail', href: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
              { label: phone, href: `tel:${tel}` },
            ]}
          />
        </div>
      </div>
    </section>
  )
}
