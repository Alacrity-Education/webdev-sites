import React from 'react'
import { CatalogSearch } from '@/components/CatalogSearch'
import { data } from '@/data'
import { getServices } from '@/data/site'
import { Section } from './Section'

export async function Catalog() {
  const groups = (await data.findGlobal({ slug: 'catalog' })) as { beneficiaries: string[]; domains: string[] }
  return (
    <Section id="cauta">
      <CatalogSearch {...groups} services={await getServices()} />
    </Section>
  )
}
