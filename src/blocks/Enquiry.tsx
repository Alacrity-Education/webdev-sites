import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'

/** Phone, or an e-mail that already lists what to fill in. There is no form behind this site. */
export async function Enquiry({ title, id, text, subject, fields }: { title: string; id?: string; text: string[]; subject: string; fields: string[] }) {
  const { phone, mail } = await getGlobal<{ phone: string; mail: string }>('company')
  const body = ['Hello,', '', ...fields.map((f) => `${f}: `), '', 'Company, name and phone: '].join('\r\n')
  return (
    <section className="enquiry" id={id}>
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <Buttons
          actions={[
            { label: `Call ${phone}`, href: `tel:${phone.replace(/ /g, '')}` },
            { label: 'Write an e-mail', href: `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
          ]}
        />
      </div>
    </section>
  )
}
