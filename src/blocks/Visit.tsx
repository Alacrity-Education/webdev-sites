import React from 'react'
import { Buttons } from '@/components/Md'
import { FactList } from '@/components/FactList'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Where the shop is, when it is open and how to reach it. */
export async function Visit({ full, ...section }: SectionProps & { full?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <FactList
        row
        items={[
          { label: 'Adresa', value: `${c.street}\n${c.town}` },
          { label: 'Program', value: [...c.hours.map((h) => `${h.days}: ${h.time}`), c.hoursNote].join('\n') },
          { label: 'Telefon', value: `[${c.phone}](${c.phoneHref})` },
          ...(full
            ? [
                { label: 'WhatsApp', value: `[${c.whatsapp}](${c.whatsappHref})` },
                { label: 'E-mail', value: `[${c.email}](mailto:${c.email})` },
                { label: 'Rețele sociale', value: `[Facebook](${c.facebook})\n[Instagram](${c.instagram})` },
              ]
            : []),
        ]}
      />
      <Buttons
        actions={[
          { label: `Sunați: ${c.phone}`, href: c.phoneHref },
          { label: 'Deschideți pe hartă', href: c.map },
        ]}
      />
    </Section>
  )
}
