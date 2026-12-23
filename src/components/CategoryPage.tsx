import React from 'react'
import { getProducts } from '@/data/site'
import type { Lang } from '@/types'
import { CATS, catHref, GROUPS, KINDS, T } from '@/utilities/labels'
import { toCard } from './cards'
import { Catalog } from './Catalog'
import { Hero } from './Hero'

export async function CategoryPage({ id, lang }: { id: string; lang: Lang }) {
  const cat = CATS.find((c) => c.id === id)!
  const items = (await getProducts()).filter((p) => p.cat === id)
  const kinds = Object.keys(KINDS).filter((k) => items.some((p) => p.kind === k))
  const classes = [...new Set(items.flatMap((p) => p.cls ?? []))].sort()
  const g = GROUPS.echipamente
  return (
    <>
      <Hero crumbs={[{ label: g[lang], href: g[`${lang}Base`] }]} hero={{ title: cat[lang], lead: T[lang].confirm }} lang={lang} />
      <section className="band band-first">
        <div className="wrap">
          <Catalog
            cards={items.map((p) => toCard(lang, p, items.length > 10))}
            classes={classes}
            kinds={kinds.map((k) => ({ id: k, label: KINDS[k]![lang] }))}
            lang={lang}
            search={items.length > 10}
          />
          <nav aria-label={g[lang]} className="others">
            {CATS.filter((c) => c.id !== id).map((c) => (
              <a href={catHref(lang, c.id)} key={c.id}>
                {c[lang]}
              </a>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}
