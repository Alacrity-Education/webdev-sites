import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Header, first screen, blocks. The photo stands on a lime square, as the building does in the logo. */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, phone, slug } }) => (
  <>
    <Header phone={phone} />
    <main id="content">
      <section className={`head${hero.image ? ' head-photo' : ''}${slug === 'home' ? ' head-home' : ''}`}>
        <div className="wrap">
          <div className="head-text">
            <h1>{joined(hero.title)}</h1>
            {hero.lead && (
              <p className="lead">
                <Md>{hero.lead}</Md>
              </p>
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
            <Buttons actions={hero.actions} />
          </div>
          {hero.image && (
            <figure>
              <div className="on-lime">
                <Picture media={hero.image} priority />
              </div>
              {hero.note && <figcaption>{hero.note}</figcaption>}
            </figure>
          )}
        </div>
      </section>
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
