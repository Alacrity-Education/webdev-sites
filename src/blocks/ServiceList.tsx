import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { id: string; label: string; text: string }[] }

/** The company's nine services, one ruled row each. */
export const ServiceList: React.FC<Props> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="service-list">
      {items.map((i) => (
        <li id={i.id} key={i.id}>
          <h2>{joined(i.label)}</h2>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
