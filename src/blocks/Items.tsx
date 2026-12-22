import React from 'react'
import { A, Section } from '@/components/ui'
import { pathOf } from '@/data/site'
import type { L, Lang, Product } from '@/types'

type Item = {
  id: string
  title: L
  text?: L
  specs?: { label: L; value: L }[]
  product?: Product
  /** The page on the company's own website. */
  official: string
  /** A second official page on the same subject. */
  more?: { label: L; href: string }
}

/** What a category holds: one row per page of the original menu. */
export const Items: React.FC<{ lang: Lang; title?: L; intro?: L; tint?: boolean; items: Item[] }> = ({ lang, title, intro, tint, items }) => (
  <Section tint={tint} title={title?.[lang]}>
    {intro && <p className="prose">{intro[lang]}</p>}
    <ul className="items">
      {items.map((i) => (
        <li id={i.id} key={i.id}>
          <h3>{i.title[lang]}</h3>
          <div>
            {i.text && <p>{i.text[lang]}</p>}
            {i.specs && (
              <dl className="spec">
                {i.specs.map((s) => (
                  <React.Fragment key={s.label.ro}>
                    <dt>{s.label[lang]}</dt>
                    <dd>{s.value[lang]}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
            <p className="item-links">
              {i.product && (
                <a href={pathOf(i.product.page, lang)}>
                  {i.product.name[lang]}: {lang === 'ro' ? 'granulații și ambalare' : 'grain sizes and packing'}
                </a>
              )}
              <A href={i.official} lang={lang}>
                {lang === 'ro' ? 'Pagina oficială' : 'Official page (in Romanian)'}
              </A>
              {i.more && (
                <A href={i.more.href} lang={lang}>
                  {i.more.label[lang]}
                </A>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
