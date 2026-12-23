import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData, WithLang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

// eslint-disable-next-line @next/next/no-img-element
const Drawing: React.FC<{ src: string }> = ({ src }) => <img alt="" height={220} src={src} width={300} />

/** First screen of every page. The home page has a wall of niches, like the built-in shelves in the firm's
 *  portfolio: one niche for each service, and a link to its page. A service page shows its own niche. */
export const Hero: React.FC<WithLang & { hero: HeroData }> = ({ hero, lang }) => (
  <section className={`hero${hero.wall ? ' hero-home' : ''}`}>
    <div className={`wrap${hero.wall || hero.drawing || hero.image ? ' hero-split' : ''}`}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md lang={lang}>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
      {hero.wall && (
        <ul className="wall">
          {hero.wall.map((n) => (
            <li key={n.href}>
              <Link href={n.href}>
                <span className="niche">
                  <Drawing src={n.drawing} />
                </span>
                <span className="shelf">{joined(n.label)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {hero.drawing && (
        <span className="niche">
          <Drawing src={hero.drawing} />
        </span>
      )}
      {hero.image && <Picture lang={lang} media={hero.image} priority />}
    </div>
  </section>
)
