import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Firm = { name: string; text: string; logo: Media; link: Action }

/** The firms of the group. */
export const Firms: React.FC<SectionProps & { items: Firm[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="firms">
        {items.map((f) => (
          <li key={f.name}>
            <div className="firm-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={f.logo.alt} height={f.logo.height} loading="lazy" src={f.logo.url} width={f.logo.width} />
            </div>
            <H>{f.name}</H>
            <p>
              <Md>{f.text}</Md>
            </p>
            <p className="firm-link">
              <A className="more" href={f.link.href}>
                {f.link.label}
              </A>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
