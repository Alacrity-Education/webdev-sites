import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Materials } from '@/types'
import { offerMail } from '@/utilities/mail'
import { Section, type SectionProps } from './Section'

/** The groups of materials. `full` (on /malta-fina) gives every group its own address and a request by e-mail;
 *  the short one, on the home page, links there. */
export async function Range({ full, ...section }: SectionProps & { full?: boolean }) {
  const [{ items }, c] = await Promise.all([getGlobal<Materials>('materials'), getGlobal<Contact>('contact')])
  return (
    <Section {...section}>
      <ul className={full ? 'range range-full' : 'range'}>
        {items.map((m) => {
          const T = full ? 'h2' : 'h3'
          return (
            <li id={full ? m.id : undefined} key={m.id}>
              <T>{full ? m.title : <Link href={`/malta-fina#${m.id}`}>{m.title}</Link>}</T>
              <div>
                {full && m.note && <p>{m.note}</p>}
                <ul className="kinds">
                  {m.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              {full && (
                <p>
                  <a className="more" href={offerMail(c, m.title)}>
                    Cereți ofertă<span className="sr"> pentru {m.title}, prin e-mail</span>
                  </a>
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
