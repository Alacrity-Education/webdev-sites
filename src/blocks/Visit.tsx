import React from 'react'
import { FactList } from '@/components/FactList'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Contact, Media } from '@/types'

/** Address, phones and hours beside the photo of the building. */
export async function Visit({ title, image, caption, full }: { title: string; image: Media; caption?: string; full?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  const items = [
    { label: 'Adresă', value: c.address.join('\n') },
    { label: 'Telefon', value: c.phones.map((p) => `[${p.label}](${p.href})`).join('\n') },
    { label: 'E-mail', value: `[${c.email}](mailto:${c.email})` },
    ...(full ? [{ label: 'Fax', value: c.fax }] : []),
    { label: 'Program', value: c.hours },
  ]
  return (
    <section className="band">
      <div className="wrap visit">
        <div>
          <h2>{title}</h2>
          <FactList items={items} />
          <Buttons actions={[{ label: 'Vedeți zona pe hartă', href: c.map }]} quiet />
        </div>
        <figure>
          <Picture media={image} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </div>
    </section>
  )
}
