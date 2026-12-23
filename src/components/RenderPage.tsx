import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { Ribbon } from './Ribbon'

/** Header, first screen, blocks. With a photo: the photo across the page and the text under it. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, phone } }) => (
  <>
    <Header phone={phone} />
    <main id="content">
      <section className={hero.image ? 'head head-photo' : 'head'}>
        {hero.image && <Picture media={hero.image} priority sizes="100vw" />}
        <div className="wrap">
          <div className="head-text">
            <h1>{joined(hero.title)}</h1>
            {hero.lead && (
              <p className="lead">
                <Md>{hero.lead}</Md>
              </p>
            )}
            {!hero.image && <Buttons actions={hero.actions} />}
          </div>
          {hero.image && (
            <div className="head-side">
              <Buttons actions={hero.actions} />
            </div>
          )}
          {hero.facts && (
            <dl className="facts">
              {hero.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>
                    <Md>{f.text}</Md>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {!hero.image && !hero.facts && <Ribbon />}
        </div>
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
