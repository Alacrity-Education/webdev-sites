import React from 'react'
import { PageHead } from '@/site/components/ui'
import { areas } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/protected-areas', 'Protected areas', 'The protected areas where ACDB works, most of them in Vrancea county.', 'en')

export default async function Page() {
  return (
    <>
      <PageHead
        lead="The places where we monitor species, write management plans and work with local people."
        title="Protected areas"
      />
      <div className="band">
        <div className="wrap areas">
          {(await areas()).map((a) => (
            <section id={a.slug} key={a.slug}>
              <div>
                <h2>{a.en.name}</h2>
                <p className="sub">
                  {a.en.kind}
                  {a.en.area && <strong>{a.en.area}</strong>}
                </p>
              </div>
              <div className="prose">
                <p>{a.en.about}</p>
                <p>{a.en.work}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
