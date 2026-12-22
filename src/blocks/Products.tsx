import Link from 'next/link'
import React from 'react'
import { Buttons } from '@/components/Md'
import { getCompany, getProducts } from '@/data/site'
import { pathOf, UI } from '@/i18n'
import type { Action } from '@/types'
import { joined } from '@/utilities/text'
import { Section, type SectionProps } from './Section'

/** The company's own list of products. `short` is the front page's version: names that lead to the full list. */
export const ProductsBlock: React.FC<SectionProps & { short?: boolean; actions?: Action[] }> = async ({ short, actions, ...section }) => {
  const { lang } = section
  const [{ items, other }, { contact }] = await Promise.all([getProducts(lang), getCompany(lang)])
  const ui = UI[lang]
  const offer = (name: string) => `mailto:${contact.email}?subject=${encodeURIComponent(name ? `${ui.subject}: ${name}` : ui.subject)}`
  return (
    <Section wide {...section}>
      <ul className={short ? 'products products-short' : 'products'}>
        {items.map((p) => {
          // eslint-disable-next-line @next/next/no-img-element
          const drawing = <img alt={short ? '' : p.alt} height="240" loading="lazy" src={p.drawing} width="320" />
          return short ? (
            <li key={p.id}>
              <Link href={`${pathOf('products', lang)}#${p.id}`}>
                {drawing}
                <span>{joined(p.name)}</span>
              </Link>
            </li>
          ) : (
            <li id={p.id} key={p.id}>
              {drawing}
              <div>
                <h2>{joined(p.name)}</h2>
                {p.note && <p>{joined(p.note)}</p>}
                <a href={offer(p.name)}>
                  {ui.offer}
                  <span className="sr">
                    {' '}
                    {ui.offerFor} {p.name}
                  </span>
                </a>
              </div>
            </li>
          )
        })}
        <li className="other">
          {short ? (
            <Link href={pathOf('research', lang)}>{joined(other.title)}</Link>
          ) : (
            <div>
              <h2>{joined(other.title)}</h2>
              <p>{joined(other.text)}</p>
              <a href={offer('')}>{ui.offer}</a>
            </div>
          )}
        </li>
      </ul>
      <Buttons actions={actions} lang={lang} />
    </Section>
  )
}
