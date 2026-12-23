import React from 'react'
import { CodeSearch, type Row } from '@/components/CodeSearch'
import { getCategories, hrefOf } from '@/data/site'

/** Search by code in the wrought-iron elements. */
export async function Search({ example }: { example: string }) {
  const rows: Row[] = (await getCategories('elemente')).flatMap((c) =>
    c.parts.flatMap((p) => p.items.map((i): Row => [i.name, `${hrefOf(c)}#${i.id}`, c.title, i.section ?? '', i.size ?? '', i.price ?? 0])),
  )
  if (!rows.some((r) => r[0] === example)) throw new Error(`search block: the example "${example}" is not in the catalogue`)
  return (
    <section className="wrap search-wrap">
      <CodeSearch example={example} rows={rows} />
    </section>
  )
}
