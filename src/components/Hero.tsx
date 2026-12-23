import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Hero as HeroData, Lang } from '@/types'
import { Machine, type PartId } from './Machine'
import { Buttons, joined, Md } from './Md'

export type FinderItem = { part: PartId; label: string; text: string; href: string }

/** First screen. The start page has the whole machine, with a link at each part the company supplies;
 *  the other pages have an amber band, with their own part of the machine where they are about one. */
export const Hero = async ({ hero, home, lang }: { hero: HeroData & { part?: PartId | 'all' }; home?: boolean; lang: Lang }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (!home)
    return (
      <section className={`hero hero-bar${hero.part ? ' has-part' : ''}`}>
        <div className="wrap">
          {text}
          {hero.part && <Machine only={hero.part === 'all' ? undefined : hero.part} />}
        </div>
      </section>
    )
  const { title, items } = (await getGlobal<Record<Lang, { title: string; items: FinderItem[] }>>('finder'))[lang]
  return (
    <section className="hero hero-home">
      <div className="wrap">
        {text}
        <nav aria-label={title} className="stage">
          <Machine links={Object.fromEntries(items.map((i) => [i.part, i.href]))} />
          <ul className="finder">
            {items.map((i) => (
              <li className={`at-${i.part}`} key={i.part}>
                <Link data-part={i.part} href={i.href}>
                  <strong>{joined(i.label)}</strong>
                  <span>{joined(i.text)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
