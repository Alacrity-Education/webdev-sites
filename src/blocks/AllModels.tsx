import React from 'react'
import { Finder } from '@/components/Finder'
import { getGlobal } from '@/data/site'
import type { Catalog } from '@/types'
import { modelId, modelName } from '@/utilities/models'

export async function AllModels() {
  const { categories } = await getGlobal<Catalog>('catalog')
  return (
    <section className="band">
      <div className="wrap">
        <Finder
          rows={categories.flatMap((c) =>
            c.models.map((m) => ({ name: modelName(m), text: m.text, category: c.title, href: `${c.href}#${modelId(c, m)}` })),
          )}
        />
      </div>
    </section>
  )
}
