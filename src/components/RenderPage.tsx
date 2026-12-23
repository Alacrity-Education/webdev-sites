import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getCompany } from '@/data/site'
import type { Page } from '@/types'
import { A, Md } from './Md'
import { Phone } from './Phone'
import { Picture } from './Picture'

const HomeHero = async ({ hero }: { hero: Page['hero'] }) => {
  const { contact } = await getCompany()
  return (
    <div className="hero">
      <div className="wrap">
        <div className="hero-text">
          <h1>{hero.title}</h1>
          <p className="lead">{hero.lead}</p>
          <p className="urgent">
            În caz de urgență, sunați la <a href="tel:112">112</a>.
          </p>
          <p className="actions">
            <Phone className="btn btn-white btn-big" icon number={contact.phone} verb="shown" />
            <A className="btn btn-clear" href="/servicii">
              Servicii și tarife
            </A>
          </p>
        </div>
        <ul className="hero-photos">
          {hero.photos?.map((m) => (
            <li key={m.id}>
              <Picture eager media={m} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    {slug === 'home' ? (
      <HomeHero hero={hero} />
    ) : (
      <div className="page-head">
        <div className="wrap">
          <h1>{hero.title}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          {hero.urgent && (
            <p className="urgent">
              În caz de urgență, sunați la <a href="tel:112">112</a>.
            </p>
          )}
          {hero.jump && (
            <ul className="jump">
              {hero.jump.map((j) => (
                <li key={j.href}>
                  <a href={j.href}>{j.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )}
    <RenderBlocks blocks={layout} />
  </>
)
