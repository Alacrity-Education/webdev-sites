import React from 'react'
import { A } from '@/components/Md'
import { Offer, type OfferData } from '@/components/Offer'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** All product groups as text links to their place on the products page; `offer` stands under the last, shorter list. */
export const Groups: React.FC<SectionProps & { groups: { title: string; links: Action[] }[]; offer?: OfferData }> = ({ groups, offer, ...section }) => (
  <Section {...section}>
    <div className="groups">
      {groups.map((g, i) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
          {offer && i === groups.length - 1 && <Offer offer={offer} />}
        </div>
      ))}
    </div>
  </Section>
)
