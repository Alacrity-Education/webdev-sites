import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Page } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { RequestButton } from './RequestButton'

/** The title of an inner page, with its picture and the button that puts the product in the visitor's request. */
export const PageHead: React.FC<{ page: Pick<Page, 'hero' | 'up' | 'ask' | 'status'> }> = ({ page: { hero, up, ask, status } }) => (
  <div className="page-head wrap" data-photo={hero.image ? '' : undefined}>
    <div>
      {up && (
        <p className="up">
          <A href={up.href}>{up.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      {status && (
        <p className="stock">
          <Md>{status}</Md>
        </p>
      )}
      {ask ? (
        <div className="actions">
          <RequestButton item={ask} main />
          <a className="btn btn-line" href="tel:+40213105730">
            Sunați: 021 310 57 30
          </a>
        </div>
      ) : (
        <Buttons actions={hero.actions} />
      )}
    </div>
    {hero.image && <Picture media={hero.image} priority />}
  </div>
)

/** The first screen: the hand applicator, and under it a strip of backing paper with labels at one scale. */
const HomeHero: React.FC<{ page: Page }> = ({ page: { hero } }) => (
  <div className="hero">
    <div className="wrap hero-main">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        <p className="lead">
          <Md>{hero.lead!}</Md>
        </p>
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && <Picture media={hero.image} priority sizes="(min-width: 56rem) 40rem, 90vw" />}
    </div>
    {hero.strip && (
      <div className="liner">
        <div className="wrap">
          <div>
            <h2>{hero.strip.title}</h2>
            <p>{joined(hero.strip.text)}</p>
            <p>
              <A className="more" href={hero.strip.link.href}>
                {hero.strip.link.label}
              </A>
            </p>
          </div>
          <ul className="labels">
            {hero.strip.labels.map(([w, h]) => (
              <li key={`${w}x${h}`}>
                <span className="label" style={{ '--w': w, '--h': h } as React.CSSProperties} />
                {w}
                {'\u00a0×\u00a0'}
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    )}
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? <HomeHero page={page} /> : <PageHead page={page} />}
    <RenderBlocks blocks={page.layout} />
  </>
)
