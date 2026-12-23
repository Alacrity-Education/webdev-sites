import Link from 'next/link'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Action, Hero, Page } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Worker } from './Worker'

export const Crumbs: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Unde vă aflați" className="crumbs">
    <ol>
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href}>{i.label}</Link>
        </li>
      ))}
    </ol>
  </nav>
)

/** The title of an inner page. */
export const PageHead: React.FC<{ hero: Hero; crumbs?: Action[]; children?: React.ReactNode }> = ({ hero, crumbs, children }) => (
  <div className="page-head">
    <div className="wrap">
      <div>
        {crumbs && <Crumbs items={crumbs} />}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {children}
    </div>
  </div>
)

export const RenderPage: React.FC<{ page: Page; home?: boolean }> = ({ page, home }) => (
  <>
    {home ? (
      <div className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{joined(page.hero.title)}</h1>
            <p className="lead">{page.hero.lead}</p>
            <Buttons actions={page.hero.actions} />
          </div>
          <Worker />
        </div>
      </div>
    ) : (
      <PageHead hero={page.hero} />
    )}
    <RenderBlocks blocks={page.layout} />
  </>
)
