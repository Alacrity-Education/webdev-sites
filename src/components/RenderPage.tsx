import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getGlobal } from '@/data/site'
import type { Contact, Hero, Page } from '@/types'
import { Finder } from './Finder'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; children?: React.ReactNode }> = ({ hero, children }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
      {children}
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = async ({ page, home }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <>
      {home ? (
        <div className="hero">
          <div className="hero-text">
            <h1>{joined(page.hero.title)}</h1>
            <p className="lead">{joined(page.hero.lead!)}</p>
            <Finder />
            <p className="hero-call">
              Sau sunați: <a href={c.phone.href}>{c.phone.label}</a>
            </p>
          </div>
          <div className="hero-photo">
            <Picture media={page.hero.image!} priority />
          </div>
        </div>
      ) : (
        <PageHead hero={page.hero} />
      )}
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
