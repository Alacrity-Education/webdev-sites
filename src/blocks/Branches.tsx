import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** The head office (optional) and the branches. */
export async function Branches({ office, maps, ...section }: SectionProps & { office?: boolean; maps?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  const all = [...(office ? [{ city: 'Sediul central', address: c.address, post: c.post, phone: c.phone, note: undefined }] : []), ...c.branches]
  return (
    <Section {...section}>
      <ul className="branches">
        {all.map((b) => (
          <li key={b.address}>
            <h3>{b.city}</h3>
            <p>
              {joined(b.address)}
              <br />
              {b.post}
              {b.note && (
                <>
                  <br />
                  {b.note}
                </>
              )}
            </p>
            <p>
              <A href={`tel:+4${b.phone.replace(/\s/g, '')}`}>{b.phone}</A>
            </p>
            {maps && (
              <p>
                <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.address}, ${b.post}`)}`}>Căutați pe hartă</A>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
