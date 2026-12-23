import Link from 'next/link'
import React from 'react'
import { Device } from '@/components/Device'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact, Service } from '@/types'
import { Section, type SectionProps } from './Section'

/** One row for each service, with a ready-addressed e-mail. The menu links to the rows. */
export async function Services(section: SectionProps) {
  const [{ items }, c] = await Promise.all([getGlobal<{ items: Service[] }>('services'), getGlobal<Contact>('contact')])
  return (
    <Section {...section}>
      <ul className="services">
        {items.map((s) => (
          <li id={s.id} key={s.id}>
            <Device name={s.device} />
            <div>
              <h2>{joined(s.name)}</h2>
              {s.text && (
                <p>
                  <Md>{s.text}</Md>
                </p>
              )}
            </div>
            <p className="services-links">
              {s.page && <Link href={s.page}>Citiți despre {s.name.toLowerCase()}</Link>}
              <a href={`mailto:${c.email}?subject=${encodeURIComponent(`Cerere de ofertă: ${s.name}`)}`}>
                Cereți o ofertă prin e-mail<span className="sr">: {s.name}</span>
              </a>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
