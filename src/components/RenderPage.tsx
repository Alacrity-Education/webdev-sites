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
      <section className={key === 'home' ? 'hero hero-home' : hero.image ? 'hero wrap hero-photo' : 'hero wrap'}>
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          <p className="lead">
            <Md lang={lang}>{hero.lead}</Md>
          </p>
          <Buttons actions={hero.actions} lang={lang} />
        </div>
        {hero.image && (
          <figure>
            <Picture focus={hero.focus} lang={lang} media={hero.image} priority />
            {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
          </figure>
        )}
      </section>
      <Blocks blocks={layout} lang={lang} />
      {key !== 'contact' && <ContactBand lang={lang} />}
    </main>
    <Footer lang={lang} />
  </>
)
