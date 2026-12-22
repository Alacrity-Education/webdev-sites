import React from 'react'
import { Bullets, PageHead, Pic } from '@/site/components/ui'
import { areas, photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/arii-protejate', 'Arii protejate', 'Ariile protejate în care lucrează ACDB: Putna-Vrancea, Lunca Siretului Inferior, Soveja, Râul Putna și patru rezervații și regiuni.')

const PICS: Record<string, number> = { 'lunca-siretului-inferior': 22, 'putna-vrancea': 14, 'raul-putna': 31, 'paraul-bozu': 30 }

export default async function Page() {
  const list = await Promise.all((await areas()).map(async (a) => ({ ...a, pic: PICS[a.slug] ? await photo(PICS[a.slug]!) : null })))
  return (
    <>
      <PageHead
        lead="Locurile în care monitorizăm speciile, scriem planuri de management și lucrăm cu oamenii din zonă."
        title="Arii protejate"
      >
        <nav aria-label="Pe această pagină">
          <ul className="jump">
            {list.map((a) => (
              <li key={a.slug}>
                <a href={`#${a.slug}`}>{a.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>
      <div className="band">
        <div className="wrap areas">
          {list.map((a) => (
            <section id={a.slug} key={a.slug}>
              <div>
                <h2>{a.name}</h2>
                <p className="sub">
                  {a.kind}
                  {a.area && <strong>{a.area}</strong>}
                </p>
                {a.pic && <Pic className="shot" photo={a.pic} sizes="(min-width: 900px) 24rem, 100vw" />}
              </div>
              <div className="prose">
                {a.about.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                <h3>Amenințări</h3>
                <Bullets items={a.threats} />
                <h3>Ce face ACDB</h3>
                <Bullets items={a.work} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
