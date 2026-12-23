import Link from 'next/link'
import React from 'react'
import { getPages, shot } from '@/data/site'
import type { Page, PageKey } from '@/types'
import { RenderBlocks } from './Blocks'
import { Footer } from './Footer'
import { Header } from './Header'
import { Icon } from './Icon'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

type Inner = Exclude<PageKey, 'home'>
const TONE: Record<Inner, string> = { gallery: 'green', building: 'dark', location: 'dark', contact: 'bright' }

/** The home page keeps the four tiles visitors know; the tile they choose stands at the top of its page. */
export const RenderPage = async ({ page }: { page: Page }) => {
  const { hero, layout, lang, key } = page
  const tiles = (await getPages(lang)).filter((p) => p.key !== 'home')
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
      <Buttons actions={hero.actions} />
    </>
  )
  return (
    <>
      <Header lang={lang} page={key} />
      <main id="content">
        {key === 'home' ? (
          <section className="mosaic">
            <div className="mosaic-photo">
              <Picture media={shot(hero.image!, lang)} priority />
            </div>
            <div className="mosaic-text">{text}</div>
            <ul>
              {tiles.map((p) => (
                <li key={p.key}>
                  <Link className={`tile tile-${TONE[p.key as Inner]}`} href={p.path}>
                    <Icon name={p.key as Inner} />
                    <span>{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="head">
            <div className={`head-tile tile-${TONE[key]}`}>
              <Icon name={key} />
            </div>
            <div className="head-text">{text}</div>
          </section>
        )}
        <RenderBlocks blocks={layout} lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
