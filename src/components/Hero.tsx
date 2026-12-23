import React from 'react'
import { getGlobal } from '@/data/site'
import type { Company, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page the picture stands on the red band of the packaging,
 *  which carries the phones and the two addresses. */
export async function Hero({ hero, home }: { hero: HeroData; home?: boolean }) {
  const c = await getGlobal<Company>('company')
  return (
    <section className={home ? 'hero hero-home' : 'hero'}>
      <div className={hero.image ? 'wrap hero-grid' : 'wrap'}>
        <div className="hero-text">
          {hero.parent && (
            <p className="crumb">
              <A href={hero.parent.href}>{hero.parent.label}</A>
            </p>
          )}
          {hero.mark && (
            <div className="mark">
              <Picture eager media={hero.mark} sizes="16rem" />
            </div>
          )}
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {hero.image && (
          <figure>
            <Picture eager media={hero.image} sizes="(min-width: 56rem) 34rem, 90vw" />
          </figure>
        )}
      </div>
      {home && (
        <div className="redband">
          <dl className="wrap">
            <div>
              <dt>Telefon</dt>
              <dd>
                {c.phones.map((p) => (
                  <A href={p.href} key={p.href}>
                    {p.label}
                  </A>
                ))}
              </dd>
            </div>
            <div>
              <dt>Sediu</dt>
              <dd>{joined(c.office)}</dd>
            </div>
            <div>
              <dt>Punct de lucru</dt>
              <dd>{c.site}</dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  )
}
