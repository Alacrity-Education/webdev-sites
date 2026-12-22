import React from 'react'
import { Bullets, PageHead, Pic } from '@/site/components/ui'
import { species } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/key-species', 'Key species', 'The species ACDB works for: wolf, lynx, brown bear, otter, wildcat, European mink and beaver.', 'en')

export default async function Page() {
  const list = await species()
  return (
    <>
      <PageHead lead="We take action to conserve these species in Romania and the places where they live." title="Key species">
        <nav aria-label="On this page">
          <ul className="jump">
            {list.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`}>{s.en.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>
      <div className="band">
        <div className="wrap areas">
          {list.map((s) => (
            <section id={s.slug} key={s.slug}>
              <Pic className="shot" lang="en" photo={s.photo} sizes="(min-width: 900px) 22rem, 100vw" />
              <div className="prose">
                <h2>
                  {s.en.name} <i className="latin">{s.latin}</i>
                </h2>
                <p>{s.en.lead}</p>
                <h3>Threats</h3>
                <Bullets items={s.en.threats} />
                <h3>What we do</h3>
                <Bullets items={s.en.work} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
