import React from 'react'
import { ModelCard } from '@/components/ModelCard'
import { ModelWall } from '@/components/ModelWall'
import { getModels } from '@/data/site'
import type { Model } from '@/types'
import { type Head, Section } from './Section'

/** The catalogue: all monuments with a filter, or those of one stone. */
export async function Models({ stone, ...head }: Head & { stone?: Model['stone'] }) {
  const models = await getModels()
  return (
    <Section {...head}>
      {stone ? (
        <>
          <ul className="cards">
            {models
              .filter((m) => m.stone === stone)
              .map((m) => (
                <ModelCard key={m.slug} model={m} />
              ))}
          </ul>
          <p className="goods-note">Numele de pe pietre sunt estompate.</p>
        </>
      ) : (
        <ModelWall models={models} />
      )}
    </Section>
  )
}
