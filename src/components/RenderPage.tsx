import React from 'react'
import type { Page } from '@/types'
import { RenderBlocks } from './Blocks'
import { Header } from './Header'
import { Buttons, joined, Md } from './Md'

/**
 * Header, first screen, blocks. On the home page the front of the house stands on the ground line,
 * cut out and straightened from the company's own photo, against a flat blue sky.
 */
export const RenderPage: React.FC<{ page: Page }> = ({ page: { hero, layout, slug } }) => (
  <>
    <Header />
    <main id="content">
      {slug === 'home' ? (
        <>
          <section className="sky">
            <div className="wrap">
              <div className="sky-text">
                <h1>{joined(hero.title)}</h1>
                <p className="lead">
                  <Md>{hero.lead!}</Md>
                </p>
                <Buttons actions={hero.actions} />
                <p className="sky-note">{hero.note}</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Fața casei: două niveluri, tencuială albă cu benzi negre și placare cu piatră deschisă deasupra intrării"
                fetchPriority="high"
                height={1222}
                sizes="(min-width: 60rem) 50vw, 100vw"
                src="/images/casa-fatada-1500.webp"
                srcSet="/images/casa-fatada-700.webp 700w, /images/casa-fatada-1500.webp 1500w"
                width={1500}
              />
            </div>
          </section>
          <section aria-label="Pe scurt" className="ground">
            <dl className="wrap">
              {hero.facts!.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{joined(f.text)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </>
      ) : (
        <section className="head">
          <div className="wrap">
            <h1>{joined(hero.title)}</h1>
            {hero.lead && (
              <p className="lead">
                <Md>{hero.lead}</Md>
              </p>
            )}
            <Buttons actions={hero.actions} />
          </div>
        </section>
      )}
      <RenderBlocks blocks={layout} />
    </main>
  </>
)
