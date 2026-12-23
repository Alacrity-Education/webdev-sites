import React from 'react'
import { getAddresses } from '@/data/site'
import type { Page } from '@/types'
import { Blocks } from './Blocks'
import { ContactBand } from './ContactBand'
import { Footer } from './Footer'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

export const RenderPage: React.FC<{ page: Page }> = async ({ page: { key, lang, hero, layout } }) => (
  <>
    <Header addresses={await getAddresses(key)} lang={lang} />
    <main id="content">
      <section className={`hero hero-${key === 'home' ? 'home' : hero.image ? 'photo' : 'plain'}`}>
        <div className="wrap">
          <div className="hero-text">
            <h1>{joined(hero.title)}</h1>
            <div>
              <p className="lead">
                <Md lang={lang}>{hero.lead}</Md>
              </p>
              {hero.note && (
                <p className="note">
                  <Md lang={lang}>{hero.note}</Md>
                </p>
              )}
              <Buttons actions={hero.actions} lang={lang} />
            </div>
          </div>
          {hero.image && key !== 'home' && (
            <div className={hero.cutout ? 'hero-picture cutout' : 'hero-picture'}>
              <Picture lang={lang} media={hero.image} priority />
            </div>
          )}
        </div>
        {hero.image && key === 'home' && (
          <div className="shelf">
            <Picture lang={lang} media={hero.image} priority small={hero.small} />
          </div>
        )}
      </section>
      <Blocks blocks={layout} lang={lang} />
      {key !== 'contact' && key !== 'home' && <ContactBand lang={lang} />}
    </main>
    <Footer lang={lang} />
  </>
)
