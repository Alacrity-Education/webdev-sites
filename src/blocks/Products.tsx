import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Range } from '@/types'
import { Section, type SectionProps } from './Section'

/** The range as cards. `except` leaves out the product of the page itself. */
export const Products: React.FC<SectionProps & { except?: string; brief?: boolean }> = async ({ except, brief, ...section }) => {
  const { items } = await getGlobal<Range>('range')
  return (
    <Section {...section}>
      <ul className={brief ? 'cards cards-brief' : 'cards'}>
        {items
          .filter((i) => i.href !== except)
          .map((i) => {
            const own = !i.href.startsWith('/produse#')
            return (
              <li id={own ? undefined : i.href.split('#')[1]} key={i.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" height={400} loading="lazy" src={i.drawing} width={400} />
                <div>
                  <h3>{own || brief ? <A href={i.href}>{joined(i.name)}</A> : joined(i.name)}</h3>
                  <p>
                    <Md>{brief ? i.note : i.text}</Md>
                  </p>
                </div>
              </li>
            )
          })}
      </ul>
    </Section>
  )
}
