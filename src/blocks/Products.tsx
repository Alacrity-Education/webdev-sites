import React from 'react'
import { joined } from '@/components/Md'
import { getGroups } from '@/data/site'
import type { Lang, Product } from '@/types'

const Card: React.FC<{ p: Product; lang: Lang }> = ({ p, lang }) => (
  <li className="product">
    {p.image && (
      <div className="product-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={lang === 'ro' ? `Ambalaj: ${p.name.ro}` : `Package: ${p.name.en}`} height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
      </div>
    )}
    <div className="product-text">
      <h3>{joined(p.name[lang])}</h3>
      {p.packs[lang].map((line) => (
        <p key={line}>{joined(line)}</p>
      ))}
    </div>
  </li>
)

/** All products by group, with the pack sizes. The bar of groups stays under the header while scrolling. */
export const Products: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const groups = await getGroups()
  return (
    <div className="catalogue">
      <nav aria-label={lang === 'ro' ? 'Grupe de produse' : 'Product groups'} className="tabs">
        <ul className="wrap">
          {groups.map((g) => (
            <li key={g.id.ro}>
              <a href={`#${g.id[lang]}`}>{g.name[lang]}</a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((g) => (
        <section className="band" id={g.id[lang]} key={g.id.ro}>
          <div className="wrap stack">
            <h2>{g.name[lang]}</h2>
            {[g.items.filter((p) => p.image), g.items.filter((p) => !p.image)].map(
              (items, i) =>
                items.length > 0 && (
                  <ul className={i ? 'products products-text' : 'products'} key={i}>
                    {items.map((p) => (
                      <Card key={p.name.ro} lang={lang} p={p} />
                    ))}
                  </ul>
                ),
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
