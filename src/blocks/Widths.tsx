import React from 'react'
import { type Material, WidthPicker } from '@/components/WidthPicker'
import { getGlobal } from '@/data/site'
import type { PartLists } from '@/types'
import { Section, type SectionProps } from './Section'

type Choice = { list: keyof PartLists; finish: string; label: string; href: string }

/** The gutter widths of each material, counted from the published lists of parts. */
export async function Widths({ materials, ...section }: SectionProps & { materials: Choice[] }) {
  const lists = await getGlobal<PartLists>('parts')
  const data: Material[] = materials.map(({ list, finish, label, href }) => {
    const pieces = lists[list].pieces.filter((p) => p.g === 'r')
    const codes: Material['codes'] = {}
    for (const r of pieces[0]!.rows) {
      const code = r.c[finish]
      if (!code || !r.w) continue
      const parts = pieces.filter((p) => p.rows.some((x) => x.w === r.w && x.c[finish])).length
      ;(codes[r.w] ??= { gutter: [], parts }).gutter.push({ l: r.l ?? '', code })
    }
    return { id: list, label, href, codes }
  })
  return (
    <Section {...section}>
      <WidthPicker materials={data} />
    </Section>
  )
}
