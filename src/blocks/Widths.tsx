import React from 'react'
import { type Material, WidthPicker } from '@/components/WidthPicker'
import { getGlobal } from '@/data/site'
import type { PartLists } from '@/types'
import { Section, type SectionProps } from './Section'

type Choice = { list: keyof PartLists; finish: string; label: string; href: string }

/** The gutter widths of each material, read from the published lists of parts. */
export async function Widths({ materials, ...section }: SectionProps & { materials: Choice[] }) {
  const lists = await getGlobal<PartLists>('parts')
  const data: Material[] = materials.map(({ list, finish, label, href }) => {
    const codes: Material['codes'] = {}
    for (const r of lists[list].pieces[0]!.rows) {
      const code = r.c[finish]
      if (!code || !r.w) continue
      ;(codes[r.w] ??= []).push({ l: r.l ?? '', code })
    }
    return { id: list, label, href, codes }
  })
  return (
    <Section {...section}>
      <WidthPicker materials={data} />
    </Section>
  )
}
