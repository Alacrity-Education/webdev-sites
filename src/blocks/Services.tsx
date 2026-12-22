import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The services, each with its photo. On phones the photo stands beside the text. */
export const Services: React.FC<SectionProps & { items: { title: string; href: string; text: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>
            <Picture media={i.image} />
            <span>
              <h3>{i.title}</h3>
              <span className="text">{joined(i.text)}</span>
            </span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

/** The list of services that closes every service page, as on the original site. */
export const More: React.FC<SectionProps> = async (section) => {
  const { items } = await getGlobal<Nav>('header')
  return (
    <Section {...section}>
      <ul className="more">
        {items.slice(1, -1).map((i) => (
          <li key={i.href}>
            <A href={i.href!}>{i.label}</A>
          </li>
        ))}
      </ul>
    </Section>
  )
}
