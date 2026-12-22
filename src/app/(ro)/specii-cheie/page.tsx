import React from 'react'
import { Card, PageHead } from '@/site/components/ui'
import { species } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/specii-cheie', 'Specii cheie', 'Speciile pentru care lucrează ACDB: lupul, râsul, ursul brun, vidra, pisica sălbatică, nurca europeană și castorul.')

export default async function Page() {
  return (
    <>
      <PageHead lead="Acționăm pentru conservarea acestor specii din România și a habitatului lor." title="Specii cheie" />
      <div className="band">
        <div className="wrap">
          <ul className="cards three">
            {(await species()).map((s) => (
              <Card
                href={`/specii-cheie/${s.slug}`}
                key={s.slug}
                level="h2"
                photo={s.photo}
                sub={<i>{s.latin}</i>}
                text={s.lead}
                title={s.name}
              />
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
