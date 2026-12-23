import React from 'react'
import { PriceFinder, PriceTable } from '@/components/PriceFinder'
import { getPrices } from '@/data/site'
import type { PriceRow } from '@/types'
import { Section, type SectionProps } from './Section'

/** The whole price list, with a search box. */
export const PriceList: React.FC = async () => <PriceFinder groups={await getPrices()} />

/** A few rows of the list. Each is looked up by its name in prices.json, so the two pages cannot disagree. */
export const PricePick: React.FC<SectionProps & { rows: { from: string; label: string; as?: string; /** Published as "de la" on the implant page. */ starting?: boolean }[] }> = async ({ rows, ...section }) => {
  const groups = await getPrices()
  const picked = rows.map(({ from, label, as, starting }): PriceRow => {
    const group = groups.find((g) => g.id === from)
    const row = [...(group?.rows ?? []), ...(group?.more?.rows ?? [])].find((r) => r.label === label)
    if (!row) throw new Error(`content/pages: no price "${label}" in "${from}"`)
    return { label: as ?? label, price: starting ? `de la ${row.price}` : row.price }
  })
  return (
    <Section {...section}>
      <PriceTable name={section.title ?? 'Prețuri'} rows={picked} />
    </Section>
  )
}
