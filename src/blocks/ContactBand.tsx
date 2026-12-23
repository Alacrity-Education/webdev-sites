import React from 'react'
import { FactList } from '@/components/FactList'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { FooterData } from '@/Footer/Component'

/** The invitation to call, with the same contact details everywhere (content/globals/footer.json). */
export async function ContactBand({ title, text }: { title: string; text: string[] }) {
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <section className="band contact-band">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <FactList items={contact} />
      </div>
    </section>
  )
}
